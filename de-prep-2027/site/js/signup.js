const form = document.getElementById('signup');
const fio = document.getElementById('fio');
const phone = document.getElementById('phone');
const email = document.getElementById('email');
const course = document.getElementById('course');
const agree = document.getElementById('agree');
const statusEl = document.getElementById('form-status');


const RE_FIO = /^[А-Яа-яЁё\s]+$/;                
const RE_PHONE = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/; 
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;  


phone.addEventListener('input', () => {
  let d = phone.value.replace(/\D/g, '');
  if (!d) {
    phone.value = '';
    return;
  }
  if (d[0] === '8') d = '7' + d.slice(1);
  if (d[0] !== '7') d = '7' + d;
  d = d.slice(0, 11);

  let out = '+7';
  if (d.length > 1) out += '(' + d.slice(1, 4);
  if (d.length >= 4) out += ')';
  if (d.length > 4) out += '-' + d.slice(4, 7);
  if (d.length > 7) out += '-' + d.slice(7, 9);
  if (d.length > 9) out += '-' + d.slice(9, 11);
  phone.value = out;
});

function setError(input, msg) {
  const field = input.closest('.field');
  field.classList.toggle('field--error', Boolean(msg));
  field.querySelector('.field__error').textContent = msg ? `⚠ ${msg}` : '';
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

function validateField(input) {
  if (input === fio) {
    const val = fio.value.trim();
    if (!val) {
      setError(fio, 'Обязательное поле: заполните ФИО');
      return false;
    }
    const valid = RE_FIO.test(val);
    setError(fio, valid ? '' : 'Только кириллица и пробелы');
    return valid;
  }

  if (input === phone) {
    const val = phone.value.trim();
    if (!val) {
      setError(phone, 'Обязательное поле: заполните телефон');
      return false;
    }
    const valid = RE_PHONE.test(val);
    setError(phone, valid ? '' : 'Формат +7(XXX)-XXX-XX-XX');
    return valid;
  }

  if (input === email) {
    const val = email.value.trim();
    if (!val) {
      setError(email, 'Обязательное поле: заполните электронную почту');
      return false;
    }
    const valid = RE_EMAIL.test(val);
    setError(email, valid ? '' : 'Некорректный e-mail');
    return valid;
  }

  if (input === course) {
    const valid = Boolean(course.value);
    setError(course, valid ? '' : 'Обязательное поле: выберите курс');
    return valid;
  }

  if (input === agree) {
    const valid = agree.checked;
    setError(agree, valid ? '' : 'Обязательно отметьте согласие на обработку данных');
    return valid;
  }

  return true;
}

function validate() {
  const fields = [fio, phone, email, course, agree];
  const results = fields.map((el) => validateField(el));
  const firstInvalidIndex = results.findIndex((ok) => !ok);

  if (firstInvalidIndex !== -1) {
    fields[firstInvalidIndex].focus();
    return false;
  }
  return true;
}

[fio, phone, email, course].forEach((el) => {
  el.addEventListener('blur', () => validateField(el));
});
agree.addEventListener('change', () => validateField(agree));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) {
    statusEl.textContent = '';
    return;
  }
  statusEl.textContent = 'Все поля заполнены корректно! Заявка готова к отправке.';
  form.reset();
  document.querySelectorAll('.field--error').forEach((f) => f.classList.remove('field--error'));
});