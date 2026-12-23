const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
function particle(cls, style) {
  const el = document.createElement('i');
  el.className = 'p ' + cls;
  Object.assign(el.style, style);
  document.body.appendChild(el);
  return el;
}
for (let i = 0; i < 35; i++) {
  const s = rand(2, 5) + 'px';
  particle('dust', {width: s, height: s, left: rand(0, 100) + '%', top: rand(30, 110) + '%',
    animationDuration: rand(5, 12) + 's', animationDelay: rand(0, 8) + 's'});
}
function confetti() {
  for (let i = 0; i < 90; i++) {
    const el = particle('conf', {width: rand(5, 9) + 'px', height: rand(8, 15) + 'px', left: rand(0, 100) + '%',
      background: ['#D4AF74', '#f3deb0', '#a87c3f'][i % 3],
      animationDuration: rand(3, 6) + 's', animationDelay: rand(0, 1.5) + 's'});
    el.style.setProperty('--x', rand(-90, 90) + 'px');
    setTimeout(() => el.remove(), 8000);
  }
}
$('openBtn').onclick = e => {
  e.target.disabled = true;
  $('env').classList.add('open');
  setTimeout(() => {
    $('rest').classList.add('show');
    $('party').scrollIntoView({behavior: 'smooth'});
    confetti();
  }, 1900);
};
document.querySelectorAll('[data-to]').forEach(b => b.onclick = () => $(b.dataset.to).scrollIntoView({behavior: 'smooth'}));
new IntersectionObserver((entries, obs) => {
  if (entries[0].isIntersecting) { confetti(); obs.disconnect(); }
}, {threshold: .5}).observe($('finale'));
$('again').onclick = confetti;