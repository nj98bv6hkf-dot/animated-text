// Настройки
const TEXT = "Акко любит фембоев";
const SPEED_MS = 70;        // скорость печати (меньше — быстрее)
const SPACE_SPEED = 40;     // скорость для пробелов
const titleEl = document.getElementById('title');
const replayBtn = document.getElementById('replay');
const toggleGlowBtn = document.getElementById('toggleGlow');

let typingTimer = null;
let glowOn = true;

function clearTyping() {
  if (typingTimer) clearTimeout(typingTimer);
  titleEl.classList.remove('glow');
  titleEl.textContent = '';
}

function typeTextByLetters(text) {
  clearTyping();
  let i = 0;

  function step() {
    if (i < text.length) {
      const ch = text[i];
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      titleEl.appendChild(span);

      // Плавно показать букву
      requestAnimationFrame(() => span.classList.add('show'));

      i++;
      const delay = ch === ' ' ? SPACE_SPEED : SPEED_MS;
      typingTimer = setTimeout(step, delay);
    } else {
      if (glowOn) titleEl.classList.add('glow');
    }
  }
  step();
}

// Кнопка "Повторить"
replayBtn.addEventListener('click', () => {
  typeTextByLetters(TEXT);
});

// Кнопка "Вкл/Выкл свечение"
toggleGlowBtn.addEventListener('click', () => {
  glowOn = !glowOn;
  if (glowOn) {
    titleEl.classList.add('glow');
  } else {
    titleEl.classList.remove('glow');
  }
});

// Старт печати при загрузке
typeTextByLetters(TEXT);