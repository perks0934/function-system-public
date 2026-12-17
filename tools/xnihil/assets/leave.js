var e = (e) => {
  let t = String(e || ``).trim();
  return !t || /^untitled\b/i.test(t);
};
function t({ sb: t, id: n, name: r, setName: i, beforeLeave: a }) {
  let o = null,
    s = () => {
      o &&= (o.remove(), null);
    };
  function c(r) {
    (s(),
      (o = document.createElement(`div`)),
      o.setAttribute(`role`, `dialog`),
      o.setAttribute(`aria-modal`, `true`),
      (o.style.cssText = `position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;padding:16px`),
      (o.innerHTML = `<div style="background:var(--bg,#fff);color:var(--ink,#0a0a0a);border:1px solid var(--ink,#0a0a0a);width:min(400px,100%);padding:18px 20px 16px;font:13px/1.45 var(--sans,Helvetica,Arial,sans-serif);box-shadow:0 10px 40px rgba(0,0,0,.25)"><div style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2,#4d4d4d);margin:0 0 10px">this file has no name</div><p style="margin:0 0 12px;color:var(--mute,#737373)">give it a name to keep it among the files, or discard it if it was a test.</p><input type="text" data-lv="name" placeholder="name of the file" style="width:100%;box-sizing:border-box;background:none;border:0;border-bottom:1px solid var(--rule,#e6e6e6);padding:6px 0;margin:0 0 14px;color:inherit;font:inherit;font-size:16px;outline:none"><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-lv="keep" style="border:1px solid var(--blue,#1a2bff);color:var(--blue,#1a2bff);background:none;border-radius:3px;padding:4px 10px;cursor:pointer;font:inherit">keep</button><button type="button" data-lv="drop" style="border:1px solid var(--faint,#a3a3a3);color:var(--ink2,#4d4d4d);background:none;border-radius:3px;padding:4px 10px;cursor:pointer;font:inherit">discard</button><span style="flex:1"></span><button type="button" data-lv="stay" style="border:0;color:var(--mute,#737373);background:none;padding:4px 0;cursor:pointer;font:inherit">stay here</button></div><p data-lv="msg" style="margin:10px 0 0;color:var(--rec,#c42b17);min-height:1em"></p></div>`),
      document.body.appendChild(o));
    let c = o.querySelector(`[data-lv="name"]`),
      l = (e) => {
        o.querySelector(`[data-lv="msg"]`).textContent = e;
      };
    setTimeout(() => c.focus(), 20);
    let u = async () => {
        let o = c.value.trim();
        if (e(o)) {
          (l(`write a name first.`), c.focus());
          return;
        }
        let { error: s } = await t.rpc(`patch_doc`, { tbl: `boards`, doc_id: n, patch: { name: o } });
        s ? l(`not saved: ` + s.message) : (i && i(o), a && (await a(!1)), (location.href = r));
      },
      d = async () => {
        let { error: e } = await t.from(`boards`).delete().eq(`id`, n);
        e ? l(`not discarded: ` + e.message) : (a && (await a(!0)), (location.href = r));
      };
    (o.addEventListener(`click`, (e) => {
      let t = e.target.closest(`[data-lv]`);
      t ? (t.dataset.lv === `keep` ? u() : t.dataset.lv === `drop` ? d() : t.dataset.lv === `stay` && s()) : e.target === o && s();
    }),
      c.addEventListener(`keydown`, (e) => {
        e.key === `Enter` ? (e.preventDefault(), u()) : e.key === `Escape` && (e.preventDefault(), s());
      }));
  }
  return (
    document.addEventListener(
      `click`,
      (t) => {
        if (t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
        let n = t.target.closest && t.target.closest(`a[href]`);
        if (!n || n.target === `_blank`) return;
        let i = n.getAttribute(`href`) || ``;
        if (!/^\/(#|$|bestand\/|boards\/|\?)/.test(i) && i !== `/`) return;
        let a = r();
        a != null && e(a) && (t.preventDefault(), t.stopPropagation(), c(i));
      },
      !0,
    ),
    { isUntitled: () => e(r()), ask: c }
  );
}
export { t };
