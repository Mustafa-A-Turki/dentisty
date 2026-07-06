/* ===================== HIDE BOOKING CTA ON BOOKING PAGE ===================== */
const ctaBtn = document.querySelector('.header__cta');
if (ctaBtn && window.location.pathname.includes('booking.html')) {
  ctaBtn.style.display = 'none';
}

/* ===================== HEADER SCROLL ===================== */
const header = document.getElementById('header');
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header && header.classList.add('scrolled');
    scrollTop && scrollTop.classList.add('visible');
  } else {
    header && header.classList.remove('scrolled');
    scrollTop && scrollTop.classList.remove('visible');
  }
});

/* ===================== HAMBURGER MENU ===================== */
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger && hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close nav on link click
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    nav && nav.classList.remove('open');
    hamburger && hamburger.classList.remove('active');
  });
});

/* ===================== CONTACT FORM ===================== */
const contactForm = document.getElementById('contactForm');
contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('ctName').value.trim();
  const phone   = document.getElementById('ctPhone').value.trim();
  const branch  = document.getElementById('ctBranch').value;
  const message = document.getElementById('ctMessage').value.trim();
  const btn     = contactForm.querySelector('button[type="submit"]');

  const branchLabel = { malqa: 'فرع الملقا', narjas: 'فرع النرجس', olaya: 'فرع العليا' };

  btn.textContent = '⏳ جاري الإرسال...';
  btn.disabled = true;

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      access_key: 'b159c7ad-bc6b-4b23-b0ff-8ceaee21625f',
      subject: `رسالة جديدة من ${name} - ${branchLabel[branch] || 'غير محدد'}`,
      from_name: 'نموذج التواصل - مركز الأسنان',
      message:
        `رسالة جديدة من نموذج التواصل\n\n` +
        `الاسم: ${name}\n` +
        `رقم الجوال: ${phone}\n` +
        `الفرع: ${branchLabel[branch] || 'لم يتم التحديد'}\n` +
        `الرسالة:\n${message || '—'}`
    })
  })
  .then(res => res.json())
  .then(() => {
    btn.textContent = '✅ تم الإرسال بنجاح!';
    contactForm.reset();
    setTimeout(() => {
      btn.textContent = 'إرسال الرسالة';
      btn.disabled = false;
    }, 3000);
  })
  .catch(() => {
    btn.textContent = '❌ حدث خطأ، حاول مجدداً';
    btn.disabled = false;
  });
});

/* ===================== SCROLL ANIMATIONS ===================== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .branch-card, .review-card, .qr-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

document.addEventListener('animationend', () => {}, false);

const style = document.createElement('style');
style.textContent = `.animate-in { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

/* ===================== COUNTER ANIMATION ===================== */
function animateCounter(el, target, display, duration) {
  let startTime = null;

  function update(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutQuart
    const ease = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(ease * target);
    el.textContent = current.toLocaleString('en');
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = display;
    }
  }

  requestAnimationFrame(update);
}

function initCounters() {
  document.querySelectorAll('.stat strong[data-target]').forEach(el => {
    const target   = parseInt(el.dataset.target);
    const display  = el.dataset.display;
    // stagger each counter slightly
    const delay    = parseInt(el.closest('.stat').querySelector('span').textContent.includes('مريض') ? 0
                   : el.closest('.stat').querySelector('span').textContent.includes('طبيب') ? 150
                   : el.closest('.stat').querySelector('span').textContent.includes('فرع')  ? 300
                   : 450);
    el.textContent = '0';
    setTimeout(() => animateCounter(el, target, display, 1600), delay);
  });
}

// Trigger when stats strip enters viewport
const statsEl = document.querySelector('.hero__stats');
if (statsEl) {
  let counted = false;
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        initCounters();
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.6 });
  statsObserver.observe(statsEl);
}


function goToBooking(branchId) {
  sessionStorage.setItem('selectedBranch', branchId);
  // detect if we're in /pages/ or root
  const inPages = window.location.pathname.includes('/pages/');
  window.location.href = inPages ? 'booking.html' : 'pages/booking.html';
}
