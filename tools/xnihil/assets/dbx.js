import { o as e } from "./rolldown-runtime.js";
import { t } from "./preload-helper.js";
var n = (e) => !!e && (/image\/hei[cf]/i.test(e.type || ``) || /\.hei[cf]$/i.test(e.name || ``));
async function r(r) {
  if (!n(r)) return r;
  window.fsLoad && window.fsLoad.start();
  try {
    let { default: n } = await t(async () => {
        let { default: t } = await import(`./heic2any.js`).then((t) => e(t.default));
        return { default: t };
      }, []),
      i = await n({ blob: r, toType: `image/jpeg`, quality: 0.9 });
    Array.isArray(i) && (i = i[0]);
    let a = String(r.name || `photo`).replace(/\.hei[cf]$/i, ``) + `.jpg`;
    return new File([i], a, { type: `image/jpeg` });
  } finally {
    window.fsLoad && window.fsLoad.done();
  }
}
function i(e, t) {
  let n = null,
    r = 0;
  async function i(t, n = {}) {
    let { data: r, error: i } = await e.functions.invoke(`dropbox`, { body: { action: t, ...n } });
    if (i) {
      let e = i.message;
      try {
        let t = await i.context.json();
        t && t.error && (e = t.error);
      } catch {}
      throw Error(e);
    }
    if (r && r.error) throw Error(r.error);
    return r;
  }
  let a = async () => {
      let { data: t } = await e.auth.getSession();
      return (t && t.session && t.session.access_token) || ``;
    },
    o = (e) => t.url + `/functions/v1/dropbox?` + new URLSearchParams(e).toString();
  return {
    call: i,
    async status(e) {
      return ((!e && n && Date.now() - r < 6e4) || ((n = await i(`status`)), (r = Date.now())), n);
    },
    list: (e, t) => i(`list`, { where: `library`, path: e || ``, cursor: t || `` }),
    listOut: (e) => i(`list`, { where: `export`, path: e || `` }),
    thumbs: (e) => i(`thumbs`, { where: `library`, paths: e }),
    async blob(e, n = `library`) {
      try {
        let { link: t } = await i(`link`, { where: n, path: e }),
          r = await fetch(t);
        if (r.ok) return await r.blob();
      } catch {}
      let r = await fetch(o({ action: `download`, where: n, path: e }), { headers: { Authorization: `Bearer ` + (await a()), apikey: t.key } });
      if (!r.ok) {
        let e = `could not download it from dropbox`;
        try {
          e = (await r.json()).error || e;
        } catch {}
        throw Error(e);
      }
      return r.blob();
    },
    async put(e, n) {
      try {
        let { link: t } = await i(`upload_link`, { where: `export`, path: e }),
          r = await fetch(t, { method: `POST`, headers: { "Content-Type": `application/octet-stream` }, body: n });
        if (r.ok) return { ok: !0, name: (await r.json().catch(() => ({}))).name || e.split(`/`).pop() };
      } catch {}
      let r = await fetch(o({ action: `upload`, where: `export`, path: e }), {
          method: `POST`,
          headers: { Authorization: `Bearer ` + (await a()), apikey: t.key, "Content-Type": `application/octet-stream` },
          body: n,
        }),
        s = await r.json().catch(() => ({}));
      if (!r.ok || s.error) throw Error(s.error || `could not put it in dropbox`);
      return s;
    },
  };
}
var a = (e) =>
  String(e || `file`)
    .replace(/[\\/:*?"<>|]+/g, ` `)
    .replace(/\s+/g, ` `)
    .trim()
    .slice(0, 90) || `file`;
export { r as i, a as n, n as r, i as t };
