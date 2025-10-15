const title = document.getElementById('title');
const intro = document.getElementById('intro');
const textInput = document.getElementById('textInput');
const actionBtn = document.getElementById('actionBtn');
const itemList = document.getElementById('itemList');

function setGreetingTime() {
  const now = new Date();
  title.textContent = `Halo — ${now.toLocaleTimeString()}`;
}
setGreetingTime();

textInput.addEventListener('input', (e) => {
  const val = e.target.value.trim();
  intro.textContent = val ? `Kamu menulis: \"${val}\"` : 'Ini contoh sederhana penggunaan JavaScript eksternal pada halaman HTML.';
});

actionBtn.addEventListener('click', () => {
  const text = textInput.value.trim() || `Item baru ${new Date().getSeconds()}`;
  const li = document.createElement('li');
  li.textContent = text;
  li.classList.add('highlight');
  itemList.appendChild(li);
  setTimeout(() => li.classList.remove('highlight'), 1200);
  textInput.value = '';
  textInput.focus();
});

itemList.addEventListener('click', (e) => {
  if (e.target && e.target.nodeName === 'LI') {
    e.target.remove();
  }
});

setInterval(setGreetingTime, 60 * 1000);
