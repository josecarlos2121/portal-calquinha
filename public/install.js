const button = document.querySelector('#install');
const help = document.querySelector('#install-help');
const standalone = matchMedia('(display-mode: standalone)');
let installPrompt;

function updateVisibility() {
  button.hidden = standalone.matches || navigator.standalone === true;
  if (button.hidden) help.hidden = true;
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener('appinstalled', () => {
  installPrompt = null;
  button.hidden = true;
  help.hidden = true;
});

standalone.addEventListener('change', updateVisibility);
updateVisibility();

button.addEventListener('click', async () => {
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      await prompt.userChoice;
      return;
    } catch { /* Mostrar a alternativa pelo menu do navegador. */ }
  }
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  help.textContent = apple
    ? 'No Safari, toca em Partilhar e escolhe «Adicionar ao ecrã principal». Se aparecer «Abrir como aplicação web», ativa essa opção. Confirma em «Adicionar».'
    : /Android/.test(navigator.userAgent)
      ? 'Abre esta página no Chrome, toca no menu ⋮ e escolhe «Adicionar ao ecrã principal» ou «Instalar aplicação». Confirma a instalação.'
      : 'Para instalar neste computador, procura a opção de instalação no menu do Chrome ou do Edge. No telemóvel, abre o portal no Chrome (Android) ou no Safari (iPhone).';
  help.hidden = false;
});