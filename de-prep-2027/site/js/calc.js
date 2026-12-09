const PRICE = { 45: 1100, 60: 1400, 90: 1900 };
const TARIFF = { value: 1, comfort: 1.35, power: 1.8 };

const durButtons = document.querySelectorAll('.dur-btn');
const minusBtn = document.getElementById('count-minus');
const plusBtn = document.getElementById('count-plus');
const rangeInput = document.getElementById('count-range');
const countDisplay = document.getElementById('count-display');
const tariffInputs = document.querySelectorAll('input[name="tariff"]');
const totalEl = document.getElementById('total');
const perLessonEl = document.getElementById('per-lesson');
const formulaEl = document.getElementById('formula-text');

let selectedDur = 90;
let selectedCount = 64;

function getSelectedTariff() {
  const checked = document.querySelector('input[name="tariff"]:checked');
  return checked ? checked.value : 'power';
}

function formatRub(num) {
  return new Intl.NumberFormat('ru-RU').format(Math.round(num)) + ' ₽';
}

function setCount(val) {
  const min = Number(rangeInput?.min || 1);
  const max = Number(rangeInput?.max || 100);
  selectedCount = Math.min(max, Math.max(min, Number(val) || min));

  if (rangeInput) rangeInput.value = selectedCount;
  if (countDisplay) countDisplay.textContent = selectedCount;
  calc();
}

function calc() {
  const tariffKey = getSelectedTariff();
  const basePrice = PRICE[selectedDur] ?? 1900;
  const mult = TARIFF[tariffKey] ?? 1.8;

  const perLesson = Math.round(basePrice * mult);
  const total = Math.round(basePrice * selectedCount * mult);

  if (totalEl) totalEl.textContent = formatRub(total);
  if (perLessonEl) perLessonEl.textContent = `${formatRub(perLesson)} за занятие`;
  if (formulaEl) formulaEl.textContent = `${basePrice} × ${selectedCount} × ${mult}`;
}

durButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedDur = Number(btn.dataset.dur);
    durButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    calc();
  });
});

minusBtn?.addEventListener('click', () => setCount(selectedCount - 1));
plusBtn?.addEventListener('click', () => setCount(selectedCount + 1));
rangeInput?.addEventListener('input', (e) => setCount(e.target.value));

tariffInputs.forEach((radio) => {
  radio.addEventListener('change', () => {
    document.querySelectorAll('.tariff-card').forEach((card) => {
      card.classList.toggle('is-selected', card.contains(radio) && radio.checked);
    });
    calc();
  });
});

calc();