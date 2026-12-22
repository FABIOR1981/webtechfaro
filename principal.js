const copiar = document.querySelector('#copiar');

copiar.addEventListener('click', () => {
  navigator.clipboard.writeText('techfaro@gmail.com').then(
    () => { copiar.textContent = 'Correo copiado'; },
    () => { copiar.textContent = 'No se pudo copiar'; }
  );
});
