import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';

// 表單送出模擬提示
const form = document.getElementById('contactForm');
const alertBox = document.getElementById('formAlert');

if (form && alertBox) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alertBox.classList.remove('d-none');
    form.reset();
  });
}