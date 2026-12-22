const trigger = document.querySelector('.scan');
const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
  trigger.hidden = false;
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
