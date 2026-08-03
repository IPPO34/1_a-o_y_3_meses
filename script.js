/* ======================================================
   1) FECHA DE INICIO DE LA RELACIÓN
   Formato: 'AAAA-MM-DDTHH:MM:SS'
   ====================================================== */
const START_DATE = new Date('2025-05-03T08:30:00');

/* ======================================================
   2) CAPÍTULOS DE LA HISTORIA
   Agrega, borra o edita libremente. "image" es opcional:
   déjalo vacío ('') si no tienes foto para ese capítulo,
   o pon la ruta, ej: 'fotos/momento1.jpg'
   ====================================================== */
const chapters = [
  { roman:'Cap. I',   date:'29 de Marzo 2025',      title:'El comienzo',            text:'El día en que todo empezó entre nosotros.', image:'foto5.jpeg' },
  { roman:'Cap. II',  date:'2 Abril 2025',     title:'Nuestra primera cita', text:'Ese día entendi que serias el amor de mi vida.(Te robaste mi chompa jajaja)', image:'foto6.jpeg' },
  { roman:'Cap. III', date:'3 de Mayo 2025',    title:'Cuando te pedi ser mi novia',             text:'Ya no imaginaba mis días sin ti a mi lado.', image:'foto7.jpeg' },
  { roman:'Cap. IV',  date:'1 Enero 2026', title:'Nuestro primer Año Nuevo juntos',text:'Cuando por primera vez me gusto el chancho.', image:'foto8.jpeg' },
  { roman:'Cap. V',   date:'14 de Febrero 2026',   title:'Nuestro primer San Valentín',           text:'Un día más para recordarte cuánto te amo mi amorcito 💗.', image:'foto10.jpeg' },
  { roman:'Cap. VI',  date:'3 de Mayo 2026',      title:'Un año juntos',          text:'Doce meses que pasaron volando a tu lado.', image:'foto9.jpeg' },
  { roman:'Cap. VII', date:'3 Agosto 2026',    title:'Hoy: 1 año y 3 meses juntitos',   text:'Y seguimos escribiendo esta historia juntitos.', image:'foto1.jpeg' },
];

/* ---------- RENDER CAPÍTULOS ---------- */
const chaptersContainer = document.getElementById('chaptersContainer');
chapters.forEach((ch, i) => {
  const sec = document.createElement('section');
  sec.className = 'chapter-scene scene';
  sec.id = 'chapter-' + i;
  const bgClass = ch.image ? '' : 'empty';
  sec.innerHTML = `
    <div class="chapter-bg ${bgClass}" style="${ch.image ? `background-image:url('${ch.image}')` : ''}"></div>
    <div class="chapter-content">
      <span class="chapter-roman">${ch.roman}</span>
      <div class="chapter-date">${ch.date}</div>
      <h3 class="chapter-title">${ch.title}</h3>
      <p class="chapter-text">${ch.text}</p>
    </div>
  `;
  chaptersContainer.appendChild(sec);
});

/* ---------- CONTADOR EN VIVO ---------- */
function updateCounter(){
  const now = new Date();
  let diff = Math.max(0, now - START_DATE) / 1000;
  const dias = Math.floor(diff / 86400);
  const horas = Math.floor((diff % 86400) / 3600);
  const min = Math.floor((diff % 3600) / 60);
  const seg = Math.floor(diff % 60);
  document.getElementById('c-dias').textContent = dias.toLocaleString('es-ES');
  document.getElementById('c-horas').textContent = horas;
  document.getElementById('c-min').textContent = min;
  document.getElementById('c-seg').textContent = seg;
  document.getElementById('f-abrazos').textContent = Math.floor(dias*1.5).toLocaleString('es-ES');
  document.getElementById('f-mensajes').textContent = Math.floor(dias*12).toLocaleString('es-ES');
  document.getElementById('f-sonrisas').textContent = Math.floor(dias*3).toLocaleString('es-ES');
}
updateCounter();
setInterval(updateCounter, 1000);

/* ---------- TYPEWRITER DEL TÍTULO PRINCIPAL ---------- */
const twEl = document.querySelector('[data-typewriter]');
if(twEl){
  const full = twEl.getAttribute('data-typewriter');
  let i = 0;
  twEl.innerHTML = '<span class="cursor-char">|</span>';
  function type(){
    if(i <= full.length){
      twEl.innerHTML = full.slice(0,i) + '<span class="cursor-char">|</span>';
      i++;
      setTimeout(type, 65);
    }
  }
  setTimeout(type, 600);
}

/* ---------- NAV DE CAPÍTULOS ACTIVO ---------- */
const navLinks = document.querySelectorAll('#chapNav a');
const navTargets = Array.from(navLinks).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const idx = navTargets.indexOf(entry.target);
      navLinks.forEach(l => l.classList.remove('active'));
      if(navLinks[idx]) navLinks[idx].classList.add('active');
    }
  });
}, { threshold:0.5 });
navTargets.forEach(t => navObs.observe(t));

/* ---------- GRANO DE PELÍCULA (canvas noise) ---------- */
const grainCanvas = document.getElementById('grain');
const gctx = grainCanvas.getContext('2d');
function resizeGrain(){ grainCanvas.width = window.innerWidth; grainCanvas.height = window.innerHeight; }
resizeGrain();
window.addEventListener('resize', resizeGrain);
function drawGrain(){
  const w = grainCanvas.width, h = grainCanvas.height;
  const imgData = gctx.createImageData(w, h);
  for(let i=0; i<imgData.data.length; i+=4){
    const v = Math.random()*255;
    imgData.data[i]=v; imgData.data[i+1]=v; imgData.data[i+2]=v; imgData.data[i+3]=18;
  }
  gctx.putImageData(imgData, 0, 0);
  requestAnimationFrame(drawGrain);
}
// Grano liviano: se redibuja cada pocos frames para no gastar batería
let grainFrame = 0;
function grainLoop(){
  grainFrame++;
  if(grainFrame % 4 === 0) drawGrain();
  requestAnimationFrame(grainLoop);
}
requestAnimationFrame(grainLoop);

/* ---------- CURSOR PERSONALIZADO ---------- */


/* ---------- INTRO / TOCADISCOS INICIAL ---------- */
const vinylIntro = document.getElementById('vinylIntro');
const intro = document.getElementById('intro');
const music = document.getElementById('bgMusic');
const vinylPlayer = document.getElementById('vinylPlayer');
const vinylDisc = document.getElementById('vinylDisc');

vinylIntro.addEventListener('click', () => {
  vinylIntro.classList.add('playing');
  setTimeout(() => {
    intro.classList.add('hidden');
    vinylPlayer.classList.remove('hide');
    music.play().then(() => {
      vinylDisc.classList.add('spinning');
      vinylPlayer.classList.remove('paused');
    }).catch(() => {
      vinylPlayer.classList.add('paused');
    });
  }, 900);
});

/* ---------- TOCADISCOS FLOTANTE (click para pausar/reanudar) ---------- */
vinylDisc.addEventListener('click', () => {
  if(music.paused){
    music.play();
    vinylDisc.classList.add('spinning');
    vinylPlayer.classList.remove('paused');
  } else {
    music.pause();
    vinylDisc.classList.remove('spinning');
    vinylPlayer.classList.add('paused');
  }
});
document.getElementById('vol').addEventListener('input', (e) => { music.volume = e.target.value; });
music.volume = 0.6;

/* ---------- FILMSTRIP + LIGHTBOX ---------- */
const frames = Array.from(document.querySelectorAll('#filmstrip .frame'));
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let currentIndex = 0;

function openLightbox(index){
  const img = frames[index].querySelector('img');
  if(!img || img.style.display === 'none') return;
  currentIndex = index;
  lbImg.src = img.src;
  lightbox.classList.add('open');
}
frames.forEach((f,i) => f.addEventListener('click', () => openLightbox(i)));
document.getElementById('lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => { if(e.target === lightbox) lightbox.classList.remove('open'); });
document.getElementById('lbNext').addEventListener('click', () => openLightbox((currentIndex+1) % frames.length));
document.getElementById('lbPrev').addEventListener('click', () => openLightbox((currentIndex-1+frames.length) % frames.length));
document.addEventListener('keydown', (e) => {
  if(!lightbox.classList.contains('open')) return;
  if(e.key === 'Escape') lightbox.classList.remove('open');
  if(e.key === 'ArrowRight') document.getElementById('lbNext').click();
  if(e.key === 'ArrowLeft') document.getElementById('lbPrev').click();
});

/* Arrastrar el filmstrip con el mouse (drag-to-scroll) */
const filmstrip = document.getElementById('filmstrip');
let isDown = false, startX, scrollLeft;
filmstrip.addEventListener('mousedown', (e) => {
  isDown = true; filmstrip.style.cursor = 'grabbing';
  startX = e.pageX - filmstrip.offsetLeft; scrollLeft = filmstrip.scrollLeft;
});
['mouseleave','mouseup'].forEach(ev => filmstrip.addEventListener(ev, () => { isDown=false; filmstrip.style.cursor='grab'; }));
filmstrip.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - filmstrip.offsetLeft;
  filmstrip.scrollLeft = scrollLeft - (x - startX) * 1.4;
});

/* ---------- BOTÓN DE CORAZONES (BURST) ---------- */
document.getElementById('burstBtn').addEventListener('click', (e) => {
  const rect = e.target.getBoundingClientRect();
  for(let i=0;i<22;i++){
    const h = document.createElement('div');
    h.className = 'burst-heart';
    h.textContent = '♥';
    h.style.left = (rect.left + rect.width/2) + 'px';
    h.style.top = rect.top + 'px';
    document.body.appendChild(h);
    const angle = Math.random()*Math.PI*2;
    const dist = 80 + Math.random()*160;
    const dx = Math.cos(angle)*dist;
    const dy = Math.sin(angle)*dist - 100;
    h.animate([
      { transform:'translate(0,0) scale(0.6)', opacity:1 },
      { transform:`translate(${dx}px, ${dy}px) scale(${0.8+Math.random()*0.8})`, opacity:0 }
    ], { duration: 1200 + Math.random()*600, easing:'cubic-bezier(.2,.8,.2,1)' });
    setTimeout(() => h.remove(), 2000);
  }
});
