document.getElementById('rezims').addEventListener('click', function () {
  var l = document.getElementById('lapa').classList.toggle('light');
  try { localStorage.setItem('virte-theme', l ? 'light' : 'dark'); } catch (e) {}
});
// Telefonā atvērtā grupa ir redzama izvēlnē
var t = document.querySelector('.tabs'), a = document.querySelector('.tabs .on');
if (t && a) t.scrollLeft = a.offsetLeft - (t.clientWidth - a.offsetWidth) / 2;
