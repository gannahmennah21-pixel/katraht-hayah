// 1. حاسبة الاستهلاك اليومي للمياه
const showerRange = document.getElementById('showerRange');
const tapRange = document.getElementById('tapRange');
const washRange = document.getElementById('washRange');

const showerVal = document.getElementById('showerVal');
const tapVal = document.getElementById('tapVal');
const washVal = document.getElementById('washVal');

const dailyLitersEl = document.getElementById('dailyLiters');
const monthlyTextEl = document.getElementById('monthlyText');
const statusBadgeEl = document.getElementById('statusBadge');
const savingTipEl = document.getElementById('savingTip');

function updateCalculator() {
  const showerMins = Number(showerRange.value);
  const tapTimes = Number(tapRange.value);
  const washWeekly = Number(washRange.value);

  showerVal.textContent = showerMins;
  tapVal.textContent = tapTimes;
  washVal.textContent = washWeekly;

  // حساب الاستهلاك التقريبي باللتر
  const showerLiters = showerMins * 9;
  const tapLiters = tapTimes * 6;
  const washDailyLiters = Math.round((washWeekly * 70) / 7);

  const totalDaily = showerLiters + tapLiters + washDailyLiters;
  const totalMonthly = totalDaily * 30;

  dailyLitersEl.textContent = totalDaily;
  monthlyTextEl.innerHTML = `استهلاكك الشهري التقريبي: <strong>${totalMonthly.toLocaleString('ar-EG')} لتر</strong>`;

  if (totalDaily <= 100) {
    statusBadgeEl.textContent = 'استهلاك ممتاز ومثالي';
    statusBadgeEl.className = 'status-badge good';
    savingTipEl.textContent = 'رائع! أنت نموذج يحتذى به في ترشيد استهلاك المياه.';
  } else if (totalDaily <= 170) {
    statusBadgeEl.textContent = 'استهلاك متوسط';
    statusBadgeEl.className = 'status-badge medium';
    savingTipEl.textContent = 'تقليل مدة الاستحمام دقيقتين فقط يوفر لك 540 لتراً شهرياً!';
  } else {
    statusBadgeEl.textContent = 'استهلاك مرتفع';
    statusBadgeEl.className = 'status-badge high';
    savingTipEl.textContent = 'تنبيه: يمكنك توفير أكثر من 1,500 لتر شهرياً بتقليل وقت الاستحمام وإغلاق الصنبور.';
  }
}

[showerRange, tapRange, washRange].forEach(input => {
  input.addEventListener('input', updateCalculator);
});
updateCalculator();

// 2. محاكي كشف التسريبات المائية
let dropsCount = 0;
let dropsPerSecond = 1;
let isLeaking = true;

const dropCountEl = document.getElementById('dropCount');
const waterDropEl = document.getElementById('waterDrop');
const wasteDayEl = document.getElementById('wasteDay');
const wasteMonthEl = document.getElementById('wasteMonth');
const wasteYearEl = document.getElementById('wasteYear');
const fixLeakBtn = document.getElementById('fixLeakBtn');
const leakBtns = document.querySelectorAll('.leak-btn');

setInterval(() => {
  if (isLeaking) {
    dropsCount += dropsPerSecond;
    dropCountEl.textContent = dropsCount;
  }
}, 1000);

leakBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    leakBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    isLeaking = true;
    waterDropEl.style.visibility = 'visible';
    fixLeakBtn.textContent = '🔧 إصلاح التسريب وإيقاف الهدر';

    dropsPerSecond = Number(btn.dataset.rate);
    const dailyWaste = Number(btn.dataset.daily);

    wasteDayEl.textContent = `${dailyWaste} لتر`;
    wasteMonthEl.textContent = `${(dailyWaste * 30).toLocaleString('ar-EG')} لتر`;
    wasteYearEl.textContent = `${(dailyWaste * 365).toLocaleString('ar-EG')} لتر`;
  });
});

fixLeakBtn.addEventListener('click', () => {
  isLeaking = !isLeaking;
  if (!isLeaking) {
    waterDropEl.style.visibility = 'hidden';
    wasteDayEl.textContent = '0 لتر';
    wasteMonthEl.textContent = '0 لتر';
    wasteYearEl.textContent = '0 لتر';
    fixLeakBtn.textContent = '✅ تم إصلاح التسريب! (اضغط لإعادة المحاكاة)';
  } else {
    document.querySelector('.leak-btn.active').click();
  }
});

// 3. تصفية بطاقات النصائح
const tabBtns = document.querySelectorAll('.tab-btn');
const tipCards = document.querySelectorAll('.tip-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    tipCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// 4. إصدار شهادة ميثاق صديق المياه
const pledgeForm = document.getElementById('pledgeForm');
const userNameInput = document.getElementById('userNameInput');
const certificateCard = document.getElementById('certificateCard');
const certName = document.getElementById('certName');

pledgeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = userNameInput.value.trim();
  if (!name) return;

  certName.textContent = name;
  certificateCard.classList.remove('hidden');
  certificateCard.scrollIntoView({ behavior: 'smooth' });
});