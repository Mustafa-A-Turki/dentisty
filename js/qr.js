/* ===================== QR CODE GENERATOR ===================== */
const BASE_URL = window.location.origin + window.location.pathname.replace('index.html', '');

const branches = [
  { id: 'malqa',  label: 'فرع الملقا',  url: BASE_URL + 'pages/booking.html#branch=malqa'  },
  { id: 'narjas', label: 'فرع النرجس', url: BASE_URL + 'pages/booking.html#branch=narjas' },
  { id: 'olaya',  label: 'فرع العليا',  url: BASE_URL + 'pages/booking.html#branch=olaya'  }
];

function generateQRCodes() {
  branches.forEach(branch => {
    const container = document.getElementById('qr-' + branch.id);
    if (!container) return;
    container.innerHTML = '';
    try {
      new QRCode(container, {
        text: branch.url,
        width: 160,
        height: 160,
        colorDark: '#1B6CA8',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      });
    } catch(e) {
      container.innerHTML = '<p style="color:#999;font-size:0.8rem">QR غير متاح</p>';
    }
  });
}

function printQR(branchId) {
  const branch = branches.find(b => b.id === branchId);
  if (!branch) return;
  const card = document.getElementById('qr-card-' + branchId);
  if (!card) return;

  const printWin = window.open('', '_blank', 'width=500,height=600');
  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8"/>
      <title>بطاقة QR - ${branch.label}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet"/>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Cairo', sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #f0f4f8; }
        .card {
          width: 105mm; height: 148mm;
          background: white;
          border-radius: 12px;
          padding: 24px;
          text-align: center;
          display: flex; flex-direction: column; align-items: center; justify-content: space-between;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          border: 2px solid #1B6CA8;
        }
        .card__logo { font-size: 1.3rem; font-weight: 900; color: #1B6CA8; }
        .card__tooth { font-size: 2.5rem; display: block; margin-bottom: 4px; }
        .card__qr img, .card__qr canvas { width: 120px !important; height: 120px !important; border-radius: 8px; }
        .card__branch { font-size: 1.15rem; font-weight: 900; color: #1a2332; }
        .card__text { font-size: 0.9rem; color: #555; line-height: 1.6; }
        .card__cta { background: #1B6CA8; color: white; padding: 8px 20px; border-radius: 50px; font-size: 0.9rem; font-weight: 700; }
        .card__footer { font-size: 0.75rem; color: #aaa; }
        @media print { body { background: white; } .card { box-shadow: none; } }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="card__logo"><span class="card__tooth">🦷</span>مركز الأسنان</div>
        <div class="card__qr">${card.querySelector('.qr-code-box').innerHTML}</div>
        <div class="card__branch">${branch.label}</div>
        <div class="card__text">قيّمنا وساعدنا نتحسن<br/>رأيك يهمنا ويساعدنا على تقديم أفضل خدمة</div>
        <div class="card__cta">امسح واترك تقييمك</div>
        <div class="card__footer">www.dental-center.sa</div>
      </div>
      <script>window.onload = () => { window.print(); window.close(); }<\/script>
    </body>
    </html>
  `);
  printWin.document.close();
}

// Init after DOM & QRCode lib loaded
if (typeof QRCode !== 'undefined') {
  generateQRCodes();
} else {
  window.addEventListener('load', generateQRCodes);
}
