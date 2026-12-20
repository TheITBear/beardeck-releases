import { API, PANEL_HEADERS, api, bridge, cfg, fmtDur, fmtHM, fmtMem, h, haptic, toast, tp } from '../main.js';
import { W } from '../registry.js';
import { every } from './helpers.js';

// ---------------------------------------------------------------- BEARDECK widgets: OctoPrint, Situation room, Social, Pen pad

const fmtLeft = (s) => {
  if (s == null || !isFinite(s)) return '—';
  const m = Math.max(0, Math.round(s / 60));
  return m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m}m`;
};
const deg = (v, target) => (v == null ? '—' : Math.round(v) + (target ? '/' + Math.round(target) : '') + '°');

// OctoPrint (OctoPi or remote): the agent reads each printer (BearDeck/OctoPrint.cs) only while this widget asks, and
// returns names and state, never an address or a key. The webcam picture comes through the agent too.
W['octoprint-bd'] = { // BEARDECK: not 'octoprint', which is BearDeck's own (local, read-only) widget
  needs: ['tick'],
  create(box, { o }) {
    box.classList.add('octoprint');
    box.style.cssText += ';display:flex;flex-direction:column;gap:6px;overflow:hidden';
    let data = null, failed = false, sig = '', camUrl = '';
    const want = String(o.printer || '').trim().toLowerCase();
    const cam = h('img', 'op-cam'); cam.alt = ''; cam.style.cssText = 'width:100%;flex:1;min-height:0;object-fit:contain;border-radius:10px;background:#000';
    cam.hidden = true;
    const body = h('div', 'op-body');
    box.append(body, cam);
    const command = async (p, c) => {
      haptic();
      try {
        const r = await fetch(`${API}/beardeck/octoprint/command?name=${encodeURIComponent(p.name)}&command=${c}`, { method: 'POST', headers: PANEL_HEADERS });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) toast(j.error || 'HTTP ' + r.status);
      } catch (_) { toast(tp('No answer from the computer')); }
    };
    const render = () => {
      const key = JSON.stringify([data, failed, Math.floor(Date.now() / 60000)], (k, v) => (k === 'at' ? undefined : v));
      if (key === sig) return; sig = key;
      if (!data) { body.replaceChildren(h('div', 'empty', failed ? tp('Not available') : tp('Loading…'))); return; }
      const list = (data.printers || []).filter((p) => !want || p.name.toLowerCase() === want);
      if (!list.length) { body.replaceChildren(h('div', 'empty', tp('Add the printer in the computer’s settings: Shortcuts › OctoPrint printers'))); return; }
      body.replaceChildren(...list.map((p) => {
        if (!p.ok) return h('div', 'op-card', h('b', null, p.name), h('div', 'st-error', p.error === 'auth' ? tp('API key refused') : tp('The printer does not answer')));
        const printing = p.state === 'Printing', paused = p.state === 'Paused' || p.state === 'Pausing';
        const pct = p.progress == null ? null : Math.round(p.progress);
        const bar = h('div', 'op-bar'); bar.style.cssText = 'height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden';
        const fill = h('i'); fill.style.cssText = `display:block;height:100%;width:${pct ?? 0}%;background:var(--accent)`; bar.append(fill);
        const eta = p.left != null && (printing || paused) ? ' · ' + tp('done at') + ' ' + fmtHM(new Date(Date.now() + p.left * 1000)) : '';
        const row = (...c) => { const d = h('div', null, ...c); d.style.cssText = 'display:flex;justify-content:space-between;gap:8px;font-size:12px;opacity:.85'; return d; };
        const card = h('div', 'op-card',
          row(h('b', null, p.name), h('span', null, p.state)),
          pct != null && (printing || paused) ? h('div', 'op-pct', pct + '%') : null,
          bar,
          row(h('span', null, p.file || ''), h('span', null, (printing || paused) ? fmtLeft(p.left) + eta : '')),
          row(h('span', null, '🔥 ' + deg(p.tool, p.toolTarget)), h('span', null, '🛏️ ' + deg(p.bed, p.bedTarget))));
        card.style.cssText = 'display:flex;flex-direction:column;gap:4px';
        const pctEl = card.querySelector('.op-pct'); if (pctEl) pctEl.style.cssText = 'font-size:26px;font-weight:700;line-height:1';
        if (printing || paused) {
          const pause = h('button', null, paused ? '▶ ' + tp('Resume') : '⏸ ' + tp('Pause'));
          pause.onclick = () => command(p, paused ? 'resume' : 'pause');
          // cancelling a print cannot be undone: it needs a long press
          const stop = h('button', null, '⏹ ' + tp('Hold to cancel'));
          let timer = 0;
          stop.onpointerdown = () => { timer = setTimeout(() => command(p, 'cancel'), 1200); };
          stop.onpointerup = stop.onpointerleave = () => clearTimeout(timer);
          for (const b of [pause, stop]) { b.type = 'button'; b.style.cssText = 'flex:1;border:0;border-radius:10px;padding:6px;background:rgba(255,255,255,.1);color:inherit;font:inherit'; }
          const btns = h('div', null, pause, stop); btns.style.cssText = 'display:flex;gap:6px'; card.append(btns);
        }
        return card;
      }));
    };
    const loadCam = async () => {
      const p = (data?.printers || []).find((x) => !want || x.name.toLowerCase() === want);
      if (o.camera === false || !p?.ok) { cam.hidden = true; return; }
      try {
        const r = await fetch(`${API}/beardeck/octoprint/snapshot?name=${encodeURIComponent(p.name)}&t=${Date.now()}`, { cache: 'no-store', headers: PANEL_HEADERS });
        if (!r.ok) { cam.hidden = true; return; }
        const url = URL.createObjectURL(await r.blob());
        cam.onload = () => { if (camUrl) URL.revokeObjectURL(camUrl); camUrl = url; };
        cam.src = url; cam.hidden = false;
      } catch (_) { cam.hidden = true; }
    };
    const tick = every(5000, async () => {
      try { data = await api('/beardeck/octoprint', 'GET', 12000); failed = false; } catch (_) { failed = true; }
      render(); loadCam();
    });
    return { update: () => { tick(); render(); }, destroy() { if (camUrl) URL.revokeObjectURL(camUrl); } };
  },
};

// Social: TikTok, Instagram, Facebook, Messenger and WhatsApp as they are in THIS device's status bar (the app reads them
// on request, SocialNotifications.kt): only the apps installed here, nothing sent to the computer.
const SOCIAL = {
  whatsapp: ['WhatsApp', '#25D366'], instagram: ['Instagram', '#E1306C'], facebook: ['Facebook', '#1877F2'],
  messenger: ['Messenger', '#0084FF'], tiktok: ['TikTok', '#FE2C55'], muse: ['Muse', '#7B61FF'],
};
W.social = {
  needs: ['tick'],
  create(box, { o }) {
    box.style.cssText += ';display:flex;flex-direction:column;gap:6px;overflow:auto';
    const only = Array.isArray(o.apps) && o.apps.length ? new Set(o.apps) : null;
    let sig = '';
    const render = () => {
      if (box.contains(document.activeElement)) return; // a reply is being typed: don't redraw under it
      let d = null;
      if (cfg.beardeckSocial === true && bridge?.social) { try { d = JSON.parse(bridge.social() || 'null'); } catch (_) {} }
      const key = JSON.stringify([cfg.beardeckSocial, !!bridge?.social, d]); if (key === sig) return; sig = key;
      const title = h('div', 'w-title', o.title || tp('Social'));
      if (cfg.beardeckSocial !== true) { box.replaceChildren(title, h('div', 'empty', tp('Turn on Social notifications in the computer’s settings (General)'))); return; }
      if (!bridge?.social) { box.replaceChildren(title, h('div', 'empty', tp('Works in the BearDeck app on Android'))); return; }
      if (!d) return;
      if (!d.access) {
        const b = h('button', null, tp('Allow notification access')); b.type = 'button';
        b.style.cssText = 'border:0;border-radius:10px;padding:8px 12px;background:var(--accent);color:#000;font:inherit;font-weight:600';
        b.onclick = () => bridge.openNotificationAccess?.();
        box.replaceChildren(title, h('div', 'empty', tp('BearDeck needs notification access on this device')), b);
        return;
      }
      const apps = d.apps.filter((a) => !only || only.has(a.id));
      if (!apps.length) { box.replaceChildren(title, h('div', 'empty', tp('None of these apps is installed on this device'))); return; }
      box.replaceChildren(title, ...apps.map((a) => {
        const [name, color] = SOCIAL[a.id] || [a.id, '#888'];
        const badge = h('span', null, String(a.count));
        badge.style.cssText = `min-width:22px;text-align:center;border-radius:11px;padding:1px 7px;font-weight:700;font-size:12px;background:${a.count ? color : 'rgba(255,255,255,.12)'};color:#fff`;
        const head = h('div', null, h('b', null, name), badge); head.style.cssText = `display:flex;justify-content:space-between;align-items:center;border-left:3px solid ${color};padding-left:8px`;
        const items = o.text === false ? [] : a.items.slice(0, 3).map((n) => {
          const line = h('div', null, h('b', null, n.title ? n.title + ': ' : ''), n.text);
          line.style.cssText = 'font-size:12px;opacity:.85;padding-left:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
          if (n.key && bridge.socialOpen) { line.style.cursor = 'pointer'; line.onclick = () => { haptic(); bridge.socialOpen(n.key); }; }
          if (!n.reply || o.reply === false || !bridge.socialReply) return line;
          // Android's own Reply button of that notification; the keyboard's microphone dictates
          const input = h('input'); input.type = 'text'; input.enterKeyHint = 'send'; input.placeholder = tp('Reply…');
          input.style.cssText = 'flex:1;min-width:0;border:0;border-radius:14px;padding:6px 10px;background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:12px';
          const send = h('button', null, tp('Send')); send.type = 'button';
          send.style.cssText = `border:0;border-radius:14px;padding:6px 12px;background:${color};color:#fff;font:inherit;font-size:12px;font-weight:600`;
          const go = () => {
            const text = input.value.trim(); if (!text) return;
            haptic();
            const ok = bridge.socialReply(n.key, text);
            input.value = ''; input.placeholder = ok ? tp('Sent') : tp('Could not send: open the app'); input.blur(); sig = '';
          };
          send.onclick = go; input.onkeydown = (e) => { if (e.key === 'Enter') go(); };
          const row = h('div', null, input, send); row.style.cssText = 'display:flex;gap:6px;padding-left:11px';
          const wrap = h('div', null, line, row); wrap.style.cssText = 'display:flex;flex-direction:column;gap:4px';
          return wrap;
        });
        const card = h('div', null, head, ...items); card.style.cssText = 'display:flex;flex-direction:column;gap:3px';
        return card;
      }));
    };
    const tick = every(3000, render);
    return { update: () => { tick(); } };
  },
};

// Pen pad: the pen (and, if allowed, a finger) draws on the PC as a Windows pen with pressure; the pad stands for the
// main screen. The positions go on the trackpad's channel (BearDeck/PenInput.cs).
W['pen-pad'] = {
  needs: [], // nothing pushed: the pen goes out, nothing comes back
  create(box, { o }) {
    box.style.cssText += ';display:flex;flex-direction:column;gap:4px';
    const pad = h('div', 'pen-surface');
    pad.style.cssText = 'flex:1;border-radius:12px;background:rgba(255,255,255,.05);border:1px dashed rgba(255,255,255,.2);touch-action:none;position:relative';
    const hint = h('div', 'empty', bridge?.trackpad ? tp('Draw here: the pen writes on the computer’s main screen') : tp('Works in the BearDeck app on Android'));
    hint.style.cssText += ';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:.5';
    pad.append(hint);
    box.append(h('div', 'w-title', o.title || tp('Pen pad')), pad);
    if (!bridge?.trackpad) return {};
    const fingers = o.finger === true;
    let down = false, eraser = false, last = 0;
    const send = (kind, e) => {
      const r = pad.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      bridge.trackpad((eraser ? 'eraser' : 'pen') + kind, x, y, e.pressure || (kind === 'hover' ? 0 : 0.5));
    };
    const accept = (e) => e.pointerType === 'pen' || (fingers && e.pointerType === 'touch');
    pad.onpointerdown = (e) => {
      if (!accept(e)) return;
      e.preventDefault(); pad.setPointerCapture(e.pointerId);
      // the pen's eraser end, or its barrel button, erases
      eraser = e.button === 5 || (e.buttons & 32) !== 0 || (e.buttons & 2) !== 0;
      down = true; hint.hidden = true; send('down', e);
    };
    pad.onpointermove = (e) => {
      if (!accept(e)) return;
      const now = performance.now(); if (now - last < 8) return; last = now; // about 120 a second at most
      send(down ? 'move' : 'hover', e);
    };
    pad.onpointerup = pad.onpointercancel = (e) => { if (!down || !accept(e)) return; down = false; send('up', e); };
    return {};
  },
};

// Situation room: Proxmox VE, Zabbix and Veeam B&R (BearDeck/Infra.cs). The computer reads each server with the token it
// keeps and returns names and states only. A Zabbix problem can be acknowledged with a long press when the widget allows it.
const SEV = ['#94a3b8', '#60a5fa', '#facc15', '#fb923c', '#f87171', '#dc2626']; // not classified … disaster
const SEV_NAMES = ['Not classified', 'Information', 'Warning', 'Average', 'High', 'Disaster'];
const INFRA_ERRORS = { auth: 'Token or password refused', untrusted: 'Certificate not trusted: open Test in the settings', timeout: 'The server does not answer', notApi: 'Not the expected API', redirect: 'The address redirects' };
const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);
const ago = (ms) => (ms ? fmtDur(Date.now() - ms) : '—');
const infraBar = (p, warn = 80, bad = 92) => {
  const bar = h('div'); bar.style.cssText = 'height:5px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;flex:1;min-width:30px';
  const fill = h('i'); fill.style.cssText = `display:block;height:100%;width:${Math.min(100, p)}%;background:${p >= bad ? '#f87171' : p >= warn ? '#fb923c' : 'var(--accent)'}`;
  bar.append(fill); return bar;
};
const infraRow = (...c) => { const d = h('div', null, ...c); d.style.cssText = 'display:flex;gap:8px;align-items:center;font-size:12px;min-width:0'; return d; };
const clip = (text) => { const s = h('span', null, text); s.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'; return s; };
const chip = (n, label, color) => {
  const c = h('div', null, h('b', null, String(n)), h('span', null, label));
  c.style.cssText = `display:flex;flex-direction:column;align-items:center;flex:1;padding:4px 2px;border-radius:10px;background:${n ? color + '33' : 'rgba(255,255,255,.05)'};font-size:11px`;
  c.firstChild.style.cssText = 'font-size:20px;line-height:1.1'; return c;
};

function proxmoxView(d) {
  const nodes = d.nodes.map((n) => infraRow(h('span', null, n.online ? '🟢' : '🔴'), clip(n.name),
    h('span', null, 'CPU ' + Math.round(n.cpu * 100) + '%'), infraBar(Math.round(n.cpu * 100)),
    h('span', null, 'RAM ' + pct(n.mem, n.maxmem) + '%'), infraBar(pct(n.mem, n.maxmem))));
  const guests = infraRow(h('b', null, '▶ ' + d.running), h('span', null, tp('running')), h('b', null, '■ ' + d.stopped), h('span', null, tp('stopped')));
  const top = d.top.slice(0, 4).map((g) => infraRow(h('span', null, g.type === 'lxc' ? '📦' : '🖥️'), clip(g.name), h('span', null, Math.round(g.cpu * 100) + '%'), h('span', null, fmtMem(g.mem / 1048576))));
  const disks = d.storage.slice(0, 3).map((s) => infraRow(h('span', null, '💾'), clip(s.name + (s.node ? ' · ' + s.node : '')), infraBar(pct(s.used, s.total)), h('span', null, pct(s.used, s.total) + '%')));
  return [...nodes, guests, ...top, ...disks];
}

function zabbixView(srv, allowAck, ack) {
  const d = srv.data;
  const chips = h('div', null, ...[5, 4, 3, 2].map((i) => chip(d.counts[i], tp(SEV_NAMES[i]), SEV[i])));
  chips.style.cssText = 'display:flex;gap:4px';
  if (!d.problems.length) return [chips, h('div', 'empty', '✅ ' + tp('No problems'))];
  const items = d.problems.map((p) => {
    const row = infraRow(h('i'), clip(p.name), h('span', null, ago(p.clock)));
    row.firstChild.style.cssText = `width:8px;height:8px;border-radius:50%;flex:none;background:${SEV[p.severity]}`;
    const box = h('div', null, row, infraRow(h('span', null, (p.ack ? '✔︎ ' : '') + p.host)));
    box.lastChild.style.opacity = '.6';
    box.style.cssText = `padding:4px 6px;border-radius:8px;background:rgba(255,255,255,.04);${p.ack ? 'opacity:.55' : ''}`;
    if (allowAck && !p.ack) {
      // acknowledging changes the problem in Zabbix: a long press, like cancelling a print
      let timer = 0;
      box.onpointerdown = () => { timer = setTimeout(() => ack(srv, p), 900); };
      box.onpointerup = box.onpointerleave = () => clearTimeout(timer);
    }
    return box;
  });
  const list = h('div', null, ...items); list.style.cssText = 'display:flex;flex-direction:column;gap:4px;overflow:auto;min-height:0';
  return [chips, list];
}

function veeamView(d) {
  const chips = h('div', null, chip(d.failed, tp('Failed'), '#f87171'), chip(d.warning, tp('Warning'), '#fb923c'), chip(d.success, tp('Success'), '#4ade80'), chip(d.running, tp('Running'), '#60a5fa'));
  chips.style.cssText = 'display:flex;gap:4px';
  const icon = { Failed: '❌', Warning: '⚠️', Success: '✅' };
  const jobs = d.jobs.map((j) => infraRow(h('span', null, j.status.toLowerCase() === 'running' ? '⏳' : icon[j.result] || '•'), clip(j.name),
    h('span', null, j.lastRun ? ago(j.lastRun) : tp('never'))));
  const list = h('div', null, ...jobs); list.style.cssText = 'display:flex;flex-direction:column;gap:3px;overflow:auto;min-height:0';
  return [chips, list];
}

W.infra = {
  needs: ['tick'],
  create(box, { o }) {
    box.classList.add('infra');
    box.style.cssText += ';display:flex;flex-direction:column;gap:6px;overflow:hidden';
    let data = null, failed = false, sig = '';
    const want = String(o.server || '').trim().toLowerCase(), kind = ['proxmox', 'zabbix', 'veeam'].includes(o.kind) ? o.kind : '';
    const ack = async (srv, p) => {
      haptic();
      try {
        const r = await fetch(`${API}/beardeck/infra/ack?name=${encodeURIComponent(srv.name)}&id=${encodeURIComponent(p.id)}`, { method: 'POST', headers: PANEL_HEADERS });
        const j = await r.json().catch(() => ({}));
        toast(r.ok ? tp('Acknowledged') : j.error || 'HTTP ' + r.status);
        if (r.ok) { p.ack = true; sig = ''; render(); }
      } catch (_) { toast(tp('No answer from the computer')); }
    };
    const render = () => {
      const key = JSON.stringify([data, failed, Math.floor(Date.now() / 60000)], (k, v) => (k === 'at' ? undefined : v));
      if (key === sig) return; sig = key;
      if (!data) { box.replaceChildren(h('div', 'empty', failed ? tp('Not available') : tp('Loading…'))); return; }
      const srv = (data.servers || []).find((s) => (want ? s.name.toLowerCase() === want : !kind || s.kind === kind));
      if (!srv) { box.replaceChildren(h('div', 'empty', tp('Add the server in the computer’s settings: Shortcuts › Situation room'))); return; }
      const title = h('div', 'w-title', (o.title || srv.name) + ' · ' + { proxmox: 'Proxmox', zabbix: 'Zabbix', veeam: 'Veeam' }[srv.kind]);
      if (!srv.ok) { box.replaceChildren(title, h('div', 'st-error', tp(INFRA_ERRORS[srv.error] || 'The server does not answer'))); return; }
      const body = srv.kind === 'proxmox' ? proxmoxView(srv.data) : srv.kind === 'zabbix' ? zabbixView(srv, o.control === true, ack) : veeamView(srv.data);
      box.replaceChildren(title, ...body);
    };
    const tick = every(30000, async () => {
      try { data = await api('/beardeck/infra', 'GET', 20000); failed = false; } catch (_) { failed = true; }
      render();
    });
    return { update: () => { tick(); render(); } };
  },
};
