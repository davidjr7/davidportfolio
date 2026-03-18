const stackContainer = document.getElementById('stackContainer');
const sensitivity = 100;
let topCard = null;
let startX, startY;

function attachEvents(card) {
  card.addEventListener('mousedown', startDrag);
  card.addEventListener('touchstart', startDrag);
}

Array.from(stackContainer.children).forEach(attachEvents);

function startDrag(e) {
  topCard = e.currentTarget;
  topCard.style.transition = 'none';
  startX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
  startY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

  document.addEventListener('mousemove', onDrag);
  document.addEventListener('mouseup', endDrag);
  document.addEventListener('touchmove', onDrag);
  document.addEventListener('touchend', endDrag);
}

function onDrag(e) {
  if (!topCard) return;
  const currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
  const currentY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
  const offsetX = currentX - startX;
  const offsetY = currentY - startY;

  topCard.style.transform = `translate(${offsetX}px, ${offsetY}px) rotateX(${offsetY/5}deg) rotateY(${-offsetX/5}deg)`;
}

function endDrag(e) {
  if (!topCard) return;
  const endX = e.type.includes('touch') ? e.changedTouches[0].clientX : e.clientX;
  const endY = e.type.includes('touch') ? e.changedTouches[0].clientY : e.clientY;
  const offsetX = endX - startX;
  const offsetY = endY - startY;

  if (Math.abs(offsetX) > sensitivity || Math.abs(offsetY) > sensitivity) {
    stackContainer.insertBefore(topCard, stackContainer.firstChild);
  }

  topCard.style.transition = 'transform 0.3s ease';
  resetStackTransforms();

  document.removeEventListener('mousemove', onDrag);
  document.removeEventListener('mouseup', endDrag);
  document.removeEventListener('touchmove', onDrag);
  document.removeEventListener('touchend', endDrag);
  topCard = null;
}

function resetStackTransforms() {
  const rotationStep = 4;
  const scaleStep = 0.06;
  Array.from(stackContainer.children).forEach((card, index) => {
    card.style.transform = `rotateZ(${index * rotationStep}deg) scale(${1 - index * scaleStep})`;
  });
}

// Optional autoplay
setInterval(() => {
  stackContainer.appendChild(stackContainer.firstElementChild);
  resetStackTransforms();
}, 5000);
  function flipImage(btn) {
    const front = btn.querySelector('.icon-btn__front');
    const back = btn.querySelector('.icon-btn__back');
    // Toggle visibility of front/back
    if(front.style.display !== 'none') {
      front.style.display = 'none';
      back.style.display = 'block';
    } else {
      front.style.display = 'block';
      back.style.display = 'none';
    }
  }