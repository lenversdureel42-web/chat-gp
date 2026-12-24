// Chat GP : sert le jeu et lui transmet le chat d'un live TikTok.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { WebSocketServer } from 'ws';
import * as TT from 'tiktok-live-connector';

const PORT = process.env.PORT || 3000;
const page = (await readFile(new URL('./index.html', import.meta.url), 'utf8')).replace('<html lang="fr">', '<html lang="fr" data-serveur>');

const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (path === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' }); return res.end(page); }
  if (path === '/ping') { res.writeHead(200); return res.end('ok'); }
  res.writeHead(404); res.end();
});

const rooms = new Map(); // pseudo -> { clients, live, timer, last }
const MAX = 3; // nombre de lives suivis en même temps
const url = i => typeof i === 'string' ? i : i ? (i.url || i.urls || i.urlList || i.mUrls || [])[0] || '' : '';
const user = u => u && {
  uniqueId: u.uniqueId || u.displayId || u.nickname, nickname: u.nickname,
  profilePictureUrl: u.profilePictureUrl || url(u.profilePicture) || url(u.avatarThumb) || url(u.avatarMedium)
};
const send = (room, event, data) => { const m = JSON.stringify({ event, data }); for (const c of room.clients) if (c.readyState === 1) c.send(m); };
const status = (room, ok, text) => { room.last = { ok, text }; send(room, 'status', room.last); };

function follow(name, room) {
  clearTimeout(room.timer);
  if (!room.clients.size) return;
  status(room, false, `Recherche du live de @${name}…`);
  const live = room.live = new TT.TikTokLiveConnection(name, process.env.EULER_KEY ? { apiKey: process.env.EULER_KEY } : {});
  const retry = text => {
    if (room.live !== live) return;
    room.live = null; try { live.disconnect()?.catch?.(() => {}); } catch {}
    status(room, false, text + ' Nouvel essai dans 30 secondes.');
    clearTimeout(room.timer); room.timer = setTimeout(() => follow(name, room), 30000);
  };
  const { WebcastEvent: E, ControlEvent: C } = TT;
  live.on(E.CHAT, d => send(room, 'chat', { user: user(d.user), comment: d.comment || d.content || '' }));
  live.on(E.LIKE, d => send(room, 'like', { user: user(d.user), likeCount: d.likeCount || d.count || 1 }));
  live.on(E.GIFT, d => {
    const g = d.giftDetails || d.gift || {};
    send(room, 'gift', { user: user(d.user || d.fromUser), giftType: g.giftType ?? g.type, repeatEnd: !!d.repeatEnd, giftName: g.giftName || g.name });
  });
  live.on(E.STREAM_END, () => retry('Le live est terminé.'));
  live.on(C.DISCONNECTED, () => retry('Liaison avec TikTok coupée.'));
  live.on(C.ERROR, e => console.error(name, e?.info || e?.message || e));
  live.connect().then(() => status(room, true, `Relié au live de @${name}.`)).catch(e => {
    const m = String(e?.message || e); console.error(name, m);
    retry(/offline|isn't online|not live/i.test(m) ? `@${name} n’est pas en live pour le moment.` : /rate|429/i.test(m) ? 'Trop d’essais pour l’instant.' : 'TikTok n’a pas répondu.');
  });
}

const wss = new WebSocketServer({ server, path: '/chat', maxPayload: 1024 });
wss.on('connection', (ws, req) => {
  const name = (new URL(req.url, 'http://x').searchParams.get('user') || '').replace(/^@/, '').trim().toLowerCase();
  const say = text => { ws.send(JSON.stringify({ event: 'status', data: { ok: false, text } })); };
  ws.on('error', () => {});
  if (!/^[a-z0-9._]{2,30}$/.test(name)) return say('Écris ton pseudo TikTok dans les réglages.');
  let room = rooms.get(name);
  if (!room) {
    if (rooms.size >= MAX) return say('Le serveur suit déjà trop de lives.');
    rooms.set(name, room = { clients: new Set });
  }
  clearTimeout(room.close); room.clients.add(ws);
  if (room.last) ws.send(JSON.stringify({ event: 'status', data: room.last }));
  if (!room.live && !room.timer) follow(name, room);
  ws.on('close', () => {
    room.clients.delete(ws);
    if (!room.clients.size) room.close = setTimeout(() => { // laisse le temps de recharger la page
      clearTimeout(room.timer); rooms.delete(name); const l = room.live; room.live = null; try { l?.disconnect()?.catch?.(() => {}); } catch {}
    }, 20000);
  });
});
process.on('unhandledRejection', e => console.error('erreur', e?.message || e));
server.listen(PORT, () => console.log('Chat GP prêt sur le port ' + PORT));
