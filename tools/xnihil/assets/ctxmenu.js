var e = null;
function t() {
  e &&= (e.remove(), null);
}
function n(n, r, i) {
  t();
  let a = i.filter((e, t, n) => e && (e !== `-` || (t !== 0 && n[t - 1] !== `-` && t !== n.length - 1)));
  ((e = document.createElement(`div`)),
    (e.className = `ctx`),
    e.setAttribute(`role`, `menu`),
    a.forEach((n) => {
      if (n === `-`) {
        e.appendChild(document.createElement(`hr`));
        return;
      }
      let r = document.createElement(`button`);
      ((r.type = `button`),
        r.setAttribute(`role`, `menuitem`),
        (r.innerHTML = `<span></span>` + (n.kbd ? `<kbd></kbd>` : ``)),
        (r.firstChild.textContent = n.label),
        n.kbd && (r.lastChild.textContent = n.kbd),
        n.disabled && (r.disabled = !0),
        (r.onclick = (e) => {
          (e.stopPropagation(), t(), n.disabled || n.fn());
        }),
        e.appendChild(r));
    }),
    document.body.appendChild(e));
  let o = e.getBoundingClientRect();
  ((e.style.left = Math.max(4, Math.min(n, innerWidth - o.width - 4)) + `px`), (e.style.top = Math.max(4, Math.min(r, innerHeight - o.height - 4)) + `px`));
  let s = e.querySelector(`button:not([disabled])`);
  s && s.focus();
}
(addEventListener(
  `pointerdown`,
  (n) => {
    e && !e.contains(n.target) && t();
  },
  !0,
),
  addEventListener(
    `keydown`,
    (n) => {
      if (e) {
        if (n.key === `Escape`) (t(), n.stopPropagation());
        else if (n.key === `ArrowDown` || n.key === `ArrowUp`) {
          let t = [...e.querySelectorAll(`button:not([disabled])`)],
            r = t[(t.indexOf(document.activeElement) + (n.key === `ArrowDown` ? 1 : -1) + t.length) % t.length];
          (r && r.focus(), n.preventDefault());
        }
      }
    },
    !0,
  ),
  addEventListener(`blur`, t),
  addEventListener(`resize`, t));
export { n as t };
