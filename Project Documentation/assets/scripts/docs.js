/**
 * Huis van Cijfers — Standalone Documentation Interactive Script
 * Powers search, collapsible navigation groups, breadcrumb & scrollspy tracking,
 * syntax highlighting, copy-to-clipboard buttons, color swatch copying,
 * file category filtering, mobile sidebar drawer, and screenshot lightbox.
 * Zero external dependencies — works offline directly via file://.
 */

(function () {
  'use strict';

  const sidebar = document.getElementById('doc-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const menuToggle = document.getElementById('menu-toggle');
  const searchInput = document.getElementById('doc-search');
  const searchClear = document.getElementById('search-clear');
  const searchMeta = document.getElementById('search-meta');
  const breadcrumbSection = document.getElementById('breadcrumb-section');
  const toastEl = document.getElementById('toast');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
  }

  /* 1. Mobile Sidebar Drawer */
  function setSidebarOpen(open) {
    sidebar?.classList.toggle('open', open);
    backdrop?.classList.toggle('open', open);
    menuToggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle?.addEventListener('click', () => {
    setSidebarOpen(!sidebar?.classList.contains('open'));
  });
  backdrop?.addEventListener('click', () => setSidebarOpen(false));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) setSidebarOpen(false);
  });

  /* 2. Expandable Sidebar Categories */
  document.querySelectorAll('.nav-group-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.nav-group');
      const collapsed = group.classList.toggle('collapsed');
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });
  });

  /* 3. Smooth Link Close on Mobile + Breadcrumb Sync */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 960) setSidebarOpen(false);
    });
  });

  /* 4. Live Scrollspy & Breadcrumb Updater */
  const trackedTargets = navLinks
    .map((link) => {
      const id = (link.getAttribute('href') || '').replace(/^#/, '');
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link, label: link.textContent.trim() } : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let current = trackedTargets[0];
    for (const item of trackedTargets) {
      if (item.el.offsetTop <= scrollPos && !item.el.closest('.search-hidden')) {
        current = item;
      }
    }
    if (!current) return;
    navLinks.forEach((l) => l.classList.toggle('active', l === current.link));
    if (breadcrumbSection) breadcrumbSection.textContent = current.label;
    const parentGroup = current.link.closest('.nav-group');
    if (parentGroup && parentGroup.classList.contains('collapsed') && !searchInput?.value.trim()) {
      parentGroup.classList.remove('collapsed');
      parentGroup.querySelector('.nav-group-btn')?.setAttribute('aria-expanded', 'true');
    }
  }

  let spyRaf = 0;
  window.addEventListener(
    'scroll',
    () => {
      if (!spyRaf) {
        spyRaf = requestAnimationFrame(() => {
          spyRaf = 0;
          updateActiveNav();
        });
      }
    },
    { passive: true },
  );
  updateActiveNav();

  /* 5. Client-Side Search across Sidebar Links & Sections */
  const docSections = Array.from(document.querySelectorAll('.doc-section'));
  const navGroups = Array.from(document.querySelectorAll('.nav-group'));

  function runSearch() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    searchClear?.classList.toggle('visible', q.length > 0);

    if (!q) {
      docSections.forEach((s) => s.classList.remove('search-hidden'));
      navLinks.forEach((l) => l.classList.remove('hidden-by-search'));
      navGroups.forEach((g) => g.classList.remove('hidden-by-search'));
      if (searchMeta) searchMeta.textContent = '';
      updateActiveNav();
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    let visibleSections = 0;
    let visibleLinks = 0;

    docSections.forEach((sec) => {
      const hay = (sec.textContent || '').toLowerCase();
      const match = terms.every((t) => hay.includes(t));
      sec.classList.toggle('search-hidden', !match);
      if (match) visibleSections++;
    });

    navGroups.forEach((group) => {
      const links = Array.from(group.querySelectorAll('.nav-link'));
      let groupHits = 0;
      links.forEach((link) => {
        const id = (link.getAttribute('href') || '').replace(/^#/, '');
        const target = id ? document.getElementById(id) : null;
        const labelHit = terms.every((t) => (link.textContent || '').toLowerCase().includes(t));
        const contentHit =
          target && terms.every((t) => (target.textContent || '').toLowerCase().includes(t));
        const show = Boolean(labelHit || contentHit);
        link.classList.toggle('hidden-by-search', !show);
        if (show) {
          groupHits++;
          visibleLinks++;
        }
      });
      group.classList.toggle('hidden-by-search', groupHits === 0);
      if (groupHits > 0) group.classList.remove('collapsed');
    });

    if (searchMeta) {
      searchMeta.textContent =
        visibleSections > 0
          ? `${visibleSections} section${visibleSections === 1 ? '' : 's'} · ${visibleLinks} matching topic${visibleLinks === 1 ? '' : 's'}`
          : 'No matching documentation topics';
    }
  }

  searchInput?.addEventListener('input', runSearch);
  searchClear?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    runSearch();
  });

  // Keyboard shortcut: "/" focuses search
  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
      e.preventDefault();
      searchInput?.focus();
    }
    if (e.key === 'Escape') {
      if (lightbox?.classList.contains('open')) closeLightbox();
      if (sidebar?.classList.contains('open')) setSidebarOpen(false);
    }
  });

  /* 6. Lightweight Offline Syntax Highlighter */
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightCode(raw, lang) {
    const tokens = [];
    const stash = (cls, text) => {
      const idx = tokens.push(`<span class="${cls}">${escapeHtml(text)}</span>`) - 1;
      return `\u0000T${idx}\u0000`;
    };

    let code = raw;

    // Extract comments first
    if (lang === 'css') {
      code = code.replace(/\/\*[\s\S]*?\*\//g, (m) => stash('tok-com', m));
    } else if (lang === 'html' || lang === 'xml') {
      code = code.replace(/<!--[\s\S]*?-->/g, (m) => stash('tok-com', m));
    } else if (lang === 'bash' || lang === 'env') {
      code = code.replace(/(^|\s)(#[^\n]*)/gm, (_, p, c) => p + stash('tok-com', c));
    } else {
      code = code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, (m) => stash('tok-com', m));
    }

    // Extract strings
    code = code.replace(/(`(?:\\[\s\S]|[^`])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, (m) =>
      stash('tok-str', m),
    );

    code = escapeHtml(code);

    if (lang === 'html' || lang === 'xml') {
      code = code.replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g, '$1<span class="tok-tag">$2</span>');
    } else if (lang === 'css') {
      code = code.replace(/([a-z-]+)(?=\s*:)/g, '<span class="tok-attr">$1</span>');
      code = code.replace(/(@media|@import|@theme|@keyframes|@layer)\b/g, '<span class="tok-kw">$1</span>');
      code = code.replace(/\b(\d+(?:\.\d+)?)(px|rem|em|%|s|ms|svh|vh|vw|deg)?\b/g, '<span class="tok-num">$1$2</span>');
    } else if (lang === 'json') {
      code = code.replace(/\b(true|false|null)\b/g, '<span class="tok-kw">$1</span>');
      code = code.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    } else {
      const kw =
        /\b(import|export|from|const|let|var|function|return|async|await|if|else|switch|case|default|for|of|in|try|catch|new|typeof|interface|type|extends|as|true|false|null|undefined|void)\b/g;
      code = code.replace(kw, '<span class="tok-kw">$1</span>');
      code = code.replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)(?=\s*\()/g, '<span class="tok-fn">$1</span>');
      code = code.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    }

    // Restore stashed tokens
    return code.replace(/\u0000T(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
  }

  document.querySelectorAll('.code-block pre code').forEach((el) => {
    const lang = (el.getAttribute('data-lang') || 'ts').toLowerCase();
    const raw = el.textContent || '';
    el.dataset.raw = raw;
    el.innerHTML = highlightCode(raw, lang);
  });

  /* 7. Copy Code Buttons */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const codeEl = btn.closest('.code-block')?.querySelector('pre code');
      if (!codeEl) return;
      const raw = codeEl.dataset.raw ?? codeEl.textContent ?? '';
      const ok = await copyText(raw);
      if (ok) {
        btn.classList.add('copied');
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.textContent = original;
        }, 1600);
      }
    });
  });

  /* 8. Click-to-Copy Color Swatches */
  document.querySelectorAll('.swatch-card').forEach((card) => {
    card.addEventListener('click', async () => {
      const hex = card.getAttribute('data-hex');
      if (!hex) return;
      await copyText(hex);
      showToast(`Copied color ${hex}`);
    });
  });

  /* 9. File Directory Category Filter */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const fileCards = Array.from(document.querySelectorAll('.file-detail-card'));
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter') || 'all';
      filterPills.forEach((p) => p.classList.toggle('active', p === pill));
      fileCards.forEach((card) => {
        const cat = card.getAttribute('data-cat') || '';
        card.classList.toggle('filtered-out', filter !== 'all' && cat !== filter);
      });
    });
  });

  /* Expand / Collapse All Files Buttons */
  document.getElementById('expand-all-files')?.addEventListener('click', () => {
    fileCards.forEach((c) => {
      if (!c.classList.contains('filtered-out')) c.open = true;
    });
  });
  document.getElementById('collapse-all-files')?.addEventListener('click', () => {
    fileCards.forEach((c) => {
      c.open = false;
    });
  });

  /* 10. Screenshot & Asset Lightbox */
  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Preview';
    if (lightboxCap) lightboxCap.textContent = caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const img = trigger.querySelector('img');
      if (!img) return;
      const src = trigger.getAttribute('data-src') || img.getAttribute('src');
      const cap = trigger.getAttribute('data-caption') || img.getAttribute('alt') || '';
      if (src) openLightbox(src, cap);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* 11. Print Button */
  document.getElementById('print-docs')?.addEventListener('click', () => window.print());
})();
