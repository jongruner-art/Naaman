// ── State ──
let currentCode = { html: '', css: '', js: '' };
let isBuilding = false;
let activeCodeFile = 'html';

// ── Predefined app templates ──
const templates = {
  default: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>My App</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',system-ui,sans-serif;background:#f8fafc;color:#0f172a;min-height:100vh}
</style>
</head>
<body>
<div id="app"></div>
<script>
document.getElementById('app').innerHTML = '<h1 style="padding:40px;font-size:2rem;color:#7c3aed">Hello! Describe your app in the chat.</h1>';
<\/script>
</body>
</html>`,
    css: `/* Styles */`,
    js: `// JavaScript`
  },

  dashboard: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Analytics Dashboard</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',system-ui,sans-serif;background:#f1f5f9;color:#0f172a;min-height:100vh}
.sidebar{position:fixed;left:0;top:0;bottom:0;width:220px;background:#1e1b4b;display:flex;flex-direction:column;padding:20px 0}
.logo{padding:0 20px 24px;font-size:18px;font-weight:700;color:#a78bfa;letter-spacing:-.3px}
.nav-item{display:flex;align-items:center;gap:10px;padding:10px 20px;color:rgba(255,255,255,.55);font-size:13.5px;cursor:pointer;transition:.15s}
.nav-item:hover,.nav-item.active{background:rgba(167,139,250,.1);color:#a78bfa}
.nav-item svg{opacity:.7}
.main{margin-left:220px;padding:28px}
.top-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}
.top-bar h1{font-size:22px;font-weight:700;letter-spacing:-.4px}
.top-bar .date{color:#64748b;font-size:13px}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
.card{background:#fff;border-radius:12px;padding:18px 20px;border:1px solid #e2e8f0}
.card .label{font-size:12px;color:#64748b;margin-bottom:8px;font-weight:500;text-transform:uppercase;letter-spacing:.5px}
.card .value{font-size:28px;font-weight:700;letter-spacing:-.5px;color:#0f172a}
.card .change{font-size:12px;margin-top:4px;color:#16a34a;font-weight:500}
.card .change.down{color:#dc2626}
.chart-grid{display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-bottom:16px}
.chart-box{background:#fff;border-radius:12px;padding:20px;border:1px solid #e2e8f0}
.chart-title{font-size:14px;font-weight:600;margin-bottom:16px;color:#0f172a}
.chart-subtitle{font-size:12px;color:#64748b;font-weight:400}
.bar-chart{display:flex;align-items:flex-end;gap:8px;height:140px;padding-top:8px}
.bar-wrap{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px}
.bar{width:100%;background:linear-gradient(to top,#7c3aed,#a78bfa);border-radius:4px 4px 0 0;transition:.3s}
.bar-label{font-size:10px;color:#94a3b8}
.donut-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;height:140px}
.donut{width:100px;height:100px;border-radius:50%;background:conic-gradient(#7c3aed 0 42%,#a78bfa 42% 68%,#c4b5fd 68% 82%,#e2e8f0 82% 100%)}
.donut-legend{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.legend-item{display:flex;align-items:center;gap:4px;font-size:11px;color:#64748b}
.legend-dot{width:7px;height:7px;border-radius:50%}
.table-box{background:#fff;border-radius:12px;padding:20px;border:1px solid #e2e8f0}
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px;padding:0 0 12px}
td{padding:10px 0;border-top:1px solid #f1f5f9;font-size:13px;color:#334155}
.badge{padding:3px 8px;border-radius:20px;font-size:11px;font-weight:500}
.badge.green{background:#dcfce7;color:#16a34a}
.badge.yellow{background:#fef9c3;color:#a16207}
.badge.red{background:#fee2e2;color:#dc2626}
.avatar-list{display:flex}
.av{width:26px;height:26px;border-radius:50%;border:2px solid #fff;margin-right:-6px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#fff}
</style>
</head>
<body>
<nav class="sidebar">
  <div class="logo">⬡ Dashboard</div>
  <div class="nav-item active"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/></svg> Overview</div>
  <div class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Analytics</div>
  <div class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Users</div>
  <div class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Revenue</div>
  <div class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4.93 4.93a10 10 0 0 0 0 14.14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Settings</div>
</nav>
<main class="main">
  <div class="top-bar">
    <h1>Good morning, Alex 👋</h1>
    <span class="date">March 23, 2026</span>
  </div>
  <div class="cards">
    <div class="card"><div class="label">Total Revenue</div><div class="value">$84,230</div><div class="change">↑ 12.5% vs last month</div></div>
    <div class="card"><div class="label">Active Users</div><div class="value">12,847</div><div class="change">↑ 8.2% vs last month</div></div>
    <div class="card"><div class="label">Conversions</div><div class="value">3.6%</div><div class="change down">↓ 1.1% vs last month</div></div>
    <div class="card"><div class="label">Avg. Session</div><div class="value">4m 22s</div><div class="change">↑ 0.8% vs last month</div></div>
  </div>
  <div class="chart-grid">
    <div class="chart-box">
      <div class="chart-title">Revenue Over Time <span class="chart-subtitle">— Last 7 months</span></div>
      <div class="bar-chart" id="barChart"></div>
    </div>
    <div class="chart-box">
      <div class="chart-title">Traffic Sources</div>
      <div class="donut-wrap">
        <div class="donut"></div>
        <div class="donut-legend">
          <div class="legend-item"><div class="legend-dot" style="background:#7c3aed"></div>Organic 42%</div>
          <div class="legend-item"><div class="legend-dot" style="background:#a78bfa"></div>Paid 26%</div>
          <div class="legend-item"><div class="legend-dot" style="background:#c4b5fd"></div>Social 14%</div>
          <div class="legend-item"><div class="legend-dot" style="background:#e2e8f0"></div>Other 18%</div>
        </div>
      </div>
    </div>
  </div>
  <div class="table-box">
    <div class="chart-title" style="margin-bottom:16px">Recent Orders</div>
    <table>
      <thead><tr><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th><th>Team</th></tr></thead>
      <tbody>
        <tr><td>Sarah Johnson</td><td>Pro Plan</td><td>$299/mo</td><td><span class="badge green">Active</span></td><td><div class="avatar-list"><div class="av" style="background:#7c3aed">S</div><div class="av" style="background:#0ea5e9">M</div></div></td></tr>
        <tr><td>Marcus Chen</td><td>Enterprise</td><td>$999/mo</td><td><span class="badge green">Active</span></td><td><div class="avatar-list"><div class="av" style="background:#16a34a">J</div></div></td></tr>
        <tr><td>Priya Patel</td><td>Starter</td><td>$49/mo</td><td><span class="badge yellow">Trial</span></td><td><div class="avatar-list"><div class="av" style="background:#dc2626">A</div></div></td></tr>
        <tr><td>Tom Williams</td><td>Pro Plan</td><td>$299/mo</td><td><span class="badge red">Churned</span></td><td><div class="avatar-list"><div class="av" style="background:#d97706">R</div></div></td></tr>
      </tbody>
    </table>
  </div>
</main>
<script>
const bars = [{v:60,l:'Sep'},{v:75,l:'Oct'},{v:55,l:'Nov'},{v:88,l:'Dec'},{v:70,l:'Jan'},{v:95,l:'Feb'},{v:82,l:'Mar'}];
const bc = document.getElementById('barChart');
bars.forEach(b => {
  bc.innerHTML += \`<div class="bar-wrap"><div class="bar" style="height:\${b.v}%"></div><div class="bar-label">\${b.l}</div></div>\`;
});
<\/script>
</body>
</html>`,
    css: `/* Dashboard styles are inline */`,
    js: `// Dashboard logic is inline`
  },

  ecommerce: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>ShopFlow</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',system-ui,sans-serif;background:#fff;color:#111827}
nav{display:flex;align-items:center;justify-content:space-between;padding:16px 48px;border-bottom:1px solid #f3f4f6;position:sticky;top:0;background:#fff;z-index:10}
.brand{font-size:20px;font-weight:800;letter-spacing:-.5px;color:#7c3aed}
.nav-links{display:flex;gap:24px;font-size:14px;color:#6b7280}
.nav-links a{cursor:pointer;transition:.15s}
.nav-links a:hover{color:#111827}
.nav-actions{display:flex;align-items:center;gap:12px}
.cart-btn{position:relative;padding:8px 16px;background:#7c3aed;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit}
.hero{padding:80px 48px;background:linear-gradient(135deg,#faf5ff,#eff6ff);text-align:center}
.hero h1{font-size:52px;font-weight:800;letter-spacing:-1.5px;margin-bottom:16px;background:linear-gradient(135deg,#7c3aed,#2563eb);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p{font-size:18px;color:#6b7280;max-width:520px;margin:0 auto 32px;line-height:1.6}
.hero-btns{display:flex;gap:12px;justify-content:center}
.btn-primary{padding:12px 28px;background:#7c3aed;color:#fff;border:none;border-radius:10px;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit;transition:.15s}
.btn-primary:hover{background:#6d28d9;transform:translateY(-1px)}
.btn-secondary{padding:12px 28px;background:#fff;color:#374151;border:1px solid #e5e7eb;border-radius:10px;font-size:15px;font-weight:500;cursor:pointer;font-family:inherit}
.section{padding:48px}
.section-title{font-size:22px;font-weight:700;margin-bottom:24px;letter-spacing:-.3px}
.products{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.product-card{border:1px solid #f3f4f6;border-radius:14px;overflow:hidden;cursor:pointer;transition:.2s}
.product-card:hover{box-shadow:0 8px 24px rgba(0,0,0,.08);transform:translateY(-2px)}
.product-img{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:56px;background:#f9fafb}
.product-info{padding:14px 16px}
.product-name{font-size:14px;font-weight:600;margin-bottom:4px}
.product-price{font-size:16px;font-weight:700;color:#7c3aed}
.product-meta{display:flex;align-items:center;justify-content:space-between;margin-top:10px}
.stars{color:#f59e0b;font-size:12px}
.add-btn{padding:6px 12px;background:#7c3aed;color:#fff;border:none;border-radius:6px;font-size:12px;cursor:pointer;font-family:inherit}
</style>
</head>
<body>
<nav>
  <div class="brand">ShopFlow</div>
  <div class="nav-links"><a>New</a><a>Women</a><a>Men</a><a>Sale</a></div>
  <div class="nav-actions"><span style="font-size:13px;color:#6b7280">Sign In</span><button class="cart-btn">🛒 Cart (0)</button></div>
</nav>
<div class="hero">
  <h1>Style Meets<br/>Simplicity</h1>
  <p>Discover our curated collection of modern essentials. Free shipping on orders over $50.</p>
  <div class="hero-btns"><button class="btn-primary">Shop Now</button><button class="btn-secondary">View Lookbook</button></div>
</div>
<div class="section">
  <div class="section-title">Featured Products</div>
  <div class="products" id="products"></div>
</div>
<script>
const items = [
  {emoji:'👟',name:'Cloud Runners',price:'$129',stars:'★★★★★',reviews:'2.4k'},
  {emoji:'🧥',name:'Urban Parka',price:'$289',stars:'★★★★☆',reviews:'891'},
  {emoji:'👜',name:'Minimal Tote',price:'$79',stars:'★★★★★',reviews:'3.1k'},
  {emoji:'🕶️',name:'Retro Shades',price:'$59',stars:'★★★★☆',reviews:'564'},
  {emoji:'🧤',name:'Wool Gloves',price:'$39',stars:'★★★★★',reviews:'1.2k'},
  {emoji:'👒',name:'Bucket Hat',price:'$45',stars:'★★★☆☆',reviews:'302'},
  {emoji:'👚',name:'Basic Tee',price:'$29',stars:'★★★★★',reviews:'5.6k'},
  {emoji:'🩱',name:'Swim Top',price:'$55',stars:'★★★★☆',reviews:'748'},
];
document.getElementById('products').innerHTML = items.map(i =>
  \`<div class="product-card">
    <div class="product-img">\${i.emoji}</div>
    <div class="product-info">
      <div class="product-name">\${i.name}</div>
      <div class="product-price">\${i.price}</div>
      <div class="product-meta"><span class="stars">\${i.stars} (\${i.reviews})</span><button class="add-btn">Add</button></div>
    </div>
  </div>\`
).join('');
<\/script>
</body>
</html>`,
    css: `/* E-commerce styles are inline */`,
    js: `// E-commerce logic is inline`
  },

  todo: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Taskly</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',system-ui,sans-serif;background:#f8fafc;color:#0f172a;min-height:100vh;display:flex;flex-direction:column}
header{background:#fff;border-bottom:1px solid #e2e8f0;padding:16px 24px;display:flex;align-items:center;justify-content:space-between}
.logo{font-size:18px;font-weight:700;color:#7c3aed;letter-spacing:-.3px}
.stats{display:flex;gap:16px;font-size:13px;color:#64748b}
.stat strong{color:#0f172a}
.container{max-width:680px;margin:0 auto;padding:32px 24px;width:100%}
.add-form{background:#fff;border-radius:12px;border:1px solid #e2e8f0;padding:16px;margin-bottom:24px;display:flex;gap:10px;align-items:center}
.add-form input{flex:1;border:none;outline:none;font-family:inherit;font-size:14px;color:#0f172a;background:transparent}
.add-form input::placeholder{color:#94a3b8}
.add-btn{padding:8px 16px;background:#7c3aed;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;white-space:nowrap}
.filter-row{display:flex;gap:8px;margin-bottom:20px}
.filter-btn{padding:6px 14px;border:1px solid #e2e8f0;border-radius:20px;background:#fff;color:#64748b;font-size:13px;cursor:pointer;font-family:inherit;transition:.15s}
.filter-btn.active,.filter-btn:hover{background:#7c3aed;border-color:#7c3aed;color:#fff}
.section-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:#94a3b8;margin-bottom:10px;padding-left:4px}
.tasks{display:flex;flex-direction:column;gap:6px;margin-bottom:20px}
.task{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:13px 16px;display:flex;align-items:center;gap:12px;cursor:pointer;transition:all .15s;animation:fadeIn .2s ease}
.task:hover{border-color:#c4b5fd;box-shadow:0 2px 8px rgba(124,58,237,.08)}
.task.done{opacity:.6}
.task.done .task-text{text-decoration:line-through;color:#94a3b8}
.check{width:20px;height:20px;border-radius:50%;border:2px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:.15s}
.task.done .check{background:#7c3aed;border-color:#7c3aed;color:#fff;font-size:11px}
.task-text{flex:1;font-size:14px;color:#334155}
.task-meta{display:flex;align-items:center;gap:8px}
.priority{padding:2px 8px;border-radius:20px;font-size:11px;font-weight:500}
.high{background:#fee2e2;color:#dc2626}
.medium{background:#fef9c3;color:#a16207}
.low{background:#dcfce7;color:#16a34a}
.del-btn{opacity:0;width:24px;height:24px;border:none;border-radius:6px;background:#fee2e2;color:#dc2626;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;transition:.15s}
.task:hover .del-btn{opacity:1}
@keyframes fadeIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
</style>
</head>
<body>
<header>
  <div class="logo">✓ Taskly</div>
  <div class="stats"><span><strong id="total">0</strong> tasks</span><span><strong id="done">0</strong> done</span></div>
</header>
<div class="container">
  <div class="add-form">
    <input id="newTask" placeholder="Add a new task..." onkeydown="if(event.key==='Enter')addTask()"/>
    <button class="add-btn" onclick="addTask()">+ Add Task</button>
  </div>
  <div class="filter-row">
    <button class="filter-btn active" onclick="filter(this,'all')">All</button>
    <button class="filter-btn" onclick="filter(this,'active')">Active</button>
    <button class="filter-btn" onclick="filter(this,'done')">Completed</button>
  </div>
  <div class="section-label">Today</div>
  <div class="tasks" id="tasks"></div>
</div>
<script>
let tasks=[
  {id:1,text:'Review Q1 analytics report',done:false,priority:'high'},
  {id:2,text:'Schedule team standup for Monday',done:false,priority:'medium'},
  {id:3,text:'Update landing page copy',done:true,priority:'low'},
  {id:4,text:'Send invoice to client',done:false,priority:'high'},
  {id:5,text:'Review pull requests',done:false,priority:'medium'},
];
let f='all';
function render(){
  const filtered=tasks.filter(t=>f==='all'?true:f==='done'?t.done:!t.done);
  document.getElementById('tasks').innerHTML=filtered.map(t=>\`
    <div class="task \${t.done?'done':''}" onclick="toggle(\${t.id})">
      <div class="check">\${t.done?'✓':''}</div>
      <div class="task-text">\${t.text}</div>
      <div class="task-meta">
        <span class="priority \${t.priority}">\${t.priority}</span>
        <button class="del-btn" onclick="del(event,\${t.id})">×</button>
      </div>
    </div>\`).join('');
  document.getElementById('total').textContent=tasks.length;
  document.getElementById('done').textContent=tasks.filter(t=>t.done).length;
}
function toggle(id){const t=tasks.find(t=>t.id===id);if(t)t.done=!t.done;render();}
function del(e,id){e.stopPropagation();tasks=tasks.filter(t=>t.id!==id);render();}
function addTask(){
  const v=document.getElementById('newTask').value.trim();
  if(!v)return;
  tasks.unshift({id:Date.now(),text:v,done:false,priority:'medium'});
  document.getElementById('newTask').value='';render();
}
function filter(btn,val){f=val;document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');render();}
render();
<\/script>
</body>
</html>`,
    css: `/* Task app styles are inline */`,
    js: `// Task app logic is inline`
  },

  portfolio: {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Alex Rivera — Designer</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',system-ui,sans-serif;background:#fff;color:#111827}
nav{display:flex;align-items:center;justify-content:space-between;padding:20px 60px;position:fixed;top:0;width:100%;background:rgba(255,255,255,.9);backdrop-filter:blur(12px);z-index:10;border-bottom:1px solid rgba(0,0,0,.05)}
.brand{font-size:16px;font-weight:700;letter-spacing:-.3px}
.nav-links{display:flex;gap:28px;font-size:14px;color:#6b7280}
.nav-links a{cursor:pointer}
.nav-links a:hover{color:#111827}
.cta{padding:8px 18px;background:#111827;color:#fff;border:none;border-radius:8px;font-size:13px;cursor:pointer;font-family:inherit}
.hero{padding:140px 60px 80px;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.hero-badge{display:inline-flex;align-items:center;gap:6px;background:#f0fdf4;color:#16a34a;border:1px solid #bbf7d0;border-radius:20px;padding:4px 12px;font-size:12px;font-weight:500;margin-bottom:20px}
.hero h1{font-size:52px;font-weight:800;letter-spacing:-1.5px;line-height:1.05;margin-bottom:20px}
.hero h1 span{color:#7c3aed}
.hero p{font-size:16px;color:#6b7280;line-height:1.65;margin-bottom:32px;max-width:440px}
.hero-btns{display:flex;gap:12px}
.btn-dark{padding:12px 24px;background:#111827;color:#fff;border:none;border-radius:10px;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit}
.btn-outline{padding:12px 24px;background:#fff;color:#374151;border:1px solid #e5e7eb;border-radius:10px;font-size:14px;cursor:pointer;font-family:inherit}
.hero-art{border-radius:24px;overflow:hidden;background:linear-gradient(135deg,#ede9fe,#dbeafe);height:400px;display:flex;align-items:center;justify-content:center;font-size:80px}
.section{padding:64px 60px}
.section-header{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:32px}
.section-header h2{font-size:28px;font-weight:700;letter-spacing:-.5px}
.section-header a{font-size:13px;color:#7c3aed;cursor:pointer}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.project-card{border-radius:16px;overflow:hidden;cursor:pointer;transition:.2s}
.project-card:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(0,0,0,.1)}
.project-img{height:220px;display:flex;align-items:center;justify-content:center;font-size:64px}
.project-info{padding:18px}
.project-tag{font-size:11px;font-weight:600;color:#7c3aed;text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px}
.project-info h3{font-size:16px;font-weight:600;margin-bottom:6px;letter-spacing:-.2px}
.project-info p{font-size:13px;color:#6b7280;line-height:1.5}
.skills-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.skill{padding:8px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:20px;font-size:13px;color:#374151}
</style>
</head>
<body>
<nav>
  <div class="brand">Alex Rivera</div>
  <div class="nav-links"><a>Work</a><a>About</a><a>Blog</a><a>Contact</a></div>
  <button class="cta">Hire Me</button>
</nav>
<div class="hero">
  <div>
    <div class="hero-badge">🟢 Available for work</div>
    <h1>I design <span>products</span> people love</h1>
    <p>Senior product designer specializing in design systems, SaaS products, and brand identity. 8+ years helping startups ship faster.</p>
    <div class="hero-btns"><button class="btn-dark">View My Work</button><button class="btn-outline">Download CV</button></div>
  </div>
  <div class="hero-art">🎨</div>
</div>
<div class="section" style="background:#f8fafc">
  <div class="section-header"><h2>Selected Work</h2><a>View all projects →</a></div>
  <div class="grid-3">
    <div class="project-card">
      <div class="project-img" style="background:linear-gradient(135deg,#ede9fe,#c4b5fd)">📊</div>
      <div class="project-info"><div class="project-tag">SaaS • Product Design</div><h3>Analytix Dashboard</h3><p>End-to-end redesign of a B2B analytics platform used by 50k+ teams.</p></div>
    </div>
    <div class="project-card">
      <div class="project-img" style="background:linear-gradient(135deg,#dbeafe,#bfdbfe)">🛍️</div>
      <div class="project-info"><div class="project-tag">E-commerce • Branding</div><h3>Bloom Commerce</h3><p>Brand identity & full design system for a DTC fashion brand.</p></div>
    </div>
    <div class="project-card">
      <div class="project-img" style="background:linear-gradient(135deg,#dcfce7,#bbf7d0)">📱</div>
      <div class="project-info"><div class="project-tag">Mobile • iOS</div><h3>FitTrack App</h3><p>Fitness tracking app with 200k+ downloads on the App Store.</p></div>
    </div>
  </div>
</div>
<div class="section">
  <h2 style="font-size:24px;font-weight:700;letter-spacing:-.4px;margin-bottom:8px">Skills & Tools</h2>
  <p style="color:#6b7280;font-size:14px">Technologies and tools I use every day</p>
  <div class="skills-row">
    <span class="skill">Figma</span><span class="skill">Framer</span><span class="skill">React</span><span class="skill">Tailwind CSS</span><span class="skill">Design Systems</span><span class="skill">User Research</span><span class="skill">Prototyping</span><span class="skill">Motion Design</span><span class="skill">Webflow</span>
  </div>
</div>
</body>
</html>`,
    css: `/* Portfolio styles are inline */`,
    js: `// Portfolio logic is inline`
  }
};

// ── Message handling ──
function getTemplateForPrompt(prompt) {
  const p = prompt.toLowerCase();
  if (p.includes('dashboard') || p.includes('analytics') || p.includes('saas')) return 'dashboard';
  if (p.includes('ecommerce') || p.includes('e-commerce') || p.includes('shop') || p.includes('store') || p.includes('landing')) return 'ecommerce';
  if (p.includes('task') || p.includes('todo') || p.includes('to-do') || p.includes('to do')) return 'todo';
  if (p.includes('portfolio') || p.includes('personal') || p.includes('designer') || p.includes('developer')) return 'portfolio';
  return 'dashboard';
}

function addMessage(role, content, isThinking = false) {
  const msgs = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  if (role === 'assistant') {
    avatar.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  } else {
    avatar.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/></svg>`;
  }

  const msgContent = document.createElement('div');
  msgContent.className = 'msg-content';

  if (isThinking) {
    msgContent.innerHTML = `<div class="thinking"><span></span><span></span><span></span></div>`;
    div.id = 'thinkingMsg';
  } else if (role === 'user') {
    msgContent.innerHTML = `<p>${escapeHtml(content)}</p>`;
  } else {
    msgContent.innerHTML = `<p>${content}</p>`;
  }

  if (role === 'user') {
    div.appendChild(msgContent);
    div.appendChild(avatar);
  } else {
    div.appendChild(avatar);
    div.appendChild(msgContent);
  }

  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function addBuildStatus(steps) {
  const msgs = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'message assistant';
  div.id = 'buildStatusMsg';

  div.innerHTML = `
    <div class="msg-avatar">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <div class="msg-content">
      <div class="build-status" id="buildStatusContent">
        ${steps.map((s, i) => `
          <div class="status-line" id="step-${i}">
            <div class="status-dot ${i === 0 ? 'spinning' : 'pending'}"></div>
            <span>${s}</span>
          </div>`).join('')}
      </div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

async function animateBuildSteps(steps, delay = 600) {
  for (let i = 0; i < steps.length; i++) {
    await sleep(delay);
    const stepEl = document.getElementById(`step-${i}`);
    if (stepEl) {
      stepEl.querySelector('.status-dot').className = 'status-dot done';
    }
    if (i + 1 < steps.length) {
      const nextEl = document.getElementById(`step-${i + 1}`);
      if (nextEl) {
        nextEl.querySelector('.status-dot').className = 'status-dot spinning';
      }
    }
  }
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

async function sendMessage() {
  if (isBuilding) return;
  const input = document.getElementById('promptInput');
  const prompt = input.value.trim();
  if (!prompt) return;

  isBuilding = true;
  input.value = '';
  autoResize(input);
  document.getElementById('sendBtn').disabled = true;

  addMessage('user', prompt);
  await sleep(400);

  const templateKey = getTemplateForPrompt(prompt);
  const steps = [
    'Analyzing your requirements...',
    'Designing layout & structure...',
    'Writing HTML & CSS...',
    'Adding interactivity...',
    'Optimizing & testing...',
  ];

  addBuildStatus(steps);
  animateBuildSteps(steps, 500);

  await sleep(steps.length * 500 + 400);

  // Remove build status, show done message
  const statusMsg = document.getElementById('buildStatusMsg');
  if (statusMsg) statusMsg.remove();

  currentCode = { ...templates[templateKey] };
  renderPreview();
  hideEmptyState();

  addMessage('assistant', `Done! I've built your <strong>${getAppName(templateKey)}</strong>. You can see it in the preview on the right. Try asking me to make changes like <em>"change the color scheme"</em> or <em>"add a dark mode toggle"</em>.`);

  isBuilding = false;
  document.getElementById('sendBtn').disabled = false;
}

function getAppName(key) {
  const names = { dashboard: 'Analytics Dashboard', ecommerce: 'E-commerce Store', todo: 'Task Manager', portfolio: 'Portfolio Site' };
  return names[key] || 'App';
}

function renderPreview() {
  const frame = document.getElementById('previewFrame');
  frame.srcdoc = currentCode.html;
  updateCodeView();
}

function hideEmptyState() {
  document.getElementById('emptyState').classList.add('hidden');
  document.getElementById('previewFrame').parentElement.style.display = '';
}

function updateCodeView() {
  const content = document.getElementById('codeContent');
  const code = activeCodeFile === 'html' ? currentCode.html
             : activeCodeFile === 'css' ? currentCode.css
             : currentCode.js;
  content.textContent = code;
}

function usePrompt(btn) {
  document.getElementById('promptInput').value = btn.textContent;
  sendMessage();
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
}

function selectFile(el, type) {
  document.querySelectorAll('.file-item').forEach(f => f.classList.remove('active'));
  el.classList.add('active');
  activeCodeFile = type;
  updateCodeView();
}

function openInNewTab() {
  if (!currentCode.html) return;
  const blob = new Blob([currentCode.html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');
}

// ── Tabs ──
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

document.querySelectorAll('.ptab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const isCode = tab.dataset.ptab === 'code';
    document.getElementById('previewFrame').parentElement.classList.toggle('hidden', isCode && !document.getElementById('emptyState').classList.contains('hidden') ? false : isCode);
    document.getElementById('codeView').classList.toggle('hidden', !isCode);
    if (isCode) updateCodeView();
  });
});

// ── Device switcher ──
document.querySelectorAll('.device-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.device-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const fw = document.getElementById('frameWrapper');
    fw.className = 'preview-frame-wrapper';
    if (btn.dataset.device !== 'desktop') fw.classList.add(btn.dataset.device);
  });
});

// ── Resize handle ──
const handle = document.getElementById('resizeHandle');
const chatPanel = document.getElementById('chatPanel');
let isResizing = false;

handle.addEventListener('mousedown', e => {
  isResizing = true;
  handle.classList.add('dragging');
  document.body.style.userSelect = 'none';
  document.body.style.cursor = 'col-resize';
});

document.addEventListener('mousemove', e => {
  if (!isResizing) return;
  const newWidth = Math.max(280, Math.min(560, e.clientX));
  chatPanel.style.width = newWidth + 'px';
});

document.addEventListener('mouseup', () => {
  isResizing = false;
  handle.classList.remove('dragging');
  document.body.style.userSelect = '';
  document.body.style.cursor = '';
});

// ── Refresh button ──
document.getElementById('refreshBtn').addEventListener('click', () => {
  if (currentCode.html) renderPreview();
});

// ── Toggle preview (mobile) ──
document.getElementById('togglePreview').addEventListener('click', () => {
  const preview = document.getElementById('previewPanel');
  const chat = document.getElementById('chatPanel');
  if (preview.style.display === 'none') {
    preview.style.display = '';
    chat.style.display = '';
  } else {
    if (window.innerWidth < 768) {
      preview.style.display = 'none';
    }
  }
});

// ── Init: show empty state ──
document.getElementById('previewFrame').parentElement.style.display = 'none';
