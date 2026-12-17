// ics: a private calendar feed for one person of function-system, for Google Calendar, Apple Calendar or Outlook.
// the address carries a secret token (table cal_tokens, made by the person in settings); calendar apps cannot log in,
// so this function checks the token itself and reads with the service key. it only ever returns that person's things:
// their tasks with a due date, their calls and events, recurring deadlines, grant deadlines they own, their personal list.
// a calendar app asks every few minutes, so the database is asked only for the rows the feed can use (from 60 days ago, not done, the grants of the person,
// only the names of projects and people): reading whole tables at every poll was a good part of the egress that ran the free plan out on 23 nov.
// the answer carries an etag: an app that sends it back gets 304 and no body.
import { createClient } from "jsr:@supabase/supabase-js@2";

const TZ = Deno.env.get("TIME_ZONE") || "Europe/Rome";
const SITE = (Deno.env.get("SITE_URL") || "").replace(/\/+$/, "");
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const esc = (s: string) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
const fold = (line: string) => { const out: string[] = []; let s = line; while (new TextEncoder().encode(s).length > 73) { let n = 73; while (new TextEncoder().encode(s.slice(0, n)).length > 73) n--; out.push(s.slice(0, n)); s = " " + s.slice(n); } out.push(s); return out.join("\r\n"); };
const ymd = (d: string) => d.replace(/-/g, "");
const addDays = (d: string, n: number) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const CORS = { "Access-Control-Allow-Origin": "*" };
// local Rome time to UTC stamp
function utc(date: string, time: string, plusMin = 0) {
  const [h, m] = (time || "09:00").split(":").map(Number);
  const guess = new Date(Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10), h, m) + plusMin * 60000);
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(guess).map((p) => [p.type, p.value]));
  const asLocal = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  const off = asLocal - guess.getTime();
  return new Date(guess.getTime() - off).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
}

Deno.serve(async (req) => {
  const u = new URL(req.url);
  const token = (u.searchParams.get("t") || "").replace(/\.ics$/, "");
  if (token.length < 32) return new Response("not found", { status: 404, headers: CORS });
  const { data: tk, error: tkErr } = await sb.from("cal_tokens").select("person").eq("token", token).maybeSingle();
  // the database not answering is not an unknown token: calendar apps drop a feed that says 404, they retry one that says 503
  if (tkErr) return new Response("try again later", { status: 503, headers: { ...CORS, "Retry-After": "600" } });
  if (!tk) return new Response("not found", { status: 404, headers: CORS });
  const me = tk.person as string;
  const from = addDays(new Date().toISOString().slice(0, 10), -60);
  const [tasks, events, recs, grants, pers, projects, people] = await Promise.all([
    sb.from("tasks").select("id,data").gte("data->>due", from).or("data->>status.is.null,data->>status.neq.done"),
    sb.from("events").select("id,data").or("data->>date.gte." + from + ",data->>end.gte." + from),
    sb.from("recurring").select("id,data"),
    sb.from("grants").select("id,data").eq("data->>owner", me).gte("data->>deadline", from),
    sb.from("personal").select("id,data").eq("owner", me),
    sb.from("projects").select("id,name:data->>name"),
    sb.from("people").select("id,name:data->>name"),
  ]);
  if ([tasks, events, recs, grants, pers, projects, people].some((r) => r.error)) return new Response("try again later", { status: 503, headers: { ...CORS, "Retry-After": "600" } });
  const pj: Record<string, string> = {}; (projects.data || []).forEach((p: any) => (pj[p.id] = p.name || ""));
  const pn: Record<string, string> = {}; (people.data || []).forEach((p: any) => (pn[p.id] = String(p.name || p.id).split(" ")[0]));
  const mine = (d: any, everyoneIfEmpty = false) => d && (d.owner === me || (d.with || []).includes(me) || (everyoneIfEmpty && !d.owner && !(d.with || []).length));
  const out: string[] = [];
  // the stamp is the day, not the second: the same things give the same feed, so the etag holds between polls
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "") + "T000000Z";
  const allDay = (uid: string, date: string, end: string, summary: string, desc: string) => out.push("BEGIN:VEVENT", "UID:" + uid + "@function-system", "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + ymd(date), "DTEND;VALUE=DATE:" + ymd(addDays(end || date, 1)), "SUMMARY:" + esc(summary), ...(desc ? ["DESCRIPTION:" + esc(desc)] : []), "TRANSP:TRANSPARENT", "END:VEVENT");
  const timed = (uid: string, date: string, time: string, mins: number, summary: string, desc: string, loc: string) => out.push("BEGIN:VEVENT", "UID:" + uid + "@function-system", "DTSTAMP:" + stamp, "DTSTART:" + utc(date, time), "DTEND:" + utc(date, time, mins), "SUMMARY:" + esc(summary), ...(desc ? ["DESCRIPTION:" + esc(desc)] : []), ...(loc ? ["LOCATION:" + esc(loc)] : []), "END:VEVENT");
  for (const t of tasks.data || []) {
    const d: any = t.data; if (!d?.due || d.status === "done" || d.due < from || !mine(d)) continue;
    if (d.visibleTo?.length && !d.visibleTo.includes("all") && d.owner !== me && !d.visibleTo.includes(me) && !(d.with || []).includes(me)) continue;
    allDay("task-" + t.id, d.due, "", "☐ " + d.name, [pj[d.project], d.owner && d.owner !== me ? "owner: " + (pn[d.owner] || d.owner) : "", SITE + "/#tasks"].filter(Boolean).join("\n"));
  }
  for (const e of events.data || []) {
    const d: any = e.data; if (!d?.date || (d.end || d.date) < from || !mine(d, true)) continue;
    const desc = [pj[d.project], d.notes, d.call].filter(Boolean).join("\n");
    if (d.time && !d.end) timed("event-" + e.id, d.date, d.time, +d.dur || 60, d.name, desc, d.call || "");
    else allDay("event-" + e.id, d.date, d.end || "", d.name, desc);
  }
  const t0 = new Date().toISOString().slice(0, 10);
  for (const r of recs.data || []) {
    const d: any = r.data; if (!d || d.paused || !mine(d, true)) continue;
    for (let i = -7; i < 120; i++) {
      const day = addDays(t0, i); if (d.start && day < d.start) continue;
      const wd = new Date(day + "T12:00:00Z").getUTCDay(), md = +day.slice(8, 10);
      let hit = false;
      if (d.cadence === "weekly") hit = wd === +d.weekday;
      else if (d.cadence === "biweekly") hit = wd === +d.weekday && Math.round((Date.parse(day) - Date.parse(d.start || "2026-01-05")) / 86400000 / 7) % 2 === 0;
      else if (d.cadence === "monthly") { const last = new Date(Date.UTC(+day.slice(0, 4), +day.slice(5, 7), 0)).getUTCDate(); hit = md === Math.min(+d.monthday || 1, last); }
      if (hit && !(d.done && d.done[day])) allDay("rec-" + r.id + "-" + day, day, "", d.name + (d.what ? " " + d.what : ""), (d.notes || "") + (d.lead ? "\nprepare " + d.lead + " day(s) before" : ""));
    }
  }
  for (const g of grants.data || []) {
    const d: any = g.data; if (!d?.deadline || d.deadline < from || d.owner !== me || ["won", "lost", "dropped", "parked"].includes(d.status)) continue;
    allDay("grant-" + g.id, d.deadline, "", "deadline: " + d.name, [d.org, d.url].filter(Boolean).join("\n"));
  }
  for (const p of pers.data || []) {
    const d: any = p.data; if (!d?.due || d.done || d.due < from) continue;
    allDay("personal-" + p.id, d.due, "", "☐ " + d.name, d.notes || "");
  }
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//function-system//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:function-system (" + (pn[me] || me) + ")", "X-WR-TIMEZONE:" + TZ, "REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H", ...out, "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n";
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(body)))).map((b) => b.toString(16).padStart(2, "0")).join("");
  const etag = '"' + hash + '"';
  const head = { ...CORS, "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "no-cache", "Content-Disposition": "inline; filename=function-system.ics", ETag: etag };
  if ((req.headers.get("if-none-match") || "").split(/\s*,\s*/).includes(etag)) return new Response(null, { status: 304, headers: head });
  return new Response(body, { headers: head });
});
