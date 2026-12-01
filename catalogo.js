const track = document.getElementById('ig-track');
const indicator = document.getElementById('pdf-indicator');
const waBtn = document.getElementById('pdf-wa-btn');
const totalPages = 25;
let currentPage = 1;

function updateMeta(num) {
  if (num === currentPage) return;
  currentPage = num;
  indicator.textContent = `PÁGINA ${num} / ${totalPages}`;
  const msg = num === 1
    ? 'Hola Errante Barber Studio, me interesa agendar una cita.'
    : `Hola Errante Barber Studio, me interesa el Estilo #${num - 1} (Página ${num}) de su Catálogo 2026.`;
  waBtn.href = 'https://' + 'wa.me/5215576124538?text=' + encodeURIComponent(msg);
}

track.addEventListener('scroll', () => {
  const index = Math.round(track.scrollLeft / track.clientWidth) + 1;
  if (index >= 1 && index <= totalPages) updateMeta(index);
}, { passive: true });

document.getElementById('pdf-prev').onclick = () => track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
document.getElementById('pdf-next').onclick = () => track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });

const drawer = document.getElementById('nav-drawer');
const backdrop = document.getElementById('drawer-backdrop');
function toggleMenu(open) {
  drawer.classList.toggle('open', open);
  backdrop.classList.toggle('open', open);
}
document.getElementById('menu-open').onclick = () => toggleMenu(true);
document.getElementById('menu-close').onclick = () => toggleMenu(false);
backdrop.onclick = () => toggleMenu(false);
document.querySelectorAll('.drawer-link').forEach(a => a.onclick = () => toggleMenu(false));

const photoBoxes = document.querySelectorAll('.photo-break');
function checkPhotos() {
  const vh = window.innerHeight;
  photoBoxes.forEach(box => {
    const img = box.querySelector('img');
    const next = box.nextElementSibling;
    const boxRect = box.getBoundingClientRect();
    const nextRect = next ? next.getBoundingClientRect() : { top: vh };
    const visibleTop = Math.max(88, boxRect.top);
    const visibleBottom = Math.min(vh, nextRect.top);
    const exposed = visibleBottom - visibleTop;
    img.classList.toggle('show-photo', exposed > 110);
  });
}
window.addEventListener('scroll', checkPhotos, { passive: true });
checkPhotos();

