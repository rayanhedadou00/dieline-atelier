const CASE_STUDIES = {
  coffee: {
    before: '/assets/case-studies/coffee_before.jpg',
    after: '/assets/case-studies/coffee_after.jpg',
    caption: 'Kobo Coffee: inside-lid print, custom bean tissue wrap, round sticker, and QR brew card.'
  },
  matcha: {
    before: '/assets/case-studies/matcha_before.jpg',
    after: '/assets/case-studies/matcha_after.jpg',
    caption: 'Aoi Matcha: deep green inside lid, botanical tissue paper, round seal, and QR preparation card.'
  }
};

(function initBeforeAfterSlider() {
  const viewport = document.getElementById('baViewport');
  const beforeWrap = document.getElementById('baBeforeWrap');
  const handle = document.getElementById('baHandle');
  if (!viewport || !beforeWrap || !handle) return;

  let isDragging = false;

  function setPosition(clientX) {
    const rect = viewport.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(4, Math.min(96, pct));
    beforeWrap.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left = `${pct}%`;
  }

  viewport.addEventListener('mousedown', (e) => {
    isDragging = true;
    setPosition(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  viewport.addEventListener('touchstart', (e) => {
    isDragging = true;
    if (e.touches[0]) setPosition(e.touches[0].clientX);
  }, { passive: true });

  viewport.addEventListener('touchmove', (e) => {
    if (!isDragging || !e.touches[0]) return;
    setPosition(e.touches[0].clientX);
  }, { passive: true });

  viewport.addEventListener('touchend', () => {
    isDragging = false;
  });
})();

function switchCaseStudy(key) {
  const data = CASE_STUDIES[key];
  if (!data) return;
  document.getElementById('imgBefore').src = data.before;
  document.getElementById('imgAfter').src = data.after;
  document.getElementById('caseCaptionText').textContent = data.caption;

  document.querySelectorAll('[data-case]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.case === key);
  });

  document.getElementById('baBeforeWrap').style.clipPath = 'inset(0 52% 0 0)';
  document.getElementById('baHandle').style.left = '48%';
}

function switchCad(mode) {
  const img = document.getElementById('cadDisplayImg');
  const b1 = document.getElementById('btnCad1');
  const b2 = document.getElementById('btnCad2');
  if (mode === 'mailer') {
    img.src = '/assets/dielines/mailer-box-m20-dieline.svg';
    b1.classList.add('active');
    b2.classList.remove('active');
  } else {
    img.src = '/assets/dielines/companion-kit-dielines.svg';
    b2.classList.add('active');
    b1.classList.remove('active');
  }
}

const MOQ_TIERS = {
  30:  { box: '$2.18 / box', extras: '$0.52 / set' },
  100: { box: '$1.64 / box', extras: '$0.38 / set' },
  250: { box: '$1.29 / box', extras: '$0.27 / set' },
  500: { box: '$0.98 / box', extras: '$0.21 / set' }
};

function updateCalc(qty, btnEl) {
  const tier = MOQ_TIERS[qty];
  if (!tier) return;
  document.getElementById('valBoxUnit').textContent = tier.box;
  document.getElementById('valExtrasUnit').textContent = tier.extras;
  document.querySelectorAll('.qty-btn').forEach((b) => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

function submitConceptRequest(e) {
  e.preventDefault();
  const brand = document.getElementById('fBrand').value.trim();
  const url = document.getElementById('fUrl').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  const notes = document.getElementById('fNotes').value.trim();

  const subject = encodeURIComponent(`Box preview request: ${brand}`);
  const body = encodeURIComponent(
    `Brand: ${brand}\n` +
    `Website or Instagram: ${url}\n` +
    `Email: ${email}\n` +
    `Notes: ${notes || 'None'}\n`
  );

  const feedback = document.getElementById('formFeedback');
  feedback.style.display = 'block';
  feedback.textContent = `Opening your email app. You can also write directly to rayane.audit.studio@gmail.com.`;

  window.location.href = `mailto:rayane.audit.studio@gmail.com?subject=${subject}&body=${body}`;
}
