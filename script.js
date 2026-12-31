const c = document.getElementById('panggung'), x = c.getContext('2d');
const el = id => document.getElementById(id);

function garis(a, b, d, e) { x.beginPath(); x.moveTo(a, b); x.lineTo(d, e); x.stroke(); }
function bulat(a, b, r, warna) { x.fillStyle = warna; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); x.stroke(); }

function gambar(ms) {
  const t = ms / 1000, g = el('gerak').value, kepala = el('kepala').value;
  x.fillStyle = '#bfe3ff'; x.fillRect(0, 0, 640, 400);
  x.fillStyle = '#9bd47a'; x.fillRect(0, 330, 640, 70);
  const px = g === 'jalan' ? ((t * 100) % 760) - 60 : 320;
  const y = g === 'lompat' ? -Math.abs(Math.sin(t * 4)) * 60 : 0;
  const ayun = g === 'jalan' ? Math.sin(t * 8) * 30 : 0;
  x.strokeStyle = '#222'; x.lineWidth = 6; x.lineCap = 'round';
  // kaki
  garis(px, 270 + y, px - 20 + ayun, 340 + y);
  garis(px, 270 + y, px + 20 - ayun, 340 + y);
  // badan
  x.fillStyle = el('baju').value; x.fillRect(px - 28, 195 + y, 56, 80);
  // tangan
  garis(px - 28, 210 + y, px - 60 - ayun, 255 + y);
  if (g === 'lambai') garis(px + 28, 210 + y, px + 65 + Math.sin(t * 9) * 14, 160 + y);
  else garis(px + 28, 210 + y, px + 60 + ayun, 255 + y);
  // kepala
  if (kepala === 'hijab') bulat(px, 148 + y, 62, '#f28bb4');
  bulat(px, 150 + y, 48, '#ffd6ac');
  if (kepala === 'peci') { x.fillStyle = '#111'; x.fillRect(px - 36, 92 + y, 72, 30); }
  bulat(px - 16, 145 + y, 2, '#222'); bulat(px + 16, 145 + y, 2, '#222');
  x.beginPath(); x.arc(px, 162 + y, 14, 0.2, 2.9); x.stroke();
  // balon kata
  const kata = el('ucapan').value;
  if (kata) {
    x.font = 'bold 24px sans-serif'; x.textAlign = 'center';
    const w = x.measureText(kata).width + 30;
    x.fillStyle = '#fff'; x.fillRect(320 - w / 2, 20, w, 46);
    x.fillStyle = '#222'; x.fillText(kata, 320, 51);
  }
  requestAnimationFrame(gambar);
}
requestAnimationFrame(gambar);

el('rekam').onclick = () => {
  const status = el('status');
  if (!window.MediaRecorder || !c.captureStream) {
    status.textContent = 'Browser ini belum mendukung rekam. Coba Chrome terbaru.';
    return;
  }
  const rec = new MediaRecorder(c.captureStream(30)), data = [];
  rec.ondataavailable = e => data.push(e.data);
  rec.onstop = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(data, { type: rec.mimeType }));
    a.download = 'animasi.' + (rec.mimeType.includes('mp4') ? 'mp4' : 'webm');
    a.click();
    status.textContent = 'Video sudah diunduh.';
    el('rekam').disabled = false;
  };
  el('rekam').disabled = true;
  status.textContent = 'Merekam…';
  rec.start();
  setTimeout(() => rec.stop(), 4000);
};
