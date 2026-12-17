// buffer: bestand publishes to instagram through Buffer's api (the accounts are already connected there and Buffer owns the Meta app, so no developer verification is needed here).
// the key BUFFER_API_KEY stays in supabase secrets. one channel per grid: xn_feeds.data.ig = { via: "buffer", channel, username, service, at, by }.
const KEY = () => Deno.env.get("BUFFER_API_KEY") || "";
export const bufferConfigured = () => !!KEY();

export async function gql(query: string, variables: Record<string, unknown> = {}) {
  const r = await fetch("https://api.buffer.com", { method: "POST", headers: { Authorization: "Bearer " + KEY(), "Content-Type": "application/json", "User-Agent": "function-system-bestand" }, body: JSON.stringify({ query, variables }) });
  const j: any = await r.json().catch(() => ({}));
  if (!r.ok || (j.errors && j.errors.length)) {
    // on a rate limit buffer says which window ran out and when it opens again
    const ra = r.headers.get("retry-after"), ext = (j.errors && j.errors[0] && j.errors[0].extensions) || {};
    const when = ra || ext.window ? " (" + [ext.window ? "window " + ext.window : "", ra ? "retry after " + ra + "s" : ""].filter(Boolean).join(", ") + ")" : "";
    throw new Error("buffer: " + ((j.errors && j.errors.map((e: any) => e.message).join("; ")) || r.status) + when);
  }
  return j.data;
}

export type Channel = { id: string; name: string; service: string; display: string; avatar: string; org: string; orgId: string; disconnected: boolean };

// the channels of every organization of the account (instagram first)
export async function channels(): Promise<Channel[]> {
  const a: any = await gql(`{ account { id organizations { id name } } }`);
  const out: Channel[] = [];
  for (const o of a?.account?.organizations || []) {
    const c: any = await gql(`query($org: OrganizationId!) { channels(input: { organizationId: $org }) { id name service displayName avatar isDisconnected } }`, { org: o.id });
    for (const ch of c?.channels || []) out.push({ id: String(ch.id), name: String(ch.name || ""), service: String(ch.service || ""), display: String(ch.displayName || ""), avatar: String(ch.avatar || ""), org: String(o.name || ""), orgId: String(o.id), disconnected: !!ch.isDisconnected });
  }
  return out.sort((x, y) => (x.service === "instagram" ? 0 : 1) - (y.service === "instagram" ? 0 : 1) || x.name.localeCompare(y.name));
}

export type Asset = { url: string; kind: "image" | "video" };
// a scheduled post in Buffer; shareNow when the time has passed. returns the Buffer post id.
export async function createPost(channelId: string, text: string, assets: Asset[], dueAtIso: string | null, type: "post" | "reel" | "story") {
  const input: Record<string, unknown> = {
    channelId,
    text,
    schedulingType: "automatic",
    needsApproval: false,
    mode: dueAtIso ? "customScheduled" : "shareNow",
    assets: assets.map((a) => (a.kind === "video" ? { video: { url: a.url } } : { image: { url: a.url } })),
    metadata: { instagram: { type, shouldShareToFeed: true } },
    source: "function-system",
  };
  if (dueAtIso) input.dueAt = dueAtIso;
  const d: any = await gql(
    `mutation($input: CreatePostInput!) { createPost(input: $input) { __typename ... on PostActionSuccess { post { id status dueAt } } ... on MutationError { message } } }`,
    { input },
  );
  const r = d?.createPost || {};
  if (r.__typename !== "PostActionSuccess" || !r.post?.id) throw new Error("buffer: " + (r.message || "the post was not created"));
  return { id: String(r.post.id), status: String(r.post.status || ""), dueAt: r.post.dueAt || null };
}
// buffer could not answer (rate limit, its own error, the network): nothing can be concluded about the post, try again later.
// before 11 nov these were read as "the post is gone", so a rate limit lost the id of posts still scheduled in buffer and marked waiting posts as errors
export const transient = (e: unknown) => {
  const m = String((e as any)?.message || e || "");
  return !/^buffer: /.test(m) || /too many requests|rate limit|try again later|^buffer: (429|5\d\d)\b/i.test(m);
};
export async function deletePost(id: string) {
  let d: any;
  try {
    d = await gql(`mutation($input: DeletePostInput!) { deletePost(input: $input) { __typename ... on MutationError { message } } }`, { input: { id } });
  } catch (e) { if (transient(e)) throw e; return; /* already gone */ }
  const r = d?.deletePost;
  if (r?.__typename === "MutationError" && transient("buffer: " + r.message)) throw new Error("buffer: " + r.message);
}
// status of a post: scheduled, sending, sent (with the link), error (with the message), or null when it is not in Buffer any more; throws when buffer cannot answer
export async function postStatus(id: string) {
  const d: any = await gql(`query($input: PostInput!) { post(input: $input) { id status dueAt sentAt externalLink error { message } } }`, { input: { id } }).catch((e) => { if (transient(e)) throw e; return null; });
  const p = d?.post;
  if (!p) return null;
  return { status: String(p.status || ""), dueAt: p.dueAt || null, sentAt: p.sentAt || null, link: p.externalLink || "", error: p.error?.message || "" };
}
