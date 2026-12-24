// Isi link-nya kalau aplikasinya sudah ada di Google Play.
// Tombol "Segera di Google Play" otomatis berubah jadi "Download" di semua halaman.
const DOWNLOAD = {
  todogym: '',
  woii: '',
  klang: '',
  nuvora: '',
};

document.querySelectorAll('[data-app]').forEach((el) => {
  const url = DOWNLOAD[el.dataset.app];
  if (!url) return;
  const a = document.createElement('a');
  a.className = 'btn go';
  a.href = url;
  a.textContent = 'Download';
  el.replaceWith(a);
});

const root = document.documentElement, lang = document.getElementById('lang');
const setLang = (l) => {
  root.lang = l;
  lang.textContent = l === 'en' ? 'ID' : 'EN';
  // Foto layar ikut bahasa: woii-popup-id.webp <-> woii-popup-en.webp
  document.querySelectorAll('img[data-shot]').forEach((i) => { i.src = `${i.dataset.shot}-${l}.webp`; });
};
let saved = null;
try { saved = localStorage.getItem('farlabs.lang'); } catch (e) {}
setLang(saved === 'en' || saved === 'id' ? saved : (navigator.language || 'id').toLowerCase().startsWith('id') ? 'id' : 'en');
lang.addEventListener('click', () => {
  const l = root.lang === 'en' ? 'id' : 'en';
  setLang(l);
  try { localStorage.setItem('farlabs.lang', l); } catch (e) {}
});
