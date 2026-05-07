// ===== MÁSCARAS =====

document.getElementById('cpf').addEventListener('input', function () {
  let v = this.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 9)      v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4');
  else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{0,3})/, '$1.$2.$3');
  else if (v.length > 3) v = v.replace(/(\d{3})(\d{0,3})/, '$1.$2');
  this.value = v;
});

document.getElementById('telefone').addEventListener('input', function () {
  let v = this.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 10)     v = v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  else if (v.length > 6) v = v.replace(/(\d{2})(\d{4,5})(\d{0,4})/, '($1) $2-$3');
  else if (v.length > 2) v = v.replace(/(\d{2})(\d*)/, '($1) $2');
  this.value = v;
});

// ===== FORÇA DA SENHA =====

document.getElementById('senha').addEventListener('input', function () {
  const v = this.value;
  const bar   = document.getElementById('strength-bar');
  const label = document.getElementById('strength-label');

  let score = 0;
  if (v.length >= 8)          score++;
  if (/[A-Z]/.test(v))        score++;
  if (/[0-9]/.test(v))        score++;
  if (/[^A-Za-z0-9]/.test(v)) score++;

  bar.className = 'strength-bar' + (score ? ' s' + score : '');

  const labels = ['', 'Fraca', 'Razoável', 'Boa', 'Forte'];
  label.textContent = score ? labels[score] : 'Use letras, números e símbolos';
});

// ===== TOGGLE SENHA =====

function togglePw(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon  = document.getElementById(iconId);

  if (input.type === 'password') {
    input.type   = 'text';
    icon.className = 'ti ti-eye-off';
  } else {
    input.type   = 'password';
    icon.className = 'ti ti-eye';
  }
}

// ===== VALIDAÇÃO =====

function setFieldError(fieldId, inputEl, hasError) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  if (hasError) {
    field.classList.add('has-error');
    inputEl.classList.add('error');
  } else {
    field.classList.remove('has-error');
    inputEl.classList.remove('error');
  }
}

function validate() {
  let isValid = true;

  // Campos simples obrigatórios
  ['nome', 'sobrenome', 'cpf', 'telefone'].forEach(function (id) {
    const el = document.getElementById(id);
    const empty = el.value.trim() === '';
    setFieldError('f-' + id, el, empty);
    if (empty) isValid = false;
  });

  // E-mail
  const emailEl = document.getElementById('email');
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value);
  setFieldError('f-email', emailEl, !emailOk);
  if (!emailOk) isValid = false;

  // Data de nascimento
  const nascEl = document.getElementById('nasc');
  setFieldError('f-nasc', nascEl, !nascEl.value);
  if (!nascEl.value) isValid = false;

  // Senha
  const senhaEl = document.getElementById('senha');
  const senhaOk = senhaEl.value.length >= 8;
  setFieldError('f-senha', senhaEl, !senhaOk);
  if (!senhaOk) isValid = false;

  // Confirmação de senha
  const confirmaEl = document.getElementById('confirma');
  const confirmaOk = confirmaEl.value !== '' && confirmaEl.value === senhaEl.value;
  setFieldError('f-confirma', confirmaEl, !confirmaOk);
  if (!confirmaOk) isValid = false;

  // Termos
  const termosEl = document.getElementById('termos');
  if (!termosEl.checked) {
    termosEl.style.outline = '2px solid #ef4444';
    isValid = false;
  } else {
    termosEl.style.outline = '';
  }

  return isValid;
}

// ===== SUBMIT =====

function submitForm() {
  if (!validate()) return;

  const btn = document.getElementById('btn-submit');
  btn.disabled = true;
  btn.innerHTML = '<i class="ti ti-loader-2 spin"></i> Criando conta...';

  // Simula chamada ao backend (substitua pelo fetch real)
  setTimeout(function () {
    document.getElementById('form-card').style.display  = 'none';
    document.getElementById('success-msg').style.display = 'block';
  }, 1400);
}

// ===== LIMPA ERRO AO DIGITAR =====

document.querySelectorAll('.field input, .field select').forEach(function (el) {
  el.addEventListener('input', function () {
    const field = this.closest('.field');
    if (field) {
      field.classList.remove('has-error');
      this.classList.remove('error');
    }
  });
});