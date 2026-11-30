const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();

$('#menuToggle').addEventListener('click', () => $('#nav').classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('open')));

$('#workoutFilters').addEventListener('click', e => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  $$('.filter').forEach(b => b.classList.toggle('active', b === btn));
  $$('#workoutGrid .activity-card').forEach(card => {
    card.hidden = btn.dataset.filter !== 'all' && card.dataset.category !== btn.dataset.filter;
  });
});

const dialog = $('#detailsDialog');
$$('.details-btn').forEach(btn => btn.addEventListener('click', () => {
  $('#dialogTitle').textContent = btn.dataset.title;
  $('#dialogText').textContent = btn.dataset.detail;
  dialog.showModal();
}));
$('#dialogClose').addEventListener('click', () => dialog.close());
$('#dialogOkay').addEventListener('click', () => dialog.close());

const STORAGE_KEY = 'fitFeelPlusDemo';
let data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"entries":[],"water":0,"mood":""}');
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function render(){
  $('#waterCount').textContent = data.water;
  $('#entryCount').textContent = data.entries.length;
  const list = $('#entryList');
  list.innerHTML = '';
  if (!data.entries.length) list.innerHTML = '<li class="empty">Your check-ins will appear here.</li>';
  data.entries.slice().reverse().forEach(entry => {
    const li = document.createElement('li');
    li.textContent = `${entry.time} · ${entry.habit}`;
    list.appendChild(li);
  });
  $$('#moods button').forEach(b => b.classList.toggle('selected', b.dataset.mood === data.mood));
}
$('#habitForm').addEventListener('submit', e => {
  e.preventDefault();
  data.entries.push({habit: $('#habit').value, time: new Date().toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})});
  save(); render();
});
$('#waterPlus').addEventListener('click', () => { data.water++; save(); render(); });
$('#waterMinus').addEventListener('click', () => { data.water = Math.max(0, data.water - 1); save(); render(); });
$$('#moods button').forEach(b => b.addEventListener('click', () => {
  data.mood = b.dataset.mood;
  const messages = {Great:'Wonderful! Keep enjoying the things that help you feel good.',Okay:'That is okay. Small, kind steps are enough for today.',Tired:'Rest is important. Consider a gentle pause and a good night of sleep.',Stressed:'Take a comfortable pause. Try a few slow, easy breaths.'};
  $('#moodMessage').textContent = messages[data.mood];
  save(); render();
}));
$('#resetData').addEventListener('click', () => {
  if (!confirm('Clear the Fit & Feel Plus demo entries saved in this browser?')) return;
  data = {entries:[],water:0,mood:''}; save(); render();
});
render();
