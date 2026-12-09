if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const terminal = document.querySelector('.terminal');
  const command = document.getElementById('terminal-command');
  const text = command.textContent;
  let length = 0;

  terminal.classList.add('is-typing');
  command.textContent = '';
  const timer = window.setInterval(() => {
    if (length === text.length) {
      window.clearInterval(timer);
      terminal.classList.remove('is-typing');
    } else {
      command.textContent = text.slice(0, ++length);
    }
  }, 85);
}
