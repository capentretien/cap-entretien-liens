// Décodage des liens de partage (utilisé par suivi.html et preuve.html)
async function unpack(h) {
  h = (h || '').replace(/^#/, ''); if (!h) throw new Error('vide');
  const t = h[0], s = h.slice(1).replace(/-/g, '+').replace(/_/g, '/'); const bin = atob(s + '==='.slice((s.length + 3) % 4));
  const u8 = Uint8Array.from(bin, ch => ch.charCodeAt(0));
  if (t === 'z') { const st = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return JSON.parse(await new Response(st).text()); }
  return JSON.parse(new TextDecoder().decode(u8));
}
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
