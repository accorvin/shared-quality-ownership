/* ===== Smooth Scroll for Nav & Cards ===== */
document.addEventListener('DOMContentLoaded', () => {
  // Scroll-based fade-in animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Back to top
  const backBtn = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    backBtn.classList.toggle('visible', window.scrollY > 500);
  });
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });

  // Accordion
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('open');

      // Close all others in same group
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

  // Checklist
  document.querySelectorAll('.checklist-item').forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('checked');
      const cb = item.querySelector('input[type="checkbox"]');
      if (cb) cb.checked = !cb.checked;
    });
  });

  // Download checklist as markdown
  document.getElementById('download-checklist')?.addEventListener('click', () => {
    const groups = document.querySelectorAll('.checklist-group');
    let md = '# Team Readiness Checklist\n';
    md += '## Shared Quality Ownership Transition\n\n';
    md += '_Downloaded from the Shared Quality Ownership Enablement Guide_\n\n';
    md += '---\n\n';

    groups.forEach(group => {
      const title = group.querySelector('h3').textContent;
      md += `### ${title}\n\n`;
      group.querySelectorAll('.check-label').forEach(label => {
        md += `- [ ] ${label.textContent.trim()}\n`;
      });
      md += '\n';
    });

    md += '---\n\n';
    md += '_Use this checklist to track your team\'s progress through the transition. Review regularly with your team lead or manager._\n';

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
  });
});
