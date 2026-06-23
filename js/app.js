document.addEventListener('DOMContentLoaded', () => {
  const dashboard = document.getElementById('dashboard');
  const detail = document.getElementById('detail');
  const pages = document.querySelectorAll('.detail-page');
  const prevLink = document.getElementById('prev-link');
  const nextLink = document.getElementById('next-link');

  const pageOrder = [
    'the-shift', 'activities', 'patterns', 'antipatterns',
    'agentic', 'conversations', 'checklist'
  ];

  const pageNames = {
    'the-shift': 'The Shift',
    'activities': 'QE Activities',
    'patterns': 'Patterns',
    'agentic': 'Agentic SDLC',
    'conversations': 'Conversations',
    'checklist': 'Checklist',
    'antipatterns': 'Anti-patterns'
  };

  // --- Routing ---

  function showDashboard() {
    dashboard.style.display = '';
    detail.style.display = 'none';
    pages.forEach(p => p.style.display = 'none');
    document.body.classList.remove('detail-active');
    window.scrollTo({ top: 0 });
  }

  function showPage(pageId) {
    const page = document.querySelector(`.detail-page[data-page="${pageId}"]`);
    if (!page) { showDashboard(); return; }

    dashboard.style.display = 'none';
    detail.style.display = '';
    pages.forEach(p => p.style.display = 'none');
    page.style.display = 'block';
    document.body.classList.add('detail-active');

    // Update prev/next
    const idx = pageOrder.indexOf(pageId);
    if (idx > 0) {
      prevLink.href = '#' + pageOrder[idx - 1];
      prevLink.textContent = '← ' + pageNames[pageOrder[idx - 1]];
      prevLink.style.visibility = 'visible';
    } else {
      prevLink.style.visibility = 'hidden';
    }
    if (idx < pageOrder.length - 1) {
      nextLink.href = '#' + pageOrder[idx + 1];
      nextLink.textContent = pageNames[pageOrder[idx + 1]] + ' →';
      nextLink.style.visibility = 'visible';
    } else {
      nextLink.style.visibility = 'hidden';
    }

    window.scrollTo({ top: 0 });
  }

  function route() {
    const hash = window.location.hash.slice(1);
    if (hash && pageOrder.includes(hash)) {
      showPage(hash);
    } else {
      showDashboard();
    }
  }

  window.addEventListener('hashchange', route);
  route();

  // Back link
  document.querySelector('.back-link').addEventListener('click', (e) => {
    e.preventDefault();
    window.location.hash = '';
  });

  // Logo link back to dashboard
  document.querySelector('.nav-logo').addEventListener('click', (e) => {
    e.preventDefault();
    window.location.hash = '';
  });

  // --- Dashboard fade-in ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // --- Accordion ---
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('open');

      item.closest('.accordion-group')?.querySelectorAll('.accordion-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.accordion-body').style.maxHeight = '0';
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        body.style.maxHeight = '0';
      } else {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // --- Info tooltips ---
  const pageNames_display = {
    'the-shift': 'The Shift',
    'activities': 'QE Activities',
    'patterns': 'Redistribution Patterns',
    'agentic': 'Agentic SDLC',
    'conversations': 'Conversations to Have',
    'checklist': 'Checklist',
    'antipatterns': 'Anti-patterns'
  };

  document.querySelectorAll('.info-tip').forEach(tip => {
    const text = tip.dataset.tooltip;
    const link = tip.dataset.link;
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.innerHTML = text + (link
      ? `<br><a href="#${link}" class="tooltip-link">Go to ${pageNames_display[link] || link} →</a>`
      : '');
    tip.appendChild(tooltip);

    tip.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasActive = tip.classList.contains('active');
      document.querySelectorAll('.info-tip.active').forEach(t => t.classList.remove('active'));
      if (!wasActive) tip.classList.add('active');
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.info-tip.active').forEach(t => t.classList.remove('active'));
  });

  // --- Checklist with localStorage ---
  const STORAGE_KEY = 'sqo-checklist';

  function loadChecklist() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch { return {}; }
  }

  function saveChecklist(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function updateProgress() {
    const total = document.querySelectorAll('.checklist-item[data-key]').length;
    const checked = document.querySelectorAll('.checklist-item.checked').length;
    const fill = document.getElementById('progress-fill');
    const text = document.getElementById('progress-text');
    if (fill) fill.style.width = (total ? (checked / total) * 100 : 0) + '%';
    if (text) text.textContent = `${checked} of ${total} complete`;
  }

  // Restore state
  const saved = loadChecklist();
  document.querySelectorAll('.checklist-item[data-key]').forEach(item => {
    const key = item.dataset.key;
    if (saved[key]) {
      item.classList.add('checked');
      const cb = item.querySelector('input[type="checkbox"]');
      if (cb) cb.checked = true;
    }

    item.addEventListener('click', (e) => {
      if (e.target.closest('.info-tip')) return;
      item.classList.toggle('checked');
      const cb = item.querySelector('input[type="checkbox"]');
      if (cb) cb.checked = item.classList.contains('checked');

      const state = loadChecklist();
      if (item.classList.contains('checked')) {
        state[key] = true;
      } else {
        delete state[key];
      }
      saveChecklist(state);
      updateProgress();
    });
  });

  updateProgress();

  // Download checklist (reflects current state)
  document.getElementById('download-checklist')?.addEventListener('click', () => {
    const groups = document.querySelectorAll('.checklist-group');
    let md = '# Team Readiness Checklist\n';
    md += '## Shared Quality Ownership Transition\n\n';
    md += '_Downloaded from the Shared Quality Ownership Enablement Guide_\n\n';
    md += '---\n\n';

    groups.forEach(group => {
      const title = group.querySelector('h3').textContent;
      md += `### ${title}\n\n`;
      group.querySelectorAll('.checklist-item').forEach(item => {
        const label = item.querySelector('.check-label').textContent.trim();
        const checked = item.classList.contains('checked');
        md += `- [${checked ? 'x' : ' '}] ${label}\n`;
      });
      md += '\n';
    });

    md += '---\n\n';
    md += '_Use this checklist to track your team\'s progress through the transition._\n';

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'team-readiness-checklist.md';
    a.click();
    URL.revokeObjectURL(url);
  });

  // Reset checklist
  document.getElementById('reset-checklist')?.addEventListener('click', () => {
    document.querySelectorAll('.checklist-item').forEach(item => {
      item.classList.remove('checked');
      const cb = item.querySelector('input[type="checkbox"]');
      if (cb) cb.checked = false;
    });
    saveChecklist({});
    updateProgress();
  });
});
