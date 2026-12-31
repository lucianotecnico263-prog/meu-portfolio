(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        menuButton.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        menuButton.focus();
      }
    });
  }

  const filterButtons = [...document.querySelectorAll('.filter-button')];
  const workCards = [...document.querySelectorAll('.work-card')];
  const filterStatus = document.querySelector('#filter-status');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || 'all';
      let visibleCount = 0;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      workCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const visible = filter === 'all' || categories.includes(filter);
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (filterStatus) {
        filterStatus.textContent = filter === 'all'
          ? 'Exibindo todos os trabalhos.'
          : `Exibindo ${visibleCount} ${visibleCount === 1 ? 'trabalho' : 'trabalhos'} nesta categoria.`;
      }
    });
  });

  const showVideoFallback = (video) => {
    const media = video.closest('.work-media');
    if (!media || media.querySelector('.video-error')) return;
    const message = document.createElement('p');
    message.className = 'video-error';
    message.setAttribute('role', 'status');
    const codecHint = video.dataset.codec === 'hevc'
      ? ' Este arquivo usa HEVC, cujo suporte varia conforme o navegador e o dispositivo.'
      : '';
    message.textContent = `Não foi possível reproduzir este vídeo aqui.${codecHint} Tente “Abrir vídeo original” abaixo ou use um navegador compatível.`;
    media.append(message);
  };

  document.querySelectorAll('.play-overlay').forEach((button) => {
    button.addEventListener('click', async () => {
      const media = button.closest('.work-media');
      const video = media?.querySelector('video');
      if (!video) return;
      const source = video.dataset.src;
      if (source && !video.src) video.src = source;
      video.controls = true;
      button.hidden = true;
      media.querySelector('.media-format')?.classList.add('is-hidden');
      video.load();
      try {
        await video.play();
      } catch {
        showVideoFallback(video);
      }
    });
  });

  document.querySelectorAll('.work-video').forEach((video) => {
    video.addEventListener('error', () => showVideoFallback(video));
    if (video.dataset.codec === 'hevc') {
      video.addEventListener('playing', () => {
        window.setTimeout(() => {
          if (!video.paused && video.videoWidth === 0) {
            video.pause();
            showVideoFallback(video);
          }
        }, 1500);
      });
    }
  });

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
