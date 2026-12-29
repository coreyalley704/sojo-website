/* 2027 page: series picker, tabs, invite copy, ?did= opens the story form */
{
const $$ = (s, r = document) => [...r.querySelectorAll(s)], toast = document.querySelector('.toast'); let tt;
const say = m => { if (!toast) return; toast.textContent = m; toast.hidden = false; clearTimeout(tt); tt = setTimeout(() => { toast.hidden = true; }, 2600); };
$$('.yk').forEach(k => { const b = $$('.yb', k), p = $$('.yp', k); b.forEach((x, i) => x.addEventListener('click', () => { b.forEach((y, j) => y.setAttribute('aria-pressed', j === i)); p.forEach((y, j) => { y.hidden = j !== i; }); })); });
$$('.tb').forEach(k => { const b = $$('[role=tab]', k), p = $$('[role=tabpanel]', k); const pick = i => { b.forEach((y, j) => { y.setAttribute('aria-selected', j === i); y.tabIndex = j === i ? 0 : -1; }); p.forEach((y, j) => { y.hidden = j !== i; }); };
  b.forEach((x, i) => { x.addEventListener('click', () => pick(i)); x.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + b.length) % b.length; pick(n); b[n].focus(); } }); }); pick(0); });
document.addEventListener('click', e => { const a = e.target.closest('a[href="#invite"]'); if (!a) return; const p = document.querySelector('#invite'), t = p && p.closest('[role=tabpanel]'); if (t) document.getElementById(t.getAttribute('aria-labelledby')).click(); });
const c = document.querySelector('#copyinv'); if (c) c.addEventListener('click', () => { const t = document.querySelector('.invt').textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => say('Invite copied.')).catch(() => say('Press and hold the words to copy them.')); });
const fit = () => $$('.fit').forEach(f => { const s = f.firstElementChild, z = f.clientWidth / 1000; s.style.transform = `scale(${z})`; f.style.height = Math.min(s.offsetHeight, 720) * z + 'px'; });
fit(); addEventListener('resize', fit); addEventListener('load', fit);
/* links from the Watch page and elsewhere land on /2027/?did=...#story: open the form, on that topic when given */
const fromUrl = () => { const did = new URLSearchParams(location.search).get('did'); if (!did && location.hash !== '#story') return; if (!window.storyForm || document.querySelector('dialog.ssf')) return; storyForm.open('mix', did && storyForm.topics.some(t => t[0] === did) ? did : ''); };
fromUrl(); addEventListener('hashchange', () => { if (location.hash === '#story') fromUrl(); });
}
