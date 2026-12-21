(() => {
if (top !== self) { document.body.textContent = ''; return; }
const C = window.CC, $ = s => document.querySelector(s), app = $('#app');
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k,v){ try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
let session = store.get('cc.session'), db = store.get('cc.data') || { tasks:[], commands:[], rules:[] };
let tab = 'mine', area = '', sel = null, events = [], offline = false, timer = null;
const drafts = {};

// ---------- сеть
class Auth extends Error {}
async function auth(grant, body) {
  const r = await fetch(`${C.url}/auth/v1/token?grant_type=${grant}`, { method:'POST', headers:{ apikey:C.key, 'Content-Type':'application/json' }, body:JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw r.status >= 500 || r.status === 429 ? new Error('Сервер занят, попробуйте через минуту') : new Auth('Почта или пароль не подошли');
  session = { access:j.access_token, refresh:j.refresh_token, exp:Date.now() + (j.expires_in - 60) * 1000 };
  store.set('cc.session', session);
}
let refreshing = null;
async function api(path, opt = {}) {
  if (Date.now() > session.exp) {
    refreshing = refreshing || auth('refresh_token', { refresh_token:session.refresh }).finally(() => { refreshing = null; });
    await refreshing;
  }
  const r = await fetch(C.url + path, { ...opt, headers:{ apikey:C.key, Authorization:'Bearer ' + session.access, 'Content-Type':'application/json', Prefer:'return=representation', ...opt.headers } });
  if (r.status === 401) throw new Auth('Войдите еще раз');
  if (!r.ok) throw new Error('Не сохранилось, попробуйте еще раз');
  return r.status === 204 ? null : r.json();
}
const rest = (p, method, body) => api('/rest/v1/' + p, method ? { method, body:JSON.stringify(body) } : {});
function fail(e) {
  if (e instanceof Auth) { logout(); toast(e.message); }
  else toast(e instanceof TypeError ? 'Нет сети, изменение не сохранено' : e.message);
}
function logout() { session = null; store.set('cc.session', null); store.set('cc.data', null); db = { tasks:[], commands:[], rules:[] }; sel = null; clearTimeout(timer); login(); }

async function load() {
  clearTimeout(timer);
  if (!session) return;
  try {
    const [tasks, commands, rules] = await Promise.all([
      rest('tasks_ranked?status=eq.open&order=score.desc,first_seen_at.asc&limit=500'),
      rest('commands?order=created_at.desc&limit=100'),
      rest('rules?order=created_at.desc')]);
    db = { tasks, commands, rules, at:Date.now() }; offline = false; store.set('cc.data', db);
    if (sel && sel !== 'new') events = await rest(`events?task_id=eq.${sel}&order=created_at.desc&limit=100`);
  } catch (e) {
    if (e instanceof Auth) return fail(e);
    offline = true;
  }
  draw();
  if (!document.hidden) timer = setTimeout(load, db.commands.some(live) ? 6000 : 60000);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); else clearTimeout(timer); });

// ---------- подписи
const live = c => c.status === 'sent' || c.status === 'running';
const ST = { queued:'Команда ждет отправки', sent:'Передано координатору', running:'Координатор работает', needs_answer:'Нужен ваш ответ', draft_ready:'Черновик готов', done:'Команда выполнена', failed:'Не получилось', cancelled:'Отменено' };
const EV = { open:'Вернули в работу', done:'Сделано', dismissed:'Неактуально' };
const WHO = { denis:'Вы', coordinator:'Координатор', brief:'Утренний бриф' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const safe = u => /^(https?|tg):\/\//.test(u || '') ? esc(u) : '';
const day = d => new Date(d + 'T12:00').toLocaleDateString('ru', { day:'numeric', month:'short' });
const when = d => new Date(d).toLocaleString('ru', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' });
const plural = (n, a, b, c) => { const x = n % 100, y = n % 10; return x > 10 && x < 20 ? c : y === 1 ? a : y > 1 && y < 5 ? b : c; };
const cmdOf = id => db.commands.find(c => c.task_id === id);
function meta(t) {
  const m = [];
  if (t.overdue_days > 0) m.push(`<b>Просрочено на ${t.overdue_days} ${plural(t.overdue_days,'день','дня','дней')}</b>`);
  else if (t.due_on) m.push(`<b>До ${day(t.due_on)}</b>`);
  m.push(esc(t.area)); if (t.person) m.push(esc(t.person));
  if (t.age_days > 1) m.push(`Висит ${t.age_days} ${plural(t.age_days,'день','дня','дней')}`);
  return m.map(x => x.startsWith('<') ? x : `<span>${x}</span>`).join('');
}

// ---------- экраны
function login(msg = '') {
  app.innerHTML = `<div class="login"><form id="lf"><p class="eyebrow">Rogov Pro</p><h1>Командный центр</h1>
  <label for="em">Почта</label><input id="em" type="email" autocomplete="username" required>
  <label for="pw">Пароль</label><input id="pw" type="password" autocomplete="current-password" required>
  <button class="btn">Войти</button><p class="err" role="alert">${esc(msg)}</p></form></div>`;
  $('#lf').onsubmit = async e => {
    e.preventDefault(); const b = e.target.querySelector('.btn'); b.disabled = true; b.textContent = 'Входим';
    try { await auth('password', { email:$('#em').value.trim(), password:$('#pw').value }); draw(); load(); }
    catch (x) { $('.err').textContent = x instanceof TypeError ? 'Нет сети' : x.message; b.disabled = false; b.textContent = 'Войти'; }
  };
}

function card(t) {
  const c = cmdOf(t.id), show = c && c.status !== 'done' && c.status !== 'cancelled';
  return `<article class="card ${sel === t.id ? 'on' : ''}">
  <button class="open" data-a="open" data-id="${t.id}"><div class="meta">${meta(t)}</div><h3>${esc(t.title)}</h3>
  ${t.details ? `<p class="txt">${esc(t.details)}</p>` : ''}${show ? `<span class="cmd ${live(c) ? 'live' : ''}">${ST[c.status]}</span>` : ''}</button>
  <div class="acts"><button data-a="done" data-id="${t.id}">Сделано</button><button data-a="dismissed" data-id="${t.id}">Неактуально</button><button data-a="command" data-id="${t.id}">Команда</button></div></article>`;
}
function cmdBlock(c) {
  const d = c.draft;
  return `<div class="meta"><b>${ST[c.status]}</b><span>${when(c.created_at)}</span></div><p class="body">${esc(c.text)}</p>
  ${c.result ? `<div class="draft"><p class="body">${esc(c.result)}</p></div>` : ''}
  ${d && d.text ? `<div class="draft"><div class="meta"><span>${esc([d.channel, d.to].filter(Boolean).join(', '))}</span></div><p class="body">${esc(d.text)}</p>
  <div class="btns"><button class="btn" data-a="copy" data-id="${c.id}">Скопировать</button>${safe(d.link) ? `<a class="btn alt" style="display:inline-flex;align-items:center;text-decoration:none" href="${safe(d.link)}" target="_blank" rel="noopener noreferrer">Открыть чат</a>` : ''}</div></div>` : ''}
  ${c.status === 'queued' ? `<p class="body">${esc(c.error || '')}</p><div class="btns"><button class="btn alt" data-a="retry" data-id="${c.id}">Отправить еще раз</button></div>` : ''}
  ${safe(c.session_url) ? `<a class="a" href="${safe(c.session_url)}" target="_blank" rel="noopener noreferrer">Ход работы в Claude</a>` : ''}`;
}
function panel() {
  if (sel === 'new') return `<div class="panel"><div class="row"><h2 class="grow">Новая запись</h2><button class="close" data-a="close" aria-label="Закрыть">×</button></div>
   <label for="nt">Что нужно сделать</label><textarea id="nt" data-d="new">${esc(drafts.new || '')}</textarea>
   <label for="nd">Срок, если есть</label><input id="nd" type="date">
   <div class="btns"><button class="btn" data-a="addtask">Сохранить задачу</button><button class="btn alt" data-a="sendfree">Отправить как команду</button></div></div>`;
  const t = db.tasks.find(x => x.id === sel); if (!t) return '';
  const cs = db.commands.filter(c => c.task_id === t.id), ids = new Set(cs.map(c => c.id));
  const items = [...cs.map(c => ({ at:c.created_at, h:cmdBlock(c) })),
    ...events.filter(e => e.task_id === t.id && !(e.command_id && ids.has(e.command_id))).map(e => ({ at:e.created_at,
      h:`<div class="meta"><span>${WHO[e.actor]}</span><span>${when(e.created_at)}</span></div><p class="body">${e.kind === 'created' ? 'Задача появилась' + (e.body ? ': ' + esc(e.body) : '') : e.kind === 'status' ? EV[e.body] || '' : esc(e.body)}</p>` }))]
    .sort((a, b) => b.at.localeCompare(a.at));
  return `<div class="panel"><div class="row" style="align-items:flex-start"><div class="grow"><div class="meta">${meta(t)}</div><h2>${esc(t.title)}</h2></div><button class="close" data-a="close" aria-label="Закрыть">×</button></div>
  ${t.details ? `<p class="body">${esc(t.details)}</p>` : ''}${safe(t.source_url) ? `<a class="a" href="${safe(t.source_url)}" target="_blank" rel="noopener noreferrer">Открыть источник</a>` : ''}
  <label for="ct">Команда или комментарий</label><textarea id="ct" data-d="${t.id}" placeholder="Подготовь сообщение Евгению: перенести встречу на вторник">${esc(drafts[t.id] || '')}</textarea>
  <div class="btns"><button class="btn" data-a="send">Отправить команду</button><button class="btn alt" data-a="note">Только комментарий</button></div>
  <div class="btns"><button class="btn alt" data-a="done" data-id="${t.id}">Сделано</button><button class="btn alt" data-a="dismissed" data-id="${t.id}">Неактуально</button></div>
  <ul class="log">${items.map(i => `<li>${i.h}</li>`).join('')}</ul></div>`;
}
const empty = (h, p) => `<div class="empty"><h2>${h}</h2><p>${p}</p></div>`;
function list() {
  if (tab === 'commands') {
    if (!db.commands.length) return empty('Команд пока нет', 'Откройте задачу и нажмите «Команда».');
    return db.commands.map(c => { const t = db.tasks.find(x => x.id === c.task_id);
      return `<article class="card" style="padding:14px 16px">${t ? `<button class="a" data-a="open" data-id="${t.id}">${esc(t.title)}</button>` : ''}${cmdBlock(c)}</article>`; }).join('');
  }
  if (tab === 'rules') return `<form id="rf"><label for="rt">Новое правило</label><textarea id="rt" data-d="rule" placeholder="Встречи на выходных не предлагать">${esc(drafts.rule || '')}</textarea><div class="btns" style="margin-bottom:20px"><button class="btn">Добавить правило</button></div></form>` +
    db.rules.map(r => `<article class="card"><div class="open"><div class="meta"><b>${{ proposed:'Предложил координатор', active:'Действует', off:'Выключено' }[r.state]}</b></div><p class="body">${esc(r.text)}</p></div>
    <div class="acts" style="grid-template-columns:1fr"><button data-a="rule" data-id="${r.id}">${r.state === 'active' ? 'Выключить' : 'Включить'}</button></div></article>`).join('');
  const all = db.tasks.filter(t => t.direction === tab), areas = [...new Set(all.map(t => t.area))];
  if (area && !areas.includes(area)) area = '';
  const ts = all.filter(t => !area || t.area === area);
  if (!all.length) return tab === 'mine' ? empty('На вас ничего не висит', 'Новые задачи придут с утренним брифом.') : empty('Никто ничего не должен', 'Обещания других людей появятся здесь после брифа.');
  return (areas.length > 1 ? `<div class="chips">${['', ...areas].map(a => `<button data-a="area" data-id="${esc(a)}" aria-pressed="${a === area}">${a ? esc(a) : 'Все'}</button>`).join('')}</div>` : '') + ts.map(card).join('');
}
function draw() {
  if (!session) return login();
  const f = document.activeElement, keep = f && f.id && { id:f.id, s:f.selectionStart, e:f.selectionEnd }, date = $('#nd') && $('#nd').value;
  const side = $('.side'), sy = side ? side.scrollTop : 0, sx = $('.tabs') ? $('.tabs').scrollLeft : 0, cx = $('.chips') ? $('.chips').scrollLeft : 0;
  const n = k => db.tasks.filter(t => t.direction === k).length, mine = n('mine'), od = db.tasks.filter(t => t.direction === 'mine' && t.overdue_days > 0).length;
  const att = db.commands.filter(c => ['needs_answer','draft_ready','failed'].includes(c.status) && db.tasks.some(t => t.id === c.task_id)).length;
  const p = panel();
  app.innerHTML = `<header class="top"><div class="wrap"><div class="row"><p class="eyebrow grow">Командный центр</p><button class="link" data-a="logout">Выйти</button></div>
  <div class="hero"><span class="num">${mine}</span><div><h1>${plural(mine,'задача','задачи','задач')} на вас</h1><p>${offline ? `Нет связи. Данные ${db.at ? 'на ' + when(db.at) : 'не загружены'}` : [od ? `Просрочено: ${od}` : 'Просроченных нет', att ? `ждут вас команд: ${att}` : ''].filter(Boolean).join(', ')}</p></div></div>
  <div class="tabs" role="tablist">${[['mine','Я должен',mine],['theirs','Мне должны',n('theirs')],['commands','Команды',''],['rules','Правила','']].map(([k,l,c]) => `<button role="tab" data-a="tab" data-id="${k}" aria-selected="${k === tab}">${l}${c !== '' ? `<i>${c}</i>` : ''}</button>`).join('')}</div></div></header>
  <main class="wrap main ${p ? 'two' : ''}"><section>${list()}</section>${p ? `<aside class="side on">${p}</aside>` : ''}</main>
  ${p ? '' : '<button class="btn fab" data-a="new">Добавить</button>'}`;
  document.body.style.overflow = p && innerWidth < 900 ? 'hidden' : '';
  if ($('.side')) $('.side').scrollTop = sy; $('.tabs').scrollLeft = sx; if ($('.chips')) $('.chips').scrollLeft = cx;
  if (date && $('#nd')) $('#nd').value = date;
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus({ preventScroll:true }); try { el.setSelectionRange(keep.s, keep.e); } catch {} } }
  const rf = $('#rf'); if (rf) rf.onsubmit = e => { e.preventDefault(); const text = $('#rt').value.trim(); if (text) run(async () => { await rest('rules','POST',{ text }); drafts.rule = ''; }); };
}

// ---------- действия
let tt; function toast(text, label, fn) {
  const el = $('#toast'); el.textContent = text; clearTimeout(tt);
  if (label) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { el.className = ''; fn(); }; el.append(b); }
  el.className = 'on'; tt = setTimeout(() => { el.className = ''; }, 6000);
}
let busy = false;
async function run(fn) { if (busy) return; busy = true; try { await fn(); await load(); } catch (e) { fail(e); } finally { busy = false; } }
async function setStatus(id, status) {
  const before = db.tasks; db.tasks = db.tasks.filter(t => t.id !== id); if (sel === id) close(); draw();
  try {
    await rest('tasks?id=eq.' + id, 'PATCH', { status });
    toast(EV[status], 'Вернуть', () => run(() => rest('tasks?id=eq.' + id, 'PATCH', { status:'open' })));
  } catch (e) { db.tasks = before; draw(); fail(e); }
}
const dispatch = id => api('/functions/v1/dispatch', { method:'POST', body:JSON.stringify({ command_id:id }) });
async function command(task_id, text) {
  const [c] = await rest('commands', 'POST', { task_id, text });
  try { const r = await dispatch(c.id); toast(r.status === 'sent' ? 'Передано координатору' : 'Команда сохранена, координатор пока не запущен'); }
  catch { toast('Команда сохранена, но не отправлена'); }
}
async function open(id, focus) {
  sel = id; events = []; if (!history.state) history.pushState({ p:1 }, ''); draw();
  if ($('.side')) $('.side').scrollTop = 0;
  if (focus) { const el = $('#ct') || $('#nt'); if (el) el.focus(); }
  if (id !== 'new') try { const ev = await rest(`events?task_id=eq.${id}&order=created_at.desc&limit=100`); if (sel === id) { events = ev; draw(); } } catch {}
}
function close() { sel = null; document.body.style.overflow = ''; if (history.state) history.back(); }
addEventListener('popstate', () => { if (sel) { sel = null; draw(); } });
app.addEventListener('input', e => { if (e.target.dataset.d) drafts[e.target.dataset.d] = e.target.value; });
app.addEventListener('keydown', e => { if (e.key === 'Escape' && sel) { close(); draw(); } });
app.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const { a, id } = b.dataset;
  if (a === 'open') open(id); else if (a === 'command') open(id, true); else if (a === 'new') open('new', true);
  else if (a === 'close') { close(); draw(); }
  else if (a === 'done' || a === 'dismissed') setStatus(id, a);
  else if (a === 'tab') { tab = id; area = ''; draw(); scrollTo(0, 0); }
  else if (a === 'area') { area = id; draw(); }
  else if (a === 'logout') logout();
  else if (a === 'retry') run(async () => { const r = await dispatch(id); toast(r.status === 'sent' ? 'Передано координатору' : 'Координатор пока не запущен'); });
  else if (a === 'copy') { const c = db.commands.find(x => x.id === id); navigator.clipboard.writeText(c.draft.text).then(() => toast('Текст скопирован'), () => toast('Не удалось скопировать, выделите текст вручную')); }
  else if (a === 'rule') { const r = db.rules.find(x => x.id === id); run(() => rest('rules?id=eq.' + id, 'PATCH', { state:r.state === 'active' ? 'off' : 'active' })); }
  else if (a === 'send' || a === 'note') { const text = $('#ct').value.trim(), t = sel; if (!text) return $('#ct').focus();
    run(async () => { if (a === 'send') await command(t, text); else { await rest('events', 'POST', { task_id:t, kind:'comment', actor:'denis', body:text }); toast('Комментарий сохранен'); } drafts[t] = ''; $('#ct') && ($('#ct').value = ''); }); }
  else if (a === 'addtask' || a === 'sendfree') { const text = $('#nt').value.trim(); if (!text) return $('#nt').focus();
    run(async () => { if (a === 'sendfree') { await command(null, text); tab = 'commands'; }
      else { const [h, ...r] = text.split('\n'); await rest('tasks', 'POST', { title:h.slice(0, 300), details:[h.slice(300), ...r].join('\n').trim() || null, due_on:$('#nd').value || null }); toast('Задача сохранена'); tab = 'mine'; }
      drafts.new = ''; close(); }); }
});
draw(); load();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
})();
