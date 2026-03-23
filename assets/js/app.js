const views = ['dashboard','schedule','fitness','nutrition','academic','learning','spending'];
const viewLabels = {
  dashboard:'Dashboard', schedule:'Schedule', fitness:'Fitness',
  nutrition:'Nutrition', academic:'Academic', learning:'Learning Board', spending:'Spending'
};

function switchView(v) {
  views.forEach(id => {
    const el = document.getElementById('view-' + id);
    const ni = document.querySelector('.nav-item[onclick="switchView(\'' + id + '\')"]');
    if (el) el.classList.toggle('active', id === v);
    if (ni) ni.classList.toggle('active', id === v);
  });
  document.getElementById('view-label').textContent = viewLabels[v] || v;
}

function logSpend() {
  const desc = document.getElementById('spend-desc').value.trim();
  const amt = parseFloat(document.getElementById('spend-amt').value);
  const cat = document.getElementById('spend-cat').value;
  if (!desc || isNaN(amt) || amt <= 0) {
    document.getElementById('spend-log-msg').textContent = 'Please fill in description and amount.';
    return;
  }
  const row = document.createElement('div');
  row.className = 'spend-row';
  row.innerHTML = `
    <div class="spend-icon" style="background:rgba(45,212,191,0.12)">◈</div>
    <div class="spend-info"><div class="spend-name">${desc}</div><div class="spend-cat">${cat} · Today</div></div>
    <div class="spend-amount neg">−JD ${amt.toFixed(2)}</div>
  `;
  document.getElementById('transactions').prepend(row);
  document.getElementById('spend-desc').value = '';
  document.getElementById('spend-amt').value = '';
  document.getElementById('spend-log-msg').textContent = '✓ Logged: ' + desc;
  setTimeout(() => document.getElementById('spend-log-msg').textContent = '', 3000);
}

function showQuickAdd() {
  alert('Quick add: In a full build, this opens a modal to log a workout, meal, transaction, or learning task in one tap.');
}
