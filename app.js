(() => {
  const audio = document.getElementById('music');
  const button = document.getElementById('musicButton');
  const source = document.body.dataset.audio;
  if (audio && source) {
    audio.src = source;
    audio.volume = 0.55;
    const play = () => audio.play().then(() => {
      if (button) button.innerHTML = '♫ <span>Pausar</span>';
    }).catch(() => {
      if (button) button.innerHTML = '♫ <span>Reproducir</span>';
    });
    // Los navegadores pueden bloquear el autoplay; se vuelve a intentar al primer toque.
    play();
    document.addEventListener('pointerdown', function startOnce() {
      if (audio.paused) play();
      document.removeEventListener('pointerdown', startOnce);
    }, {once:true});
    if (button) button.addEventListener('click', () => {
      if (audio.paused) play();
      else {
        audio.pause();
        button.innerHTML = '♫ <span>Reproducir</span>';
      }
    });
  }
  const stars = document.getElementById('stars');
  if (stars) for (let i=0;i<75;i++) {
    const s=document.createElement('i'); s.className='star';
    s.style.left=Math.random()*100+'%'; s.style.top=Math.random()*100+'%';
    s.style.animationDelay=(Math.random()*4)+'s'; stars.appendChild(s);
  }
  const petals = document.getElementById('petals');
  if (petals) for (let i=0;i<17;i++) {
    const p=document.createElement('i'); p.className='petal'; p.textContent='✦';
    p.style.left=Math.random()*100+'%'; p.style.animationDuration=(9+Math.random()*12)+'s';
    p.style.animationDelay=(-Math.random()*18)+'s'; p.style.fontSize=(8+Math.random()*10)+'px';
    petals.appendChild(p);
  }
})();