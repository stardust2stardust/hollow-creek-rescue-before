// Hollow Creek Animal Rescue — demo scripts

/* Mobile menu */
function toggleMenu() {
  document.getElementById('nav').classList.toggle('open');
}

/* Hero carousel */
var currentSlide = 0;
var slides = document.querySelectorAll('.slide');
var dots = document.querySelectorAll('.dot');

function goToSlide(i) {
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (i + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

if (slides.length) {
  setInterval(function () { goToSlide(currentSlide + 1); }, 5000);
}

/* Promo popup (home page only) */
var modal = document.getElementById('promo-modal');
if (modal) {
  setTimeout(function () { modal.classList.add('open'); }, 6000);
}
function closeModal() {
  modal.classList.remove('open');
}

/* Newsletter */
function submitNewsletter() {
  var input = document.getElementById('nl-email');
  var msg = document.getElementById('nl-msg');
  var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
  if (!valid) {
    input.classList.add('invalid');
    msg.className = 'nl-msg error';
    msg.textContent = 'Please enter a valid email.';
  } else {
    input.classList.remove('invalid');
    msg.className = 'nl-msg';
    msg.textContent = 'Thanks for subscribing!';
    input.value = '';
  }
}

/* Events tabs */
function showTab(id, tab) {
  document.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('active'); });
  document.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.add('hidden'); });
  tab.classList.add('active');
  document.getElementById(id).classList.remove('hidden');
}

/* FAQ accordion */
function toggleFaq(q) {
  q.classList.toggle('open');
  q.nextElementSibling.classList.toggle('open');
}

/* Donate form */
var impactText = {
  '25': '$25 feeds a foster dog for a week.',
  '50': '$50 vaccinates two kittens.',
  '100': '$100 covers a microchip and spay/neuter surgery.',
  '250': '$250 goes to our emergency surgery fund.'
};

function selectAmount(el) {
  document.querySelectorAll('.amount').forEach(function (a) { a.classList.remove('selected'); });
  el.classList.add('selected');
  document.getElementById('other-amount').value = '';
  document.getElementById('impact').textContent = impactText[el.dataset.value];
}

function selectFreq(el) {
  document.querySelectorAll('.freq-opt').forEach(function (f) { f.classList.remove('selected'); });
  el.classList.add('selected');
}

function toggleCheck(row) {
  var box = row.querySelector('.real-check');
  box.checked = !box.checked;
  row.classList.toggle('checked', box.checked);
}

function submitDonation() {
  var required = ['first', 'last', 'email', 'zip'];
  var hasError = false;
  required.forEach(function (id) {
    var f = document.getElementById(id);
    if (!f.value.trim()) {
      f.classList.add('invalid');
      hasError = true;
    } else {
      f.classList.remove('invalid');
    }
  });
  var email = document.getElementById('email');
  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add('invalid');
    hasError = true;
  }
  var err = document.getElementById('form-error');
  if (hasError) {
    err.textContent = 'Please fix the highlighted fields.';
    return;
  }
  err.textContent = '';
  document.getElementById('donate-form').classList.add('hidden');
  document.getElementById('thank-you').classList.remove('hidden');
}

/* Session timeout on donate page */
var countdownEl = document.getElementById('countdown');
if (countdownEl) {
  var secondsLeft = 120;
  var timer = setInterval(function () {
    secondsLeft--;
    var m = Math.floor(secondsLeft / 60);
    var s = secondsLeft % 60;
    countdownEl.textContent = m + ':' + (s < 10 ? '0' : '') + s;
    if (secondsLeft <= 0) {
      clearInterval(timer);
      window.location.reload();
    }
  }, 1000);
}
