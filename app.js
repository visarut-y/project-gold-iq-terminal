document.querySelectorAll('.tab').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

function badge(text, status){
  const cls = status==='red'?'bred':status==='green'?'bgreen':'borange';
  return `<span class="badge ${cls}">${text}</span>`;
}
function renderWatchlist(){
  const rows = DATA.watchlist.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${badge(r[2],r[3])}</td></tr>`).join('');
  document.getElementById('watchlistTable').innerHTML = `<tr><th>Indicator</th><th>Latest</th><th>Status</th></tr>${rows}`;
}
function renderCurveTable(){
  document.getElementById('curveTable').innerHTML = `<tr><th>Metric</th><th>Value</th></tr>` + DATA.curve.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
}
function renderAuction(){
  const rows = DATA.auctions.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${badge(r[5],r[6])}</td></tr>`).join('');
  document.getElementById('auctionTable').innerHTML = `<tr><th>Tenor</th><th>High Yield</th><th>BTC</th><th>Indirect</th><th>Dealer</th><th>Read</th></tr>${rows}`;
}
function renderChart(){
  const svg = document.getElementById('curveChart');
  svg.innerHTML = `
    <line x1="70" y1="290" x2="710" y2="290" class="axis"/>
    <line x1="70" y1="40" x2="70" y2="290" class="axis"/>
    <line x1="70" y1="230" x2="710" y2="230" class="gridline"/>
    <line x1="70" y1="170" x2="710" y2="170" class="gridline"/>
    <line x1="70" y1="110" x2="710" y2="110" class="gridline"/>
    <path d="M 200 172 L 590 74" class="curve"/>
    <circle cx="200" cy="172" r="9" class="point"><title>US10Y 4.55%</title></circle>
    <circle cx="590" cy="74" r="9" class="point"><title>US30Y 5.03%</title></circle>
    <text x="200" y="320" text-anchor="middle" fill="#607084">10Y</text>
    <text x="590" y="320" text-anchor="middle" fill="#607084">30Y</text>
    <text x="200" y="154" text-anchor="middle" fill="#081f3d" font-weight="900">4.55%</text>
    <text x="590" y="56" text-anchor="middle" fill="#c53030" font-weight="900">5.03%</text>
    <text x="380" y="28" text-anchor="middle" fill="#c53030" font-size="16" font-weight="900">Long-End Duration Stress: +48 bps</text>
  `;
}
renderWatchlist(); renderCurveTable(); renderAuction(); renderChart();
