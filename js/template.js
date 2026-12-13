(() => {
  const templates = window.TEMPLATES_DATA || [];

  function createPreview(template, className = '') {
    const frame = document.createElement('iframe');
    frame.className = `template-preview ${className}`.trim();
    frame.src = template.path;
    frame.title = `${template.title} live preview`;
    frame.loading = 'lazy';
    frame.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-forms allow-popups');
    return frame;
  }

  const carousel = document.getElementById('templateCarousel');
  if (carousel) {
    const featuredTemplates = templates.filter((template) => template.featuredOnHome);
    featuredTemplates.forEach((template) => {
      const card = document.createElement('article');
      card.className = 'template-card carousel-template-card';
      card.innerHTML = `
        <div class="template-preview-wrap"></div>
        <div class="template-card-info">
          <div class="demo-tier">${template.category}</div>
          <h3>${template.title}</h3>
          <p>${template.description}</p>
          <a class="demo-link" href="template.html?template=${encodeURIComponent(template.id)}">Preview Template →</a>
        </div>`;
      card.querySelector('.template-preview-wrap').append(createPreview(template));
      carousel.append(card);
    });

    const shell = carousel.closest('.template-carousel-shell');
    const previous = shell?.querySelector('.template-carousel-prev');
    const next = shell?.querySelector('.template-carousel-next');
    if (featuredTemplates.length <= 3) {
      if (previous) previous.hidden = true;
      if (next) next.hidden = true;
    }
    const step = () => {
      const card = carousel.querySelector('.carousel-template-card');
      if (!card) return 0;
      const gap = parseFloat(window.getComputedStyle(carousel).columnGap || '0');
      return card.getBoundingClientRect().width + gap;
    };
    previous?.addEventListener('click', () => carousel.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => carousel.scrollBy({ left: step(), behavior: 'smooth' }));
  }

  const gallery = document.getElementById('templateGallery');
  if (!gallery) return;

  const modal = document.getElementById('templateModal');
  const modalFrame = document.getElementById('templateModalFrame');
  const modalTitle = document.getElementById('templateModalTitle');
  const openLink = document.getElementById('templateOpenLink');
  const sidebar = document.getElementById('templateModalSidebar');
  const sidebarList = document.getElementById('templateModalList');

  const setSidebarOpen = (isOpen) => {
    sidebar.classList.toggle('collapsed', !isOpen);
    modal.classList.toggle('sidebar-open', isOpen);
  };

  templates.forEach((template) => {
    const card = document.createElement('article');
    card.className = 'template-card gallery-template-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Open ${template.title} full-screen preview`);
    card.innerHTML = `
      <div class="template-preview-wrap gallery-preview-wrap"></div>
      <div class="template-card-info">
        <div class="demo-tier">${template.category}</div>
        <h3>${template.title}</h3>
        <p>${template.description}</p>
      </div>`;
    card.querySelector('.template-preview-wrap').append(createPreview(template));
    const open = () => openTemplate(template);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
    gallery.append(card);

    const listButton = document.createElement('button');
    listButton.type = 'button';
    listButton.className = 'template-sidebar-item';
    listButton.dataset.templateId = template.id;
    listButton.innerHTML = `<strong>${template.title}</strong><span>${template.category}</span>`;
    listButton.addEventListener('click', () => {
      openTemplate(template);
      if (window.matchMedia('(max-width: 768px)').matches) {
        setSidebarOpen(false);
      }
    });
    sidebarList.append(listButton);
  });

  function openTemplate(template) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('template-modal-open');
    modalFrame.src = template.path;
    modalTitle.textContent = template.title;
    openLink.href = template.path;
    sidebarList.querySelectorAll('.template-sidebar-item').forEach((button) => {
      button.classList.toggle('active', button.dataset.templateId === template.id);
    });
    setSidebarOpen(!window.matchMedia('(max-width: 768px)').matches);
    const url = new URL(window.location.href);
    url.searchParams.set('template', template.id);
    history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }

  function closeTemplate() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('template-modal-open');
    modalFrame.removeAttribute('src');
    const url = new URL(window.location.href);
    url.searchParams.delete('template');
    history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }

  document.getElementById('templateAllTemplatesClose')?.addEventListener('click', closeTemplate);
  document.getElementById('templateModalBackdrop')?.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      setSidebarOpen(false);
    } else {
      closeTemplate();
    }
  });
  document.getElementById('templateSidebarToggle')?.addEventListener('click', () => {
    setSidebarOpen(sidebar.classList.contains('collapsed'));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('active')) closeTemplate();
  });

  const requestedTemplateId = new URLSearchParams(window.location.search).get('template');
  if (requestedTemplateId) {
    const requestedTemplate = templates.find((template) => template.id === requestedTemplateId);
    if (requestedTemplate) openTemplate(requestedTemplate);
  }

  if (window.matchMedia('(max-width: 900px)').matches) {
    let dragStartX = null;
    let dragStartY = null;
    let dragMode = null;
    let dragClaimed = false;
    const drawerWidth = () => sidebar.getBoundingClientRect().width || 280;

    const beginDrag = (event) => {
      if (!modal.classList.contains('active')) return;
      const onLeftEdge = event.target === document.getElementById('templateEdgeZone');
      const insideOpenSidebar = sidebar.contains(event.target);
      if (insideOpenSidebar) {
        if (sidebar.classList.contains('collapsed')) return;
        dragMode = 'close';
      } else if (onLeftEdge && sidebar.classList.contains('collapsed')) {
        dragMode = 'open';
      } else {
        return;
      }
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragClaimed = false;
    };

    const moveDrag = (event) => {
      if (dragStartX === null) return;
      const delta = event.clientX - dragStartX;
      const verticalDelta = event.clientY - dragStartY;
      if (!dragClaimed) {
        if (Math.abs(verticalDelta) > 8 && Math.abs(verticalDelta) >= Math.abs(delta)) {
          dragStartX = null;
          dragStartY = null;
          dragMode = null;
          return;
        }
        if (Math.abs(delta) < 8 || Math.abs(delta) <= Math.abs(verticalDelta)) return;
        dragClaimed = true;
        sidebar.style.transition = 'none';
        document.body.classList.add('template-dragging');
      }
      if (event.cancelable) event.preventDefault();
      if (dragMode === 'close') {
        sidebar.style.transform = `translateX(${Math.min(0, delta)}px)`;
      } else {
        sidebar.style.transform = `translateX(${Math.max(-drawerWidth(), -drawerWidth() + delta)}px)`;
      }
    };

    const endDrag = (event) => {
      if (dragStartX === null) return;
      if (!dragClaimed) {
        dragStartX = null;
        dragStartY = null;
        dragMode = null;
        return;
      }
      const width = drawerWidth();
      const delta = event.clientX - dragStartX;
      sidebar.style.transition = 'transform 0.25s ease';

      if (dragMode === 'close') {
        if (delta <= -width * 0.30) {
          setSidebarOpen(false);
          sidebar.style.transform = 'translateX(-100%)';
        } else {
          setSidebarOpen(true);
          sidebar.style.transform = 'translateX(0)';
        }
      } else {
        if (delta >= width * 0.30) {
          setSidebarOpen(true);
          sidebar.style.transform = 'translateX(0)';
        } else {
          setSidebarOpen(false);
          sidebar.style.transform = 'translateX(-100%)';
        }
      }
      requestAnimationFrame(() => {
        sidebar.style.transform = '';
        sidebar.style.transition = '';
      });
      document.body.classList.remove('template-dragging');
      dragStartX = null;
      dragStartY = null;
      dragMode = null;
      dragClaimed = false;
    };

    sidebar.addEventListener('pointerdown', beginDrag);
    document.getElementById('templateEdgeZone')?.addEventListener('pointerdown', beginDrag);
    document.addEventListener('pointermove', moveDrag);
    document.addEventListener('pointerup', endDrag);
    document.addEventListener('pointercancel', endDrag);
  }
})();
