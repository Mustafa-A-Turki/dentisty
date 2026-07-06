/* ===================== DATA ===================== */
const BRANCHES = {
  malqa:  { name: 'فرع الملقا',  area: 'حي الملقا، شمال الرياض',  icon: '🏥', tel: '0501111111', wa: '966501111111' },
  narjas: { name: 'فرع النرجس', area: 'حي النرجس، شمال الرياض', icon: '🏨', tel: '0502222222', wa: '966502222222' },
  olaya:  { name: 'فرع العليا',  area: 'حي العليا، وسط الرياض',  icon: '🏢', tel: '0503333333', wa: '966503333333' }
};

const DOCTORS = {
  malqa: [
    { id: 'dr1', name: 'د. أحمد السعيد',    specialty: 'تقويم الأسنان',    specialtyId: 'ortho',     emoji: '👨‍⚕️' },
    { id: 'dr2', name: 'د. سارة المطيري',   specialty: 'تجميل الأسنان',   specialtyId: 'cosmet',    emoji: '👩‍⚕️' },
    { id: 'dr3', name: 'د. خالد العمري',    specialty: 'زراعة الأسنان',    specialtyId: 'implant',   emoji: '👨‍⚕️' }
  ],
  narjas: [
    { id: 'dr4', name: 'د. فاطمة الحربي',   specialty: 'طب أسنان الأطفال', specialtyId: 'pedo',      emoji: '👩‍⚕️' },
    { id: 'dr5', name: 'د. محمد الشمري',    specialty: 'علاج الأعصاب',     specialtyId: 'endo',      emoji: '👨‍⚕️' },
    { id: 'dr6', name: 'د. نورة القحطاني',  specialty: 'تقويم الأسنان',    specialtyId: 'ortho',     emoji: '👩‍⚕️' }
  ],
  olaya: [
    { id: 'dr7', name: 'د. عبدالله الدوسري', specialty: 'زراعة الأسنان',   specialtyId: 'implant',   emoji: '👨‍⚕️' },
    { id: 'dr8', name: 'د. ريم الغامدي',    specialty: 'تبييض الأسنان',    specialtyId: 'whitening', emoji: '👩‍⚕️' },
    { id: 'dr9', name: 'د. سلطان الرشيدي', specialty: 'تجميل الأسنان',    specialtyId: 'cosmet',    emoji: '👨‍⚕️' }
  ]
};

const SPECIALTIES = [
  { id: 'ortho',   name: 'تقويم الأسنان',     icon: '🦷' },
  { id: 'implant', name: 'زراعة الأسنان',      icon: '🔩' },
  { id: 'whitening',name: 'تبييض الأسنان',    icon: '✨' },
  { id: 'endo',    name: 'علاج الأعصاب',       icon: '🩺' },
  { id: 'pedo',    name: 'طب أسنان الأطفال',   icon: '👶' },
  { id: 'cosmet',  name: 'تجميل الأسنان',      icon: '💎' }
];

const TIME_SLOTS = ['9:00 ص','10:00 ص','11:00 ص','1:00 م','2:00 م','3:00 م','4:00 م','5:00 م'];

/* ===================== STATE ===================== */
let state = { step: 1, branch: null, specialty: null, doctor: null, date: null, time: null, patient: {} };

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', () => {
  // Read branch - try all methods
  let branchParam = null;

  // Method 1: sessionStorage (same-origin navigation)
  try {
    branchParam = sessionStorage.getItem('selectedBranch');
    if (branchParam) sessionStorage.removeItem('selectedBranch');
  } catch(e) {}

  // Method 2: localStorage fallback
  if (!branchParam) {
    try {
      branchParam = localStorage.getItem('selectedBranch');
      if (branchParam) localStorage.removeItem('selectedBranch');
    } catch(e) {}
  }

  // Method 3: URL query string (works on real server)
  if (!branchParam) {
    try {
      branchParam = new URLSearchParams(window.location.search).get('branch');
    } catch(e) {}
  }

  // Method 4: URL hash
  if (!branchParam && window.location.hash) {
    const h = window.location.hash.replace('#','').replace('branch=','');
    if (BRANCHES[h]) branchParam = h;
  }

  if (branchParam && BRANCHES[branchParam]) {
    state.branch = branchParam;
    state.step = 2;
  }
  render();
});

/* ===================== RENDER ===================== */
function render() {
  updateStepsBar();
  const container = document.getElementById('bookingContainer');
  if (!container) return;
  container.innerHTML = '';

  switch (state.step) {
    case 1: renderStep1(container); break;
    case 2: renderStep2(container); break;
    case 3: renderStep3(container); break;
    case 4: renderStep4(container); break;
    case 5: renderStep5(container); break;
    case 6: renderStep6(container); break;
  }
}

function updateStepsBar() {
  document.querySelectorAll('.step-item').forEach(el => {
    const s = parseInt(el.dataset.step);
    el.classList.remove('active','done');
    if (s === state.step) el.classList.add('active');
    else if (s < state.step) el.classList.add('done');
  });
}

/* ===================== STEP 1: BRANCH ===================== */
function renderStep1(container) {
  container.innerHTML = `<h2 class="step-title">📍 اختر الفرع الأقرب إليك</h2>
  <div class="branch-select-grid">
    ${Object.entries(BRANCHES).map(([id, b]) => `
      <div class="branch-select-card" onclick="selectBranch('${id}')">
        <div class="b-icon">${b.icon}</div>
        <h3>${b.name}</h3>
        <p>${b.area}</p>
      </div>`).join('')}
  </div>`;
}

function selectBranch(id) {
  state.branch = id;
  state.specialty = null;
  state.doctor = null;
  state.step = 2;
  render();
}

/* ===================== STEP 2: SPECIALTY ===================== */
function renderStep2(container) {
  container.innerHTML = `<h2 class="step-title">🩺 اختر التخصص</h2>
  <div class="specialty-grid">
    ${SPECIALTIES.map(s => `
      <div class="specialty-card" onclick="selectSpecialty('${s.id}')">
        <div class="s-icon">${s.icon}</div>
        <span>${s.name}</span>
      </div>`).join('')}
  </div>
  <div class="step-nav">
    <button class="btn btn--back" onclick="goBack()">→ السابق</button>
  </div>`;
}

function selectSpecialty(id) {
  state.specialty = id;
  state.doctor = null;
  state.step = 3;
  render();
}

/* ===================== STEP 3: DOCTOR ===================== */
function renderStep3(container) {
  const allDoctors = DOCTORS[state.branch] || [];
  const filtered   = allDoctors.filter(d => d.specialtyId === state.specialty);

  // Auto-select if only one doctor matches
  if (filtered.length === 1) {
    state.doctor = filtered[0];
    state.step = 4;
    render();
    return;
  }

  // No doctors for this specialty in this branch
  if (filtered.length === 0) {
    container.innerHTML = `
      <h2 class="step-title">👨‍⚕️ اختر الطبيب</h2>
      <div class="no-doctors">
        <span>😔</span>
        <p>لا يوجد طبيب متخصص في هذا التخصص في ${BRANCHES[state.branch]?.name}</p>
        <button class="btn btn--outline" onclick="goBack()">← اختر تخصصاً آخر</button>
      </div>`;
    return;
  }

  container.innerHTML = `<h2 class="step-title">👨‍⚕️ اختر الطبيب</h2>
  <div class="doctor-grid">
    ${filtered.map(d => `
      <div class="doctor-card" onclick="selectDoctor('${d.id}')">
        <div class="doctor-avatar">${d.emoji}</div>
        <h4>${d.name}</h4>
        <span class="doc-spec">${d.specialty}</span>
      </div>`).join('')}
  </div>
  <div class="step-nav">
    <button class="btn btn--back" onclick="goBack()">→ السابق</button>
  </div>`;
}

function selectDoctor(id) {
  const allDoctors = DOCTORS[state.branch] || [];
  state.doctor = allDoctors.find(d => d.id === id);
  state.step = 4;
  render();
}

/* ===================== STEP 4: DATE & TIME ===================== */
let calYear, calMonth;

function renderStep4(container) {
  const now = new Date();
  if (!calYear) calYear = now.getFullYear();
  if (!calMonth && calMonth !== 0) calMonth = now.getMonth();

  const bookedKey = `booked_${state.branch}_${state.doctor?.id}`;
  const booked = JSON.parse(localStorage.getItem(bookedKey) || '{}');

  container.innerHTML = `<h2 class="step-title">📅 اختر التاريخ والوقت</h2>
  <div class="calendar-section">
    <div class="calendar-box">
      <h4>اختر اليوم</h4>
      <div class="calendar" id="calendar"></div>
    </div>
    <div class="timeslots-box">
      <h4>الأوقات المتاحة ${state.date ? '- ' + formatDate(state.date) : ''}</h4>
      <div class="timeslots" id="timeslots">
        ${!state.date ? '<p style="color:var(--text-muted);font-size:0.9rem">اختر يوماً أولاً</p>' : renderTimeSlots(booked)}
      </div>
    </div>
  </div>
  <div class="step-nav">
    <button class="btn btn--back" onclick="goBack()">→ السابق</button>
    <button class="btn btn--primary" onclick="goToStep5()" ${(!state.date || !state.time) ? 'disabled style="opacity:0.5"' : ''}>التالي ←</button>
  </div>`;

  renderCalendar(now);
}

function renderCalendar(now) {
  const cal = document.getElementById('calendar');
  if (!cal) return;
  const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const days = ['ح','ن','ث','ر','خ','ج','س'];
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);

  let html = `<div class="cal-header">
    <button onclick="prevMonth()">&#8250;</button>
    <span>${months[calMonth]} ${calYear}</span>
    <button onclick="nextMonth()">&#8249;</button>
  </div>
  <div class="cal-weekdays">${days.map(d => `<span>${d}</span>`).join('')}</div>
  <div class="cal-days">`;

  for (let i = 0; i < firstDay; i++) html += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(calYear, calMonth, d);
    const isPast = date < today;
    const isSel = state.date && state.date.toDateString() === date.toDateString();
    const isToday = date.toDateString() === today.toDateString();
    html += `<div class="cal-day${isPast ? ' disabled' : ''}${isSel ? ' selected' : ''}${isToday ? ' today' : ''}"
      ${!isPast ? `onclick="selectDate(new Date(${calYear},${calMonth},${d}))"` : ''}>
      ${d}</div>`;
  }
  html += `</div>`;
  cal.innerHTML = html;
}

function prevMonth() {
  calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; }
  const container = document.getElementById('bookingContainer');
  renderStep4(container);
}
function nextMonth() {
  calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; }
  const container = document.getElementById('bookingContainer');
  renderStep4(container);
}

function selectDate(date) {
  state.date = date;
  state.time = null;
  const container = document.getElementById('bookingContainer');
  renderStep4(container);
}

// Map slot label to 24h hour for comparison
const SLOT_HOURS = {
  '9:00 ص': 9, '10:00 ص': 10, '11:00 ص': 11,
  '1:00 م': 13, '2:00 م': 14, '3:00 م': 15, '4:00 م': 16, '5:00 م': 17
};

function renderTimeSlots(booked) {
  const dateKey   = state.date ? state.date.toDateString() : '';
  const bookedTimes = booked[dateKey] || [];

  const now       = new Date();
  const isToday   = state.date && state.date.toDateString() === now.toDateString();
  const nowHour   = now.getHours() + now.getMinutes() / 60;

  return TIME_SLOTS.map(t => {
    const isBooked  = bookedTimes.includes(t);
    const isPast    = isToday && SLOT_HOURS[t] !== undefined && SLOT_HOURS[t] <= nowHour;
    const isSel     = state.time === t;
    const disabled  = isBooked || isPast;

    let cls = 'timeslot';
    if (isSel)    cls += ' selected';
    if (isBooked) cls += ' booked';
    if (isPast)   cls += ' past';

    return `<div class="${cls}" ${!disabled ? `onclick="selectTime('${t}')"` : ''}>
      ${t}${isPast ? '<span class="slot-past-label">انتهى</span>' : ''}
    </div>`;
  }).join('');
}

function selectTime(t) {
  state.time = t;
  const container = document.getElementById('bookingContainer');
  renderStep4(container);
}

function formatDate(date) {
  if (!date) return '';
  return date.toLocaleDateString('ar-SA', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

function goToStep5() {
  if (!state.date || !state.time) return;
  state.step = 5;
  render();
}

/* ===================== STEP 5: PATIENT INFO ===================== */
function renderStep5(container) {
  container.innerHTML = `<h2 class="step-title">📋 بياناتك الشخصية</h2>
  <form class="patient-form" id="patientForm" onsubmit="submitBooking(event)">
    <div class="form-row">
      <div class="form-group" id="fg-name">
        <label>الاسم الكامل *</label>
        <input type="text" id="patName" placeholder="مثال: محمد عبدالله" value="${state.patient.name || ''}" />
        <span class="error">الرجاء إدخال الاسم</span>
      </div>
      <div class="form-group" id="fg-phone">
        <label>رقم الجوال *</label>
        <input type="tel" id="patPhone" placeholder="05xxxxxxxx" value="${state.patient.phone || ''}" />
        <span class="error">الرجاء إدخال رقم جوال صحيح</span>
      </div>
    </div>
    <div class="form-group">
      <label>ملاحظات إضافية (اختياري)</label>
      <textarea id="patNotes" rows="3" placeholder="أي معلومات تريد إخبار الطبيب بها...">${state.patient.notes || ''}</textarea>
    </div>
    <div class="booking-summary">
      <div class="summary-item"><span>الفرع</span><span>${BRANCHES[state.branch]?.name}</span></div>
      <div class="summary-item"><span>الطبيب</span><span>${state.doctor?.name}</span></div>
      <div class="summary-item"><span>التخصص</span><span>${state.doctor?.specialty}</span></div>
      <div class="summary-item"><span>التاريخ</span><span>${formatDate(state.date)}</span></div>
      <div class="summary-item"><span>الوقت</span><span>${state.time}</span></div>
    </div>
    <div class="step-nav">
      <button type="button" class="btn btn--back" onclick="goBack()">→ السابق</button>
      <button type="submit" class="btn btn--primary">تأكيد الحجز ←</button>
    </div>
  </form>`;
}

function submitBooking(e) {
  e.preventDefault();
  const name = document.getElementById('patName').value.trim();
  const phone = document.getElementById('patPhone').value.trim();
  let valid = true;

  const fgName = document.getElementById('fg-name');
  const fgPhone = document.getElementById('fg-phone');
  fgName.classList.remove('has-error');
  fgPhone.classList.remove('has-error');

  if (!name) { fgName.classList.add('has-error'); valid = false; }
  if (!phone || !/^05\d{8}$/.test(phone)) { fgPhone.classList.add('has-error'); valid = false; }
  if (!valid) return;

  state.patient = { name, phone, notes: document.getElementById('patNotes').value.trim() };

  // Save booking to localStorage
  const bookedKey = `booked_${state.branch}_${state.doctor?.id}`;
  const booked = JSON.parse(localStorage.getItem(bookedKey) || '{}');
  const dateKey = state.date.toDateString();
  if (!booked[dateKey]) booked[dateKey] = [];
  booked[dateKey].push(state.time);
  localStorage.setItem(bookedKey, JSON.stringify(booked));

  // Send booking email via web3forms
  const ref = 'DC-' + Date.now().toString().slice(-6);
  state.ref = ref;
  const branchName = BRANCHES[state.branch]?.name || state.branch;

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      access_key: 'b159c7ad-bc6b-4b23-b0ff-8ceaee21625f',
      subject: `حجز جديد - ${branchName} - ${name}`,
      from_name: 'نظام حجز مركز الأسنان',
      message:
        `حجز موعد جديد\n\n` +
        `رقم الحجز: ${ref}\n` +
        `──────────────────\n` +
        `الاسم: ${name}\n` +
        `رقم الجوال: ${phone}\n` +
        `الفرع: ${branchName}\n` +
        `الطبيب: ${state.doctor?.name}\n` +
        `التخصص: ${state.doctor?.specialty}\n` +
        `التاريخ: ${formatDate(state.date)}\n` +
        `الوقت: ${state.time}\n` +
        (state.patient.notes ? `ملاحظات: ${state.patient.notes}\n` : '')
    })
  }).catch(() => {});

  // Show loader briefly
  const container = document.getElementById('bookingContainer');
  container.innerHTML = `<div class="loader"><div class="loader-spinner"></div></div>`;
  setTimeout(() => { state.step = 6; render(); }, 1200);
}

/* ===================== STEP 6: CONFIRMATION ===================== */
function renderStep6(container) {
  const ref = state.ref || ('DC-' + Date.now().toString().slice(-6));

  container.innerHTML = `
  <div class="confirmation">
    <div class="confirm-icon">✅</div>
    <h2 style="font-size:1.6rem;font-weight:900;margin-bottom:12px">تم تأكيد حجزك بنجاح!</h2>
    <p style="color:var(--text-muted)">سيتواصل معك فريقنا لتأكيد الموعد على رقم <strong>${state.patient.phone}</strong></p>
    <div class="confirm-ref">
      <span>رقم الحجز</span>
      <strong>${ref}</strong>
    </div>
    <div class="booking-summary">
      <div class="summary-item"><span>الاسم</span><span>${state.patient.name}</span></div>
      <div class="summary-item"><span>الفرع</span><span>${BRANCHES[state.branch]?.name}</span></div>
      <div class="summary-item"><span>الطبيب</span><span>${state.doctor?.name}</span></div>
      <div class="summary-item"><span>التخصص</span><span>${state.doctor?.specialty}</span></div>
      <div class="summary-item"><span>التاريخ</span><span>${formatDate(state.date)}</span></div>
      <div class="summary-item"><span>الوقت</span><span>${state.time}</span></div>
    </div>
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-top:24px">
      <a href="https://wa.me/${BRANCHES[state.branch]?.wa}?text=مرحباً، لديّ حجز برقم ${ref} في ${formatDate(state.date)} الساعة ${state.time}"
         class="btn btn--whatsapp" target="_blank">💬 تأكيد عبر واتساب</a>
      <button class="btn btn--outline" onclick="newBooking()">📅 حجز موعد جديد</button>
      <a href="../index.html" class="btn btn--primary">← الرئيسية</a>
    </div>

    <!-- REVIEW WIDGET -->
    <div class="post-review" id="postReview">
      <div class="post-review__inner">
        <p class="post-review__title">⭐ كيف كانت تجربة الحجز؟</p>
        <p class="post-review__sub">تقييمك يساعدنا نتحسن — يأخذ ثانية واحدة فقط</p>
        <div class="post-review__stars" id="postStars">
          <button class="pr-star" data-val="1" aria-label="نجمة"><i class="fa-solid fa-star"></i></button>
          <button class="pr-star" data-val="2" aria-label="نجمتان"><i class="fa-solid fa-star"></i></button>
          <button class="pr-star" data-val="3" aria-label="ثلاث نجوم"><i class="fa-solid fa-star"></i></button>
          <button class="pr-star" data-val="4" aria-label="أربع نجوم"><i class="fa-solid fa-star"></i></button>
          <button class="pr-star" data-val="5" aria-label="خمس نجوم"><i class="fa-solid fa-star"></i></button>
        </div>
        <div class="post-review__thanks" id="prThanks" style="display:none">
          <span class="post-review__thanks-emoji">🙏</span>
          <span>شكراً على تقييمك! رأيك يهمنا جداً</span>
        </div>
      </div>
    </div>

  </div>`;

  // Wire up stars after render
  initPostReviewStars();
}

/* ===================== POST-BOOKING REVIEW ===================== */

// Base counts per branch (starting numbers shown on homepage)
const BASE_REVIEW_COUNTS = { malqa: 123, narjas: 207, olaya: 89 };

function getReviewCount(branch) {
  try {
    const stored = JSON.parse(localStorage.getItem('reviewCounts') || '{}');
    return (BASE_REVIEW_COUNTS[branch] || 0) + (stored[branch] || 0);
  } catch(e) {
    return BASE_REVIEW_COUNTS[branch] || 0;
  }
}

function incrementReviewCount(branch) {
  try {
    const stored = JSON.parse(localStorage.getItem('reviewCounts') || '{}');
    stored[branch] = (stored[branch] || 0) + 1;
    localStorage.setItem('reviewCounts', JSON.stringify(stored));
  } catch(e) {}
}

function initPostReviewStars() {
  const starsContainer = document.getElementById('postStars');
  if (!starsContainer) return;

  const stars = starsContainer.querySelectorAll('.pr-star');

  stars.forEach(star => {
    star.addEventListener('mouseenter', () => {
      const val = parseInt(star.dataset.val);
      stars.forEach(s => s.classList.toggle('hovered', parseInt(s.dataset.val) <= val));
    });

    starsContainer.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.remove('hovered'));
    });

    star.addEventListener('click', () => {
      const rating = parseInt(star.dataset.val);

      // Mark stars visually
      stars.forEach(s => {
        s.classList.toggle('selected', parseInt(s.dataset.val) <= rating);
        s.classList.remove('hovered');
        s.disabled = true;
      });

      // Show thank you
      const thanks = document.getElementById('prThanks');
      if (thanks) thanks.style.display = 'flex';

      // Increment count in localStorage
      incrementReviewCount(state.branch);

      // Send email via web3forms
      sendReviewEmail(rating);
    });
  });
}

function sendReviewEmail(rating) {
  const stars = '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  const branchName = BRANCHES[state.branch]?.name || state.branch;

  const payload = {
    access_key: 'b159c7ad-bc6b-4b23-b0ff-8ceaee21625f',
    subject: `تقييم جديد - ${branchName} - ${rating}/5`,
    from_name: 'نظام تقييم مركز الأسنان',
    message:
      `تقييم جديد من عميل\n\n` +
      `الاسم: ${state.patient.name}\n` +
      `رقم الجوال: ${state.patient.phone}\n` +
      `الفرع: ${branchName}\n` +
      `التقييم: ${stars} (${rating} من 5)\n` +
      `رقم الحجز: ${state.ref || 'غير متاح'}\n` +
      `التاريخ: ${formatDate(state.date)}\n` +
      `الوقت: ${state.time}`
  };

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload)
  }).catch(() => {}); // silent fail — don't disturb UX
}

function newBooking() {
  state = { step: 1, branch: null, specialty: null, doctor: null, date: null, time: null, patient: {} };
  calYear = null; calMonth = null;
  render();
}

function goBack() {
  if (state.step > 1) { state.step--; render(); }
}
