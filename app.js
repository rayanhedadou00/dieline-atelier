// ============================================================================
// DIELINE ATELIER — INTERACTIVE BEFORE/AFTER SLIDER, CAD VIEWER & MOQ ESTIMATOR
// ============================================================================

const CASE_STUDIES = {
  coffee: {
    before: '/assets/case-studies/coffee_before.jpg',
    after: '/assets/case-studies/coffee_after.jpg',
    caption: 'Drag slider: KŌBŌ Roasters — FEFCO 0427 Mailer + Botanical Tissue + QR Brew Card'
  },
  matcha: {
    before: '/assets/case-studies/matcha_before.jpg',
    after: '/assets/case-studies/matcha_after.jpg',
    caption: 'Drag slider: AOI Ceremonial Matcha — Moss Interior Flood + Washi Tissue + Ritual QR Card'
  }
};

// 1. Before / After Drag & Touch Comparison Slider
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

// 2. Switch Case Study (Specialty Coffee <-> Ceremonial Matcha)
function switchCaseStudy(key) {
  const data = CASE_STUDIES[key];
  if (!data) return;

  document.getElementById('imgBefore').src = data.before;
  document.getElementById('imgAfter').src = data.after;
  document.getElementById('caseCaptionText').textContent = data.caption;

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.case === key);
  });

  // Reset slider cleanly to 48% split
  document.getElementById('baBeforeWrap').style.clipPath = 'inset(0 52% 0 0)';
  document.getElementById('baHandle').style.left = '48%';
}

// 3. Switch CAD Pre-Press Blueprint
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

// 4. Low-MOQ Print Unit Economics Estimator
const MOQ_TIERS = {
  30:  { box: '$2.18', extras: '$0.52', breakeven: '~13 Repeat Orders' },
  100: { box: '$1.64', extras: '$0.38', breakeven: '~12 Repeat Orders' },
  250: { box: '$1.29', extras: '$0.27', breakeven: '~11 Repeat Orders' },
  500: { box: '$0.98', extras: '$0.21', breakeven: '~10 Repeat Orders' }
};

function updateCalc(qty, btnEl) {
  const tier = MOQ_TIERS[qty];
  if (!tier) return;
  document.getElementById('valBoxUnit').textContent = tier.box;
  document.getElementById('valExtrasUnit').textContent = tier.extras;
  document.getElementById('valBreakeven').textContent = tier.breakeven;

  document.querySelectorAll('.qty-btn').forEach((b) => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

// 5. Instant Concept Request Handler (Zero-Friction Direct Studio Dispatch)
function submitConceptRequest(e) {
  e.preventDefault();
  const brand = document.getElementById('fBrand').value.trim();
  const url = document.getElementById('fUrl').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  const focus = document.getElementById('fFocus').value;
  const notes = document.getElementById('fNotes').value.trim();

  const subject = encodeURIComponent(`Free 3D Unboxing Concept Request — ${brand}`);
  const body = encodeURIComponent(
    `Brand Name: ${brand}\n` +
    `Website / IG: ${url}\n` +
    `Founder Email: ${email}\n` +
    `Product Format: ${focus}\n` +
    `Timeline / Notes: ${notes || 'Standard Low-MOQ Mailer Kit ($490)'}\n`
  );

  const feedback = document.getElementById('formFeedback');
  feedback.style.display = 'block';
  feedback.textContent = `✓ Opening pre-filled studio dispatch for ${brand} — or email rayane.audit.studio@gmail.com directly.`;

  window.location.href = `mailto:rayane.audit.studio@gmail.com?subject=${subject}&body=${body}`;
}
