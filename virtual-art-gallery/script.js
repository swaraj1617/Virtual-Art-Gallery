const artworks = [
  {src:'assets/art1.svg', title:'Sun & Sea', desc:'A warm abstract exploring light.'},
  {src:'assets/art2.svg', title:'Abstract Wave', desc:'Curves and motion.'},
  {src:'assets/art3.svg', title:'Modern Still Life', desc:'Shapes and balance.'}
];

const gallery = document.querySelector('.gallery');
artworks.forEach((a,i)=>{
  const c = document.createElement('article');
  c.className = 'card';
  c.innerHTML = `<img class="thumb" src="${a.src}" alt="${a.title}"><div class="info"><strong>${a.title}</strong><div style="color:#9aa4b2">${a.desc}</div></div>`;
  c.addEventListener('click', ()=>openViewer(i));
  gallery.appendChild(c);
});

const viewer = document.getElementById('viewer');
const viewImg = document.getElementById('view-img');
const caption = document.getElementById('caption');
const closeBtn = document.getElementById('close');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
let idx = 0;

function openViewer(i){
  idx = i;
  viewImg.src = artworks[i].src;
  caption.textContent = artworks[i].title + ' — ' + artworks[i].desc;
  viewer.classList.remove('hidden');
  viewer.setAttribute('aria-hidden','false');
}

closeBtn.onclick = ()=>{ viewer.classList.add('hidden'); viewer.setAttribute('aria-hidden','true'); }
prev.onclick = ()=>{ idx = (idx-1+artworks.length)%artworks.length; openViewer(idx); }
next.onclick = ()=>{ idx = (idx+1)%artworks.length; openViewer(idx); }
document.addEventListener('keydown', e=>{
  if(viewer.classList.contains('hidden')) return;
  if(e.key === 'ArrowLeft') prev.click();
  if(e.key === 'ArrowRight') next.click();
  if(e.key === 'Escape') closeBtn.click();
});
