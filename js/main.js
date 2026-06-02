/* ====== DATA ====== */
const TEAMS = [
  { name:'Spirit',       region:'Evropa',        seed:'Seed 1', clr:'#2bd4b8', logo:'SP',  roster:['donk','sh1ro','magixx','zont1x','chopper'] },
  { name:'NAVI',         region:'Evropa',        seed:'Seed 2', clr:'#ffd400', logo:'NA',  roster:['w0nderful','b1t','jL','iM','Aleksib'] },
  { name:'Vitality',     region:'Evropa',        seed:'Seed 3', clr:'#ffe000', logo:'VIT', roster:['ZywOo','apEX','flameZ','mezii','ropz'] },
  { name:'FaZe',         region:'Evropa',        seed:'Seed 4', clr:'#e03a3a', logo:'FZ',  roster:['karrigan','rain','frozen','broky','ropz'] },
  { name:'MOUZ',         region:'Evropa',        seed:'Seed 5', clr:'#e2001a', logo:'MZ',  roster:['Brollan','torzsi','xertioN','Jimpphat','Spinx'] },
  { name:'G2',           region:'Evropa',        seed:'Seed 6', clr:'#ee3a3a', logo:'G2',  roster:['NiKo','huNter-','m0NESY','Snax','HooXi'] },
  { name:'The MongolZ',  region:'Asie',          seed:'Seed 7', clr:'#3a7bff', logo:'MGZ', roster:['bLitz','Senzu','Techno','mzinho','910'] },
  { name:'FURIA',        region:'Amerika',       seed:'Seed 8', clr:'#000000', logo:'FUR', roster:['FalleN','yuurih','KSCERATO','molodoy','YEKINDAR'] },
];

const SCHEDULE = [
  { day:'21.6.', date:'Čtvrtfinále', time:'14:00', a:'Spirit',      b:'FURIA',       sa:2, sb:0, status:'done' },
  { day:'21.6.', date:'Čtvrtfinále', time:'17:30', a:'NAVI',        b:'The MongolZ', sa:2, sb:1, status:'done' },
  { day:'22.6.', date:'Čtvrtfinále', time:'14:00', a:'Vitality',    b:'G2',          sa:1, sb:1, status:'live' },
  { day:'22.6.', date:'Čtvrtfinále', time:'17:30', a:'FaZe',        b:'MOUZ',        sa:0, sb:0, status:'up' },
  { day:'24.6.', date:'Semifinále',  time:'15:00', a:'Spirit',      b:'NAVI',        sa:0, sb:0, status:'up' },
  { day:'24.6.', date:'Semifinále',  time:'18:30', a:'Vitality',    b:'FaZe',        sa:0, sb:0, status:'up' },
  { day:'26.6.', date:'Velké finále',time:'18:00', a:'TBD',         b:'TBD',         sa:0, sb:0, status:'up', final:true },
];

const STANDINGS = [
  { rank:1, name:'TBD',     clr:'#888', prize:'$500 000', note:'Šampion',        cls:'gold' },
  { rank:2, name:'TBD',     clr:'#888', prize:'$170 000', note:'Finalista',      cls:'silver' },
  { rank:3, name:'TBD',     clr:'#888', prize:'$80 000',  note:'3.–4. místo',    cls:'bronze' },
  { rank:4, name:'TBD',     clr:'#888', prize:'$80 000',  note:'3.–4. místo' },
  { rank:5, name:'FURIA',   clr:'#000', prize:'$45 000',  note:'Čtvrtfinále' },
  { rank:6, name:'The MongolZ', clr:'#3a7bff', prize:'$45 000', note:'Čtvrtfinále' },
  { rank:7, name:'G2',      clr:'#ee3a3a', prize:'$45 000', note:'Čtvrtfinále' },
  { rank:8, name:'MOUZ',    clr:'#e2001a', prize:'$45 000', note:'Čtvrtfinále' },
];

/* ====== RENDER: TEAMS ====== */
document.getElementById('teamsGrid').innerHTML = TEAMS.map(t => `
  <article class="team" style="--clr:${t.clr}">
    <div class="team__logo">${t.logo}</div>
    <div class="team__name">${t.name}</div>
    <div class="team__region">${t.region} · <span class="team__seed">${t.seed}</span></div>
    <div class="team__roster">${t.roster.map(p=>`<span>${p}</span>`).join('')}</div>
  </article>
`).join('');

/* ====== RENDER: SCHEDULE ====== */
const badge = s => ({
  live:`<span class="match__badge live"><span class="live-dot"></span>ŽIVĚ</span>`,
  done:`<span class="match__badge done">Odehráno</span>`,
  up:`<span class="match__badge up">Nadcházející</span>`,
}[s]);

document.getElementById('scheduleList').innerHTML = SCHEDULE.map(m => {
  const ca = m.status==='done' ? (m.sa>m.sb?'w':'l') : '';
  const cb = m.status==='done' ? (m.sb>m.sa?'w':'l') : '';
  const showScore = m.status!=='up';
  return `
  <div class="match"${m.final?' style="border-color:rgba(255,176,0,.5)"':''}>
    <div class="match__time">
      <span class="d">${m.day}</span>
      <span class="t">${m.date} · ${m.time}</span>
    </div>
    <div class="match__teams">
      <span class="${ca}">${m.a}</span>
      ${showScore ? `<span class="score">${m.sa} : ${m.sb}</span>` : `<span class="vs">vs</span>`}
      <span class="${cb}">${m.b}</span>
    </div>
    ${badge(m.status)}
  </div>`;
}).join('');

/* ====== RENDER: BRACKET ====== */
const brow = (team, score, win) =>
  `<div class="brow ${win===null?'':win?'win':'lose'}"><span class="bteam">${team}</span><span class="bscore">${score}</span></div>`;
const bmatch = (t1,s1,t2,s2) => {
  let w1=null,w2=null;
  if(s1!=='-'&&s2!=='-'){ w1=s1>s2; w2=s2>s1; }
  return `<div class="bmatch">${brow(t1,s1,w1)}${brow(t2,s2,w2)}</div>`;
};

document.getElementById('bracket').innerHTML = `
  <div class="round">
    <div class="round__title">Čtvrtfinále</div>
    ${bmatch('Spirit',2,'FURIA',0)}
    ${bmatch('NAVI',2,'The MongolZ',1)}
    ${bmatch('Vitality','-','G2','-')}
    ${bmatch('FaZe','-','MOUZ','-')}
  </div>
  <div class="round">
    <div class="round__title">Semifinále</div>
    ${bmatch('Spirit','-','NAVI','-')}
    ${bmatch('TBD','-','TBD','-')}
  </div>
  <div class="round round--final">
    <div class="round__title">Velké finále · Bo5</div>
    ${bmatch('TBD','-','TBD','-')}
  </div>
`;

/* ====== RENDER: STANDINGS ====== */
document.querySelector('#standingsTable tbody').innerHTML = STANDINGS.map(s => `
  <tr class="${s.cls||''}">
    <td class="rank">${s.rank}</td>
    <td class="tname"><span class="tdot" style="background:${s.clr}"></span>${s.name} <span style="color:var(--muted);font-weight:400;font-size:13px">· ${s.note}</span></td>
    <td>${s.note}</td>
    <td class="prize">${s.prize}</td>
  </tr>
`).join('');

/* ====== COUNTDOWN ====== */
// Cíl: další nadcházející zápas (čtvrtfinále Vitality vs G2 už běží — odpočet do finále)
const target = new Date('2026-06-26T18:00:00+02:00').getTime();
const pad = n => String(n).padStart(2,'0');
function tick(){
  const diff = target - Date.now();
  if(diff <= 0){ ['d','h','m','s'].forEach(x=>document.getElementById('cd-'+x).textContent='00'); return; }
  const d = Math.floor(diff/86400000);
  const h = Math.floor(diff%86400000/3600000);
  const m = Math.floor(diff%3600000/60000);
  const s = Math.floor(diff%60000/1000);
  document.getElementById('cd-d').textContent = pad(d);
  document.getElementById('cd-h').textContent = pad(h);
  document.getElementById('cd-m').textContent = pad(m);
  document.getElementById('cd-s').textContent = pad(s);
}
tick(); setInterval(tick,1000);

/* ====== MOBILE NAV ====== */
const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.addEventListener('click', ()=> links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> links.classList.remove('open')));
