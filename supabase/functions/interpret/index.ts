// interpret: reads a note written in function-system ("what I did, what needs doing")
// and turns it into proposals (tasks done, new tasks, changes) that the writer approves.
// It runs with the writer's own session, so it only ever sees what the writer can see.
// secrets: ANTHROPIC_API_KEY; optionally INTERPRET_MODEL, INTERPRET_FALLBACK, TIME_ZONE (default Europe/Rome),
// GROUP_DESCRIPTION (one line on who the group is, for the model).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const STATUS = ["week", "doing", "blocked", "next", "done"];
const STAGES = ["upstream", "production", "edit", "release", "circulation", "parked", "done"];
const PRIO = ["high", "medium", "low"];
const TZ = Deno.env.get("TIME_ZONE") || "Europe/Rome";
const GROUP = Deno.env.get("GROUP_DESCRIPTION") || "a small group that makes things together";

function today(): { date: string; weekday: string } {
  const now = new Date();
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const weekday = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "long" }).format(now);
  return { date, weekday };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const auth = req.headers.get("Authorization") || "";
    let anon = Deno.env.get("SUPABASE_ANON_KEY") || "";
    if (!anon) { try { const pk = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}"); anon = String(Object.values(pk)[0] || ""); } catch (_) { /* none */ } }
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, anon, {
      global: { headers: { Authorization: auth } },
      auth: { persistSession: false },
    });
    const body = await req.json().catch(() => ({}));
    const inboxId = String(body.inbox || "");
    if (!inboxId) return json({ error: "missing inbox id" }, 400);

    const { data: row } = await sb.from("inbox").select("id,data").eq("id", inboxId).maybeSingle();
    if (!row) return json({ error: "not found" }, 404);
    const text = String(row.data?.text || "").slice(0, 8000);
    if (!text.trim()) return json({ error: "empty" }, 400);

    const key = Deno.env.get("ANTHROPIC_API_KEY");
    if (!key) return json({ error: "no_key" });

    const { data: u } = await sb.auth.getUser();
    const email = String(u?.user?.email || "").toLowerCase();
    const [mem, ppl, br, pj, tk] = await Promise.all([
      sb.from("members").select("email,person"),
      sb.from("people").select("id,data"),
      sb.from("branches").select("id,data"),
      sb.from("projects").select("id,data"),
      sb.from("tasks").select("id,data"),
    ]);
    const me = (mem.data || []).find((m: any) => String(m.email).toLowerCase() === email)?.person || "";
    const people = (ppl.data || []).map((p: any) => ({ id: p.id, name: p.data?.name || p.id }));
    const branches = (br.data || []).map((b: any) => ({ id: b.id, name: b.data?.name || b.id }));
    const projects = (pj.data || []).filter((p: any) => p.data?.stage !== "done").map((p: any) => ({ id: p.id, ...p.data }));
    const tasks = (tk.data || []).filter((t: any) => (t.data?.status || "next") !== "done").map((t: any) => ({ id: t.id, ...t.data }));
    const ids: Record<string, Set<string>> = {
      people: new Set(people.map((p: any) => p.id)),
      branches: new Set(branches.map((b: any) => b.id)),
      projects: new Set(projects.map((p: any) => p.id)),
      tasks: new Set(tasks.map((t: any) => t.id)),
    };
    const { date: day, weekday } = today();

    const ctx = [
      `Writer: ${me || "unknown"} (${email}). "I", "me", "io" mean this person.`,
      `Today: ${day}, ${weekday}, timezone ${TZ}.`,
      `People: ${people.map((p: any) => `${p.id} (${p.name})`).join("; ")}`,
      `Branches: ${branches.map((b: any) => `${b.id} (${b.name})`).join("; ")}`,
      `Open projects (id | name | branch | stage | owner | with):`,
      ...projects.map((p: any) => `${p.id} | ${p.name} | ${p.branch || ""} | ${p.stage || ""} | ${p.owner || ""} | ${(p.with || []).join(",")}`),
      `Open tasks (id | name | project | owner | with | due | status | waits for):`,
      ...tasks.map((t: any) => `${t.id} | ${t.name} | ${t.project || ""} | ${t.owner || ""} | ${(t.with || []).join(",")} | ${t.due || ""} | ${t.status || "next"} | ${(t.waitsFor || []).join(",")}`),
    ].join("\n");

    const system = `You turn a short note written by a member of ${GROUP} into proposals for their project manager, function-system. The writer approves each proposal, so be precise rather than exhaustive.

Rules:
- Something reported as done (fatto, inviato, mandato, chiuso, consegnato, pubblicato, finished, sent): find the matching OPEN task and propose {"type":"update","tbl":"tasks","id":<id>,"patch":{"status":"done","doneOn":"${day}"}}. If no open task matches with confidence, do not invent one: say so in the summary.
- Something started: update with status "doing". Something stuck or waiting on someone: status "blocked", or waitsFor with the id of the task it waits for.
- The note can talk about the writer or anyone else in the third person, and can assign work to someone else ("ann needs to review X before ben finishes it" means: a new task for ann, and ben's task waits for it). A short note is still a note: never answer that there is nothing to process when the note has text.
- Something to do: if an open task already covers it, propose an update only for what is new (due, owner, with, status, priority). Otherwise propose {"type":"task", ...} with a short imperative name in English in the style of the existing tasks, the matching project id (or "" if none), the owner (the named person, or the writer), with (other people involved), due (YYYY-MM-DD, resolve relative dates like "venerdì", "domani", "next week" from today; "" if none), priority (high only if urgent or with a close deadline), waitsFor (ids of open tasks it depends on), status "week" if it is for this week, otherwise "next".
- A new line of work that clearly is not a single task: {"type":"project","name":...,"branch":<branch id>,"owner":<person id>,"due":"","notes":...}.
- Only use ids that appear in the lists. Never invent ids, people or dates.
- blocks: on a new task, the ids of existing open tasks that must wait for it (they get it added to their waitsFor when the proposal is approved).
- notes: one short line in English explaining the proposal; do not repeat the task name.
- summary: one or two plain sentences in English saying what you understood and anything you could not match. Always English, whatever language the note is in. No enthusiasm, no dashes as asides.
- If the note contains nothing actionable, return no proposals and say so in the summary.`;

    const tool = {
      name: "propose",
      description: "Return the proposals for function-system.",
      input_schema: {
        type: "object",
        properties: {
          summary: { type: "string" },
          proposals: {
            type: "array",
            items: {
              type: "object",
              properties: {
                type: { type: "string", enum: ["update", "task", "project"] },
                tbl: { type: "string", enum: ["tasks", "projects"] },
                id: { type: "string" },
                patch: { type: "object" },
                name: { type: "string" },
                project: { type: "string" },
                branch: { type: "string" },
                owner: { type: "string" },
                with: { type: "array", items: { type: "string" } },
                due: { type: "string" },
                priority: { type: "string", enum: PRIO },
                status: { type: "string", enum: STATUS },
                waitsFor: { type: "array", items: { type: "string" } },
                blocks: { type: "array", items: { type: "string" } },
                notes: { type: "string" },
              },
              required: ["type"],
            },
          },
        },
        required: ["summary", "proposals"],
      },
    };

    const ask = async (model: string) => {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({
          model,
          max_tokens: 2500,
          system,
          tools: [tool],
          tool_choice: { type: "tool", name: "propose" },
          messages: [{ role: "user", content: `<note writer="${me || email}">\n${text}\n</note>\n\nContext for matching:\n${ctx}\n\nTurn the note above into proposals. The note again:\n<note>\n${text}\n</note>` }],
        }),
      });
      if (!r.ok) { console.error("anthropic", model, r.status, (await r.text()).slice(0, 500)); return null; }
      const out = await r.json();
      const use = (out.content || []).find((c: any) => c.type === "tool_use");
      return use?.input || null;
    };
    let input: any = await ask(Deno.env.get("INTERPRET_MODEL") || "claude-haiku-4-5-20251001");
    // a real note that produced nothing: try once more with a stronger model
    if ((!input || !(input.proposals || []).length) && text.trim().length > 12) {
      const second = await ask(Deno.env.get("INTERPRET_FALLBACK") || "claude-sonnet-5-5");
      if (second && (second.proposals || []).length) input = second;
    }
    if (!input) return json({ error: "model" });

    // keep only what is well formed and refers to things the writer can see
    const clean: any[] = [];
    for (const p of Array.isArray(input.proposals) ? input.proposals : []) {
      const notes = String(p.notes || "").slice(0, 300);
      if (p.type === "update") {
        const tbl = p.tbl === "projects" ? "projects" : "tasks";
        if (!ids[tbl].has(p.id) || !p.patch || typeof p.patch !== "object") continue;
        const patch: Record<string, unknown> = {};
        const src: any = p.patch;
        if (tbl === "tasks") {
          if (STATUS.includes(src.status)) patch.status = src.status;
          if (src.status === "done") patch.doneOn = day;
          if (typeof src.due === "string" && (src.due === "" || DATE.test(src.due))) patch.due = src.due;
          if (ids.people.has(src.owner)) patch.owner = src.owner;
          if (Array.isArray(src.with)) patch.with = src.with.filter((x: string) => ids.people.has(x));
          if (PRIO.includes(src.priority)) patch.priority = src.priority;
          if (Array.isArray(src.waitsFor)) patch.waitsFor = src.waitsFor.filter((x: string) => ids.tasks.has(x) && x !== p.id);
          if (ids.projects.has(src.project)) patch.project = src.project;
        } else {
          if (STAGES.includes(src.stage)) patch.stage = src.stage;
          if (typeof src.target === "string" && (src.target === "" || DATE.test(src.target))) patch.target = src.target;
          if (ids.people.has(src.owner)) patch.owner = src.owner;
        }
        if (Object.keys(patch).length) clean.push({ type: "update", tbl, id: p.id, patch, notes });
      } else if (p.type === "task" && String(p.name || "").trim()) {
        clean.push({
          type: "task",
          name: String(p.name).trim().slice(0, 200),
          project: ids.projects.has(p.project) ? p.project : "",
          owner: ids.people.has(p.owner) ? p.owner : me,
          with: Array.isArray(p.with) ? p.with.filter((x: string) => ids.people.has(x)) : [],
          due: DATE.test(String(p.due || "")) ? p.due : "",
          priority: PRIO.includes(p.priority) ? p.priority : "medium",
          status: STATUS.includes(p.status) && p.status !== "done" ? p.status : "next",
          waitsFor: Array.isArray(p.waitsFor) ? p.waitsFor.filter((x: string) => ids.tasks.has(x)) : [],
          blocks: Array.isArray(p.blocks) ? p.blocks.filter((x: string) => ids.tasks.has(x)) : [],
          notes,
        });
      } else if (p.type === "project" && String(p.name || "").trim()) {
        clean.push({
          type: "project",
          name: String(p.name).trim().slice(0, 200),
          branch: ids.branches.has(p.branch) ? p.branch : "",
          owner: ids.people.has(p.owner) ? p.owner : me,
          due: DATE.test(String(p.due || "")) ? p.due : "",
          notes,
        });
      }
    }
    const summary = String(input.summary || "").slice(0, 600);
    await sb.from("inbox").update({ data: { ...row.data, status: "processed", summary, proposals: [...(row.data?.proposals || []), ...clean] } }).eq("id", inboxId);
    return json({ summary, proposals: clean });
  } catch (e) {
    console.error(e);
    return json({ error: "failed" }, 500);
  }
});
