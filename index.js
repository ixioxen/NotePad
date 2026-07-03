const textarea = document.querySelector('#textarea');
const saveBtn = document.querySelector('#saveBtn');
const redBtn = document.querySelector('#redBtn');
const greenBtn = document.querySelector('#greenBtn');
const textCaseBtn = document.querySelector('#textCaseBtn');
const mainContainer = document.querySelector('#mainContainer');

textarea.addEventListener('keyup', () => {

});
redBtn.addEventListener('click', () => {
  mainContainer.style.backgroundColor = 'red';
});
greenBtn.addEventListener('click', () => {
  mainContainer.style.backgroundColor = 'green';
});
textCaseBtn.addEventListener('click', () => {
  textarea.value = textarea.value.toUpperCase();
});
saveBtn.addEventListener('click', () => {
  alert('Text saved: ' + textarea.value);

});