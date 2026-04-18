// ══════════════════════════════════════
// ROUTEX — Firebase & Shared Utilities
// Team HAKNIM | Folly Technologies
// ══════════════════════════════════════

// ── Firebase Config ──
const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyAfEMavnUimsGAFB3bcQDlJwVZVF3Qglwo",
  authDomain:        "routex-84712.firebaseapp.com",
  projectId:         "routex-84712",
  storageBucket:     "routex-84712.firebasestorage.app",
  messagingSenderId: "19329549711",
  appId:             "1:19329549711:web:460ba6f5b6b56fc9b0b7fa",
  measurementId:     "G-9SSLW8Y54P"
};

// ── Nigerian Plate Patterns ──
const PLATE_PATTERNS = [
  /^[A-Z]{2}\s\d{3}\s[A-Z]{3}$/i,
  /^[A-Z]{3}\s\d{3}\s[A-Z]{2}$/i,
  /^[A-Z]{2}\s\d{3}\s[A-Z]{2}$/i,
  /^[A-Z]{2}\d{3}[A-Z]{2,3}$/i,
];

function isValidNigerianPlate(plate) {
  return PLATE_PATTERNS.some(rx => rx.test(plate.trim().toUpperCase()));
}

// ── Real Lagos Route Data ──
const LAGOS_ROUTES = {
  "oshodi|cms":              { km:14, min:50,  danfo:500,  keke:null, taxi:2500, brt:300  },
  "oshodi|lekki":            { km:35, min:90,  danfo:800,  keke:null, taxi:5000, brt:null },
  "oshodi|ikeja":            { km:8,  min:30,  danfo:300,  keke:200,  taxi:1800, brt:200  },
  "oshodi|yaba":             { km:10, min:35,  danfo:400,  keke:300,  taxi:2000, brt:250  },
  "oshodi|mile 2":           { km:12, min:40,  danfo:400,  keke:null, taxi:2200, brt:null },
  "oshodi|ikorodu":          { km:38, min:110, danfo:900,  keke:null, taxi:6000, brt:500  },
  "oshodi|berger":           { km:16, min:45,  danfo:500,  keke:null, taxi:2800, brt:300  },
  "oshodi|ojota":            { km:14, min:40,  danfo:400,  keke:null, taxi:2200, brt:250  },
  "ikeja|yaba":              { km:12, min:40,  danfo:400,  keke:300,  taxi:2000, brt:250  },
  "ikeja|cms":               { km:20, min:60,  danfo:600,  keke:null, taxi:3500, brt:350  },
  "ikeja|lekki":             { km:38, min:100, danfo:900,  keke:null, taxi:6000, brt:null },
  "ikeja|berger":            { km:9,  min:30,  danfo:300,  keke:200,  taxi:1800, brt:200  },
  "ikeja|ojota":             { km:7,  min:25,  danfo:300,  keke:200,  taxi:1500, brt:200  },
  "ikeja|ikorodu":           { km:40, min:120, danfo:1000, keke:null, taxi:7000, brt:600  },
  "ikeja|agege":             { km:6,  min:20,  danfo:250,  keke:200,  taxi:1500, brt:null },
  "lekki|victoria island":   { km:14, min:45,  danfo:500,  keke:300,  taxi:2500, brt:null },
  "lekki|cms":               { km:22, min:65,  danfo:700,  keke:null, taxi:4000, brt:null },
  "lekki|ajah":              { km:18, min:55,  danfo:600,  keke:400,  taxi:3000, brt:null },
  "victoria island|cms":     { km:8,  min:30,  danfo:400,  keke:300,  taxi:2000, brt:null },
  "victoria island|lekki":   { km:14, min:45,  danfo:500,  keke:300,  taxi:2500, brt:null },
  "yaba|cms":                { km:8,  min:30,  danfo:400,  keke:300,  taxi:1800, brt:250  },
  "yaba|surulere":           { km:5,  min:20,  danfo:250,  keke:200,  taxi:1500, brt:null },
  "yaba|maryland":           { km:6,  min:22,  danfo:250,  keke:200,  taxi:1500, brt:null },
  "surulere|cms":            { km:10, min:35,  danfo:400,  keke:300,  taxi:2000, brt:null },
  "surulere|lekki":          { km:26, min:75,  danfo:700,  keke:null, taxi:4500, brt:null },
  "mile 2|oshodi":           { km:12, min:40,  danfo:400,  keke:null, taxi:2200, brt:null },
  "mile 2|cms":              { km:20, min:60,  danfo:600,  keke:null, taxi:3500, brt:null },
  "mile 2|festac":           { km:6,  min:20,  danfo:250,  keke:200,  taxi:1500, brt:null },
  "berger|ikeja":            { km:9,  min:30,  danfo:300,  keke:200,  taxi:1800, brt:200  },
  "berger|oshodi":           { km:16, min:45,  danfo:500,  keke:null, taxi:2800, brt:300  },
  "ojota|maryland":          { km:5,  min:18,  danfo:200,  keke:150,  taxi:1200, brt:150  },
  "ojota|ikeja":             { km:7,  min:25,  danfo:300,  keke:200,  taxi:1500, brt:200  },
  "ikorodu|cms":             { km:38, min:110, danfo:900,  keke:null, taxi:6000, brt:500  },
  "ikorodu|ikeja":           { km:40, min:120, danfo:1000, keke:null, taxi:7000, brt:600  },
  "itire|ijesha":            { km:3,  min:12,  danfo:200,  keke:150,  taxi:800,  brt:null },
  "itire|surulere":          { km:4,  min:15,  danfo:200,  keke:150,  taxi:1000, brt:null },
  "maryland|yaba":           { km:6,  min:22,  danfo:250,  keke:200,  taxi:1500, brt:null },
  "maryland|ojota":          { km:5,  min:18,  danfo:200,  keke:150,  taxi:1200, brt:150  },
  "agege|ikeja":             { km:6,  min:20,  danfo:250,  keke:200,  taxi:1500, brt:null },
  "agege|oshodi":            { km:14, min:45,  danfo:500,  keke:null, taxi:2500, brt:null },
  "festac|mile 2":           { km:6,  min:20,  danfo:250,  keke:200,  taxi:1500, brt:null },
  "festac|oshodi":           { km:18, min:55,  danfo:600,  keke:null, taxi:3000, brt:null },
  "ajah|lekki":              { km:18, min:55,  danfo:600,  keke:400,  taxi:3000, brt:null },
  "ajah|victoria island":    { km:30, min:85,  danfo:800,  keke:null, taxi:5000, brt:null },
};

function getRouteData(from, to) {
  const k1 = `${from.toLowerCase().trim()}|${to.toLowerCase().trim()}`;
  const k2 = `${to.toLowerCase().trim()}|${from.toLowerCase().trim()}`;
  return LAGOS_ROUTES[k1] || LAGOS_ROUTES[k2] || null;
}

function getFareForVehicle(rd, vtype) {
  if (!rd) return null;
  const v = vtype.toLowerCase();
  if (v.includes('danfo') || v.includes('minibus')) return rd.danfo;
  if (v.includes('keke'))  return rd.keke;
  if (v.includes('taxi') || v.includes('cab')) return rd.taxi;
  if (v.includes('brt'))   return rd.brt;
  return rd.danfo;
}

function formatTime(min) {
  if (!min) return 'N/A';
  if (min < 60) return `${min} min`;
  const h = Math.floor(min/60), m = min%60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

function niceDate() {
  return new Date().toLocaleDateString('en-NG',{day:'2-digit',month:'short',year:'numeric'});
}

// ── Barcode generator ──
function generateBarcode(containerId, busId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = '';
  const seed = busId.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
  const frag = document.createDocumentFragment();
  for (let i=0;i<100;i++){
    const bar=document.createElement('div');
    const w=((seed*(i+7)*13)%3)+1;
    const black=((seed+i)*17)%6!==0;
    bar.style.cssText=`width:${w}px;flex:none;background:${black?'#111':'#fff'};height:100%;`;
    frag.appendChild(bar);
  }
  el.appendChild(frag);
  const numEl=el.parentElement?.querySelector('.barcode-num');
  if(numEl) numEl.textContent=String(seed*9999).padStart(12,'0').slice(0,12);
}

// ── Step runner ──
function runStep(id, delay) {
  return new Promise(res => {
    setTimeout(()=>{
      const el=document.getElementById(id);
      if(!el) return res();
      el.classList.add('active');
      el.querySelector('.vs-icon').textContent='🔄';
      setTimeout(()=>{
        el.classList.remove('active');el.classList.add('done');
        el.querySelector('.vs-icon').textContent='✅';
        res();
      },550);
    },delay);
  });
}

// ── Claude AI ──
async function askClaude(sys, usr, fallback) {
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',
        max_tokens:600,
        system:sys,
        messages:[{role:'user',content:usr}]
      })
    });
    const d = await r.json();
    return d.content?.[0]?.text || fallback;
  } catch { return fallback; }
}

// ── Firebase helpers (used by all pages) ──
// Import Firebase dynamically so it works across all pages
async function initFirebase() {
  if (window._fbReady) return true;
  try {
    const { initializeApp, getApps } = await import('https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js');
    const { getFirestore, collection, addDoc, getDocs, query, where, orderBy, limit, serverTimestamp }
      = await import('https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js');

    const app = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    const db  = getFirestore(app);

    window._db  = db;
    window._col = collection;
    window._add = addDoc;
    window._get = getDocs;
    window._q   = query;
    window._whr = where;
    window._ord = orderBy;
    window._lim = limit;
    window._ts  = serverTimestamp;
    window._fbReady = true;
    return true;
  } catch(e) {
    console.warn('Firebase init failed:', e);
    window._fbReady = false;
    return false;
  }
}

// ── Check duplicate plate ──
async function checkDuplicatePlate(plate) {
  await initFirebase();
  // Try Firebase first
  if (window._fbReady) {
    try {
      const snap = await window._get(window._q(
        window._col(window._db,'buses'),
        window._whr('plate','==',plate)
      ));
      if (!snap.empty) return snap.docs[0].data();
    } catch(e) { console.warn('Firebase query failed:', e); }
  }
  // Fallback: localStorage
  try {
    const stored = JSON.parse(localStorage.getItem('routex_plates')||'{}');
    return stored[plate] || null;
  } catch { return null; }
}

// ── Save bus to Firebase + localStorage ──
async function saveBus(busRecord) {
  await initFirebase();
  let savedToCloud = false;
  // Firebase
  if (window._fbReady) {
    try {
      await window._add(window._col(window._db,'buses'),{
        ...busRecord, createdAt: window._ts()
      });
      savedToCloud = true;
    } catch(e) { console.warn('Firebase save failed:', e); }
  }
  // Always save to localStorage as backup
  try {
    const stored = JSON.parse(localStorage.getItem('routex_plates')||'{}');
    stored[busRecord.plate] = busRecord;
    localStorage.setItem('routex_plates', JSON.stringify(stored));
    // Also store by busId for verify page
    const byId = JSON.parse(localStorage.getItem('routex_byId')||'{}');
    byId[busRecord.busId] = busRecord;
    localStorage.setItem('routex_byId', JSON.stringify(byId));
  } catch(e) { console.warn('localStorage save failed:', e); }
  return savedToCloud;
}

// ── Save incident ──
async function saveIncident(record) {
  await initFirebase();
  if (window._fbReady) {
    try {
      await window._add(window._col(window._db,'incidents'),{
        ...record, createdAt: window._ts()
      });
    } catch(e) { console.warn('Incident save failed:', e); }
  }
  try {
    const arr = JSON.parse(localStorage.getItem('routex_incidents')||'[]');
    arr.unshift(record);
    localStorage.setItem('routex_incidents', JSON.stringify(arr.slice(0,200)));
  } catch {}
}

// ── Get bus by ID (for verify page) ──
async function getBusById(busId) {
  await initFirebase();
  if (window._fbReady) {
    try {
      const snap = await window._get(window._q(
        window._col(window._db,'buses'),
        window._whr('busId','==',busId)
      ));
      if (!snap.empty) return snap.docs[0].data();
    } catch(e) { console.warn('Firebase getBusById failed:', e); }
  }
  try {
    const byId = JSON.parse(localStorage.getItem('routex_byId')||'{}');
    return byId[busId] || null;
  } catch { return null; }
}

// ── Get bus by Plate (for check page) ──
async function getBusByPlate(plate) {
  return await checkDuplicatePlate(plate);
}

// ── Get all buses (for dashboard) ──
async function getAllBuses() {
  await initFirebase();
  if (window._fbReady) {
    try {
      const snap = await window._get(window._col(window._db,'buses'));
      if (!snap.empty) return snap.docs.map(d=>d.data());
    } catch(e) { console.warn('getAllBuses Firebase failed:', e); }
  }
  try {
    return Object.values(JSON.parse(localStorage.getItem('routex_plates')||'{}'));
  } catch { return []; }
}

// ── Get all incidents ──
async function getAllIncidents() {
  await initFirebase();
  if (window._fbReady) {
    try {
      const snap = await window._get(window._col(window._db,'incidents'));
      if (!snap.empty) return snap.docs.map(d=>d.data());
    } catch(e) {}
  }
  try {
    return JSON.parse(localStorage.getItem('routex_incidents')||'[]');
  } catch { return []; }
}

// ── Scroll reveal ──
document.addEventListener('DOMContentLoaded', () => {
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.style.animation='slideUp 0.6s ease forwards';
        obs.unobserve(e.target);
      }
    });
  },{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>{
    el.style.opacity='0'; obs.observe(el);
  });
  // Hamburger
  const hb=document.getElementById('hamburger');
  if(hb){
    hb.addEventListener('click',()=>{
      const nl=document.querySelector('.nav-links');
      const open=nl.style.display==='flex';
      nl.style.cssText=open?'':'display:flex;flex-direction:column;position:absolute;top:66px;left:0;right:0;background:rgba(8,12,16,0.98);padding:20px 24px;border-bottom:1px solid rgba(245,166,35,0.12);gap:16px;z-index:200;';
    });
  }
});
