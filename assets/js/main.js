/**
 * Interactive UI controls for the 24th National Awareness Campaign page.
 * Handles mobile navigation drawer, inline search bar, Arabic TTS audio reader,
 * accessibility controls, and smooth scroll-to-top.
 */
(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer */
  const mobToggle = document.getElementById('mob-toggle');
  const mobDrawer = document.getElementById('mob-drawer');
  const mainHeader = document.querySelector('.main-header');

  if (mobToggle && mobDrawer) {
    mobToggle.addEventListener('click', function () {
      if (mainHeader) {
        const rect = mainHeader.getBoundingClientRect();
        mobDrawer.style.top = Math.max(0, Math.round(rect.bottom)) + 'px';
      }
      const isOpen = mobDrawer.classList.toggle('open');
      mobToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobDrawer.classList.remove('open');
        mobToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Header Search Bar */
  const searchBtn = document.getElementById('search-toggle-btn');
  const searchBar = document.getElementById('search-bar');
  const searchForm = document.getElementById('search-form');

  if (searchBtn && searchBar) {
    searchBtn.addEventListener('click', function () {
      const open = searchBar.classList.toggle('open');
      if (open) {
        const input = searchBar.querySelector('input');
        if (input) input.focus();
      }
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = searchForm.querySelector('input[name="q"]');
      const query = input ? input.value.trim() : '';
      if (query && typeof window.find === 'function') {
        window.find(query);
      }
    });
  }

  /* 3. Arabic Audio Reader (ReadSpeaker-style Web Speech API) */
  const rsBtn = document.getElementById('rs-btn');
  const rsText = document.getElementById('rs-text');
  const rsIcon = document.getElementById('rs-icon');

  if (rsBtn && rsText && rsIcon) {
    rsBtn.addEventListener('click', function () {
      if (!('speechSynthesis' in window)) {
        alert('خاصية القراءة الصوتية غير مدعومة في هذا المتصفح.');
        return;
      }

      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        rsText.textContent = 'استمع';
        rsIcon.textContent = '▶';
        return;
      }

      const speechText =
        'الحملة الوطنية التحسيسية الرابعة والعشرون لوقف العنف ضد النساء والفتيات، ' +
        'التي تنظمها وزارة الأسرة والتنمية الاجتماعية والمساواة، تحت شعار: ' +
        'من أجل فضاء رقمي آمن للنساء والفتيات، ماشي بوحدك، كلنا معاك. ' +
        'لا تترددي في طلب المساعدة: الشرطة تسعة عشر، الدرك الملكي مائة وسبعة وسبعون.';

      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = 'ar-MA';
      utterance.rate = 0.95;
      utterance.onend = function () {
        rsText.textContent = 'استمع';
        rsIcon.textContent = '▶';
      };

      rsText.textContent = 'إيقاف';
      rsIcon.textContent = '■';
      window.speechSynthesis.speak(utterance);
    });
  }

  /* 4. Accessibility Helper Panel */
  const a11yBtn = document.getElementById('a11y-btn');
  const a11yPanel = document.getElementById('a11y-panel');

  if (a11yBtn && a11yPanel) {
    a11yBtn.addEventListener('click', function () {
      a11yPanel.classList.toggle('open');
    });

    a11yPanel.addEventListener('click', function (e) {
      const action = e.target.getAttribute('data-a11y');
      if (action === 'increase') document.documentElement.style.fontSize = '112%';
      if (action === 'normal') document.documentElement.style.fontSize = '100%';
      if (action === 'contrast') document.body.classList.toggle('high-contrast');
      if (action === 'reset') {
        document.body.classList.remove('high-contrast');
        document.documentElement.style.fontSize = '100%';
      }
    });
  }

  /* 5. Scroll To Top */
  const topBtn = document.getElementById('scroll-top-btn');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
