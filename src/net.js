// Peer-to-peer rooms over WebRTC (PeerJS). The host's browser runs the game; guests send inputs and get snapshots.
import { Peer } from 'peerjs';

const PREFIX = 'hullabaloo-';
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

export function randomCode() {
  let s = '';
  for (let i = 0; i < 4; i++) s += LETTERS[(Math.random() * LETTERS.length) | 0];
  return s;
}

function peerOptions() {
  const q = new URLSearchParams(location.search);
  const o = { debug: +(q.get('peerdebug') || 1) };
  if (q.get('peerhost')) {
    o.host = q.get('peerhost'); o.port = +(q.get('peerport') || 9000); o.path = q.get('peerpath') || '/'; o.secure = q.get('peersecure') === '1';
  }
  o.config = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' },
    ],
  };
  return o;
}

// Host a room. Calls handlers.onConnect(conn), onData(conn, msg), onClose(conn).
export function hostRoom(handlers, tries = 0) {
  return new Promise((resolve, reject) => {
    const code = randomCode();
    const peer = new Peer(PREFIX + code, peerOptions());
    const conns = new Set();
    let opened = false;
    peer.on('open', () => {
      opened = true;
      resolve({
        code, peer,
        conns,
        broadcast(msg) { for (const c of conns) if (c.open) { try { c.send(msg); } catch (e) { /* ignore */ } } },
        send(conn, msg) { if (conn.open) try { conn.send(msg); } catch (e) { /* ignore */ } },
        close() { try { peer.destroy(); } catch (e) { /* ignore */ } },
      });
    });
    peer.on('connection', (conn) => {
      conn.on('open', () => { conns.add(conn); handlers.onConnect && handlers.onConnect(conn); });
      conn.on('data', (msg) => handlers.onData && handlers.onData(conn, msg));
      const gone = () => { if (conns.delete(conn)) handlers.onClose && handlers.onClose(conn); };
      conn.on('close', gone); conn.on('error', gone);
    });
    peer.on('disconnected', () => { if (opened) try { peer.reconnect(); } catch (e) { /* ignore */ } });
    peer.on('error', (err) => {
      if (!opened && err.type === 'unavailable-id' && tries < 5) { peer.destroy(); hostRoom(handlers, tries + 1).then(resolve, reject); return; }
      if (!opened) reject(err);
      else handlers.onError && handlers.onError(err);
    });
  });
}

// Join a room by code. Resolves with { send, close } once connected.
export function joinRoom(code, handlers) {
  return new Promise((resolve, reject) => {
    const peer = new Peer(peerOptions());
    let done = false;
    const fail = (err) => { if (!done) { done = true; reject(err); try { peer.destroy(); } catch (e) { /* ignore */ } } else handlers.onError && handlers.onError(err); };
    const timer = setTimeout(() => fail(new Error('timeout')), 15000);
    peer.on('open', () => {
      const conn = peer.connect(PREFIX + code.toUpperCase(), { reliable: true, serialization: 'json' });
      conn.on('open', () => {
        clearTimeout(timer); done = true;
        resolve({ peer, conn, send(msg) { if (conn.open) try { conn.send(msg); } catch (e) { /* ignore */ } }, close() { try { peer.destroy(); } catch (e) { /* ignore */ } } });
      });
      conn.on('data', (msg) => handlers.onData && handlers.onData(msg));
      conn.on('close', () => handlers.onClose && handlers.onClose());
      conn.on('error', (e) => fail(e));
    });
    peer.on('error', (err) => { clearTimeout(timer); fail(err); });
  });
}
