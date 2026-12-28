document.getElementById('rezims').addEventListener('click', function () {
  var l = document.getElementById('lapa').classList.toggle('light');
  try { localStorage.setItem('virte-theme', l ? 'light' : 'dark'); } catch (e) {}
});
// Telefonā atvērtā grupa ir redzama izvēlnē
var t = document.querySelector('.tabs'), a = document.querySelector('.tabs .on');
// Attēls palielinās pēc klikšķa; aizveras ar klikšķi vai Esc
var z = document.querySelector('.zb');
if (z) {
  document.querySelectorAll('.zm').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = b.querySelector('img'), g = z.querySelector('img');
      g.src = i.getAttribute('data-l'); g.alt = i.alt; z.querySelector('p').textContent = i.alt; z.showModal();
    });
  });
  z.addEventListener('click', function () { z.close(); });
}
if (t && a) t.scrollLeft = a.offsetLeft - (t.clientWidth - a.offsetWidth) / 2;
