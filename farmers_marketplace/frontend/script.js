let CURRENT_USER = null;
let PRODUCE = [];
let PUBLIC_KEY = "";

const API = "http://127.0.0.1:5000";

function showSection(id){
  for (const el of document.querySelectorAll('main > section')) el.classList.add('hidden');
  document.getElementById(id).classList.remove('hidden');
}

async function getPublicKey(){
  const res = await fetch(`${API}/public_key`);
  const data = await res.json();
  PUBLIC_KEY = data.public_key || "";
}

async function login(){
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const res = await fetch(`${API}/login`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({username, password})
  });
  const data = await res.json();
  if (data.status === 'success') {
    CURRENT_USER = data.user;
    document.getElementById('whoami').textContent = `Logged in as ${CURRENT_USER.username} (${CURRENT_USER.role})`;
    showSection('market');
    await loadProduce();
  } else {
    alert('Invalid credentials');
  }
}

async function loadProduce(){
  const res = await fetch(`${API}/produce`);
  PRODUCE = await res.json();
  renderList();
}

function renderList(){
  const q = (document.getElementById('search').value || '').toLowerCase();
  const ul = document.getElementById('produceList');
  ul.innerHTML = "";
  PRODUCE.filter(p => p.name.toLowerCase().includes(q)).forEach(p => {
    const li = document.createElement('li');
    li.className = 'item';
    li.innerHTML = `
      <div>
        <strong>${p.name}</strong> — ${p.quantity} — $${Number(p.price).toFixed(2)}
        <div class="muted">by ${p.farmer}</div>
      </div>
      <div>
        ${p.is_premium ? '<span class="badge">Premium</span>' : `<button onclick="upgrade(${p.id})">Upgrade to Premium</button>`}
      </div>`;
    ul.appendChild(li);
  });
}

async function postProduce(){
  if (!CURRENT_USER || CURRENT_USER.role !== 'farmer') return alert('Login as a farmer to post.');
  const name = document.getElementById('pname').value;
  const quantity = document.getElementById('pqty').value;
  const price = document.getElementById('pprice').value;
  if (!name || !quantity || !price) return alert('Fill all fields');
  const res = await fetch(`${API}/produce`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ name, quantity, price, farmer: CURRENT_USER.username })
  });
  const data = await res.json();
  if (data.status === 'success') {
    document.getElementById('pname').value = '';
    document.getElementById('pqty').value = '';
    document.getElementById('pprice').value = '';
    await loadProduce();
  } else alert('Failed to add produce');
}

function paystackPopup(amount, listingId){
  if (!PUBLIC_KEY) { alert('Missing Paystack public key. Check backend .env.'); return; }
  const handler = PaystackPop.setup({
    key: PUBLIC_KEY,
    email: 'demo@farms.test',
    amount: Math.max(100, Math.floor(Number(amount)*100)),
    currency: 'KES',
    callback: function(response){
      fetch(`${API}/verify_payment`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ reference: response.reference, listing_id: listingId })
      }).then(r => r.json()).then(v => {
        if (v.success) { alert('Listing upgraded to Premium!'); loadProduce(); }
        else { alert('Verification failed'); }
      });
    },
    onClose: function(){ /* closed */ }
  });
  handler.openIframe();
}

function upgrade(id){ paystackPopup(100, id); }

getPublicKey();
showSection('login');
