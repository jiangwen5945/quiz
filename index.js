'use strict';

const IC = {
  practice: '<span class="ico ico-lg"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></span>',
  bank: '<span class="ico ico-lg"><svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg></span>',
  mock: '<span class="ico ico-lg"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>',
  study: '<span class="ico ico-lg"><svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>',
  home: '<span class="ico"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>',
  play: '<span class="ico"><svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg></span>',
  check: '<span class="ico"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>',
  x: '<span class="ico"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span>',
  bolt: '<span class="ico"><svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>',
  bookmark: '<span class="ico"><svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></span>',
  eye: '<span class="ico"><svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></span>',
  eyeOff: '<span class="ico"><svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg></span>',
  sliders: '<span class="ico"><svg viewBox="0 0 24 24"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg></span>',
  tag: '<span class="ico" style="width:12px;height:12px"><svg viewBox="0 0 24 24" style="width:12px;height:12px"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg></span>',
  prev: '<span class="ico"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></span>',
  next: '<span class="ico"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></span>',
  send: '<span class="ico"><svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></span>',
  chart: '<span class="ico"><svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></span>',
  refresh: '<span class="ico"><svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg></span>',
  trash: '<span class="ico"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span>',
  upload: '<span class="ico ico-xl"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg></span>',
  download: '<span class="ico"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>',
  search: '<span class="ico"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>',
  file: '<span class="ico"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span>',
  info: '<span class="ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></span>',
  pause: '<span class="ico"><svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg></span>',
  emptyOk: '<span class="ico ico-xl"><svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></span>',
  emptyBox: '<span class="ico ico-xl"><svg viewBox="0 0 24 24"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span>'
};

/* ============ 数据 ============ */
const BASE_Q = Array.isArray(window.QBANK_DATA) ? window.QBANK_DATA : [];
const TYPE_NAME = { single: '单选题', multi: '多选题', judge: '判断题' };
const BANK_NAME = { '研发工具':'研发工具题库', '测试岗':'测试岗题库', '应用开发岗':'应用开发岗题库', '运维岗':'运维岗题库' };
const KEY_STR = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P'];
const LS_STORE = 'dev_exam_assistant_v1';
const LS_SESSION = 'dev_exam_mock_v1';
const LS_STUDY = 'dev_exam_study_v1';
const LS_CUSTOM_Q = 'dev_exam_custom_q_v1';
function loadCustomQ(){ try{ const a=JSON.parse(localStorage.getItem(LS_CUSTOM_Q)||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
function saveCustomQ(arr){ localStorage.setItem(LS_CUSTOM_Q, JSON.stringify(arr)); }
let CUSTOM_Q = loadCustomQ();
let Q = [...BASE_Q, ...CUSTOM_Q];
const banks = [];
function rebuildBanks(){
  banks.length = 0;
  const seen = new Set();
  for (const q of Q) if (q.bank && !seen.has(q.bank)) { seen.add(q.bank); banks.push(q.bank); }
  const sub = document.querySelector('.brand small');
  if(sub) sub.textContent = banks.length+' 题库 · '+Q.length+' 题 · 研发工具必测 · 纯离线';
}
rebuildBanks();

/* ============ 工具 ============ */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmtQ(s){ return esc(s).replace(/\n/g,'<br>'); }
function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }
function sameSet(a,b){ if(a.length!==b.length) return false; const s=new Set(a); return b.every(x=>s.has(x)); }
function fmtClock(s){ s=Math.max(0,Math.round(s)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function clampInt(v, lo, hi, dft){ v=parseInt(v); if(isNaN(v)||v<lo) v=lo; if(v>hi) v=hi; return isNaN(parseInt(v))?dft:v; }
function ansStr(q){
  if(q.type==='judge') return q.answer?'正确':'错误';
  return (Array.isArray(q.answer)?q.answer:[q.answer]).map(i=>KEY_STR[i]+'. '+q.options[i]).join('；');
}
function bankTag(q, must){
  const name=BANK_NAME[q.bank]||q.bank;
  return '<span class="banktag'+(must?' must':'')+'">'+esc(name)+(must?' · 必测':'')+'</span>';
}
function storeLoad(){ try{ const o=JSON.parse(localStorage.getItem(LS_STORE)||'{}'); return { errors:new Set(o.errors||[]), history:o.history||[] }; }catch(e){ return { errors:new Set(), history:[] }; } }
let STORE = storeLoad();
function storeSave(){ localStorage.setItem(LS_STORE, JSON.stringify({ errors:[...STORE.errors], history:STORE.history })); }
function flash(msg){ const f=$('#flash'); f.textContent=msg; f.classList.add('show'); clearTimeout(f._t); f._t=setTimeout(()=>f.classList.remove('show'),2600); }
function todayStr(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }

/* ============ 会话状态 ============ */
let S = null;       // {mode,title,items:[{qi,ans,graded,ok,must}],pos,cfg,timerEnd,timerId,startTs,weights,pass}
let timerInt = null;
let autoNext = false;
let autoNextTimer = null;
let errFilterType = 'all';

/* ============ 视图切换 ============ */
function view(name){
  $$('.view').forEach(v=>v.classList.remove('show'));
  $('#view-'+name).classList.add('show');
  $$('.top-nav button').forEach(b=>b.classList.toggle('active', b.dataset.nav===name));
  if(name!=='home'){
    const bn=$('#banner'); if(bn) bn.classList.remove('show');
    const sbn=$('#study-banner'); if(sbn) sbn.classList.remove('show');
  }
  window.scrollTo(0,0);
}

/* ============ 首页 ============ */
function renderHome(){
  const by=t=>Q.filter(x=>x.type===t).length;
  let h='';
  h+='<h2 class="sec">选择考试模式 <span class="badge">共 '+Q.length+' 道题 · '+banks.length+' 个题库已加载</span></h2>';
  h+='<div class="mode-grid">';
  h+='<div class="mode-card" onclick="goSetup(\'practice\')"><div class="ic">'+IC.practice+'</div><h3>练习测试</h3><p>选择题型、题库范围与题数，逐题即时反馈答案与解析，做错的自动收入错题本。</p></div>';
  h+='<div class="mode-card" onclick="goSetup(\'bank\')"><div class="ic">'+IC.bank+'</div><h3>题库测试</h3><p>按 4 个题库专项练习：研发工具 / 测试岗 / 应用开发岗 / 运维岗，可自定题数。</p></div>';
  h+='<div class="mode-card" onclick="goSetup(\'mock\')"><div class="ic">'+IC.mock+'</div><h3>模拟考试</h3><p>30 单选 + 10 多选 + 10 判断，研发工具题库必测、其余随机补足，80 分通过，支持中断恢复。</p></div>';
  h+='<div class="mode-card" onclick="goSetup(\'study\')"><div class="ic">'+IC.study+'</div><h3>学习模式</h3><p>顺序或随机背题浏览，直接显示正确答案、解析与知识点，支持难度筛选、进度保存与一键加入错题本。</p></div>';
  h+='</div>';
  h+='<div class="card" style="margin-top:14px"><h3 style="margin-bottom:12px;display:flex;align-items:center;gap:8px;font-size:15.5px">'+IC.chart+'题库概览</h3><div class="stat-row">';
  h+='<div class="stat"><b>'+Q.length+'</b><span>总题量</span></div>';
  h+='<div class="stat"><b>'+by('single')+'</b><span>单选题</span></div>';
  h+='<div class="stat"><b>'+by('multi')+'</b><span>多选题</span></div>';
  h+='<div class="stat"><b>'+by('judge')+'</b><span>判断题</span></div>';
  h+='<div class="stat"><b>'+banks.length+'</b><span>题库数</span></div>';
  h+='<div class="stat click" onclick="renderErrors()" title="点击进入错题本"><b>'+STORE.errors.size+'</b><span>错题本</span></div>';
  if(CUSTOM_Q.length) h+='<div class="stat click" onclick="renderImport()" title="点击管理导入题目"><b>'+CUSTOM_Q.length+'</b><span>已导入</span></div>';
  h+='</div>';
  h+='<div class="bank-grid" style="margin-top:14px">';
  banks.forEach(b=>{
    const n=Q.filter(x=>x.bank===b).length;
    const s=Q.filter(x=>x.bank===b&&x.type==='single').length;
    const m=Q.filter(x=>x.bank===b&&x.type==='multi').length;
    const j=Q.filter(x=>x.bank===b&&x.type==='judge').length;
    h+='<div class="bank-card" onclick="goSetup(\'bank\');pickBank(\''+b+'\')"><div class="bc-name">'+esc(BANK_NAME[b]||b)+(b==='研发工具'?'<span class="must-badge">必测</span>':'')+'</div>';
    h+='<div class="bc-nums">共 '+n+' 题：单选 '+s+' · 多选 '+m+(j?' · 判断 '+j:'')+'</div></div>';
  });
  h+='</div></div>';
  $('#view-home').innerHTML=h;
  // 恢复未完成模拟考试
  const sess=loadSession();
  const bn=$('#banner');
  if(sess && S===null && sess.remain>0){
    bn.innerHTML='<b>'+IC.pause+' 有一场未完成的模拟考试（剩余 '+fmtClock(sess.remain)+'），可继续作答。</b><button class="btn btn-pri" style="padding:8px 16px;font-size:13px" onclick="resumeMock()">继续考试</button><button class="btn btn-ghost" style="padding:8px 16px;font-size:13px" onclick="discardMock()">放弃</button>';
    bn.classList.add('show');
  } else bn.classList.remove('show');
  const sbn=$('#study-banner');
  const stSess=loadStudySession();
  if(sbn){
    if(stSess && stSess.items && stSess.items.length){
      sbn.innerHTML='<b>'+IC.study.replace(" ico-lg","")+' 上次学习进度：'+esc(stSess.title)+'（第 '+(stSess.pos+1)+' / '+stSess.items.length+' 题）</b><button class="btn btn-pri btn-sm" onclick="resumeStudy()">继续学习</button><button class="btn btn-ghost btn-sm" onclick="clearStudySession();renderHome()">清除</button>';
      sbn.classList.add('show');
    } else sbn.classList.remove('show');
  }
}

/* ============ 配置页 ============ */
let cfg = {
  practice:{types:['single','multi','judge'],count:20,bank:'all'},
  bank:{bank:null,count:null},
  mock:{ns:30,nm:10,nj:10,mustS:10,mustM:5,minutes:45,wS:2,wM:3,wJ:1,pass:80},
  study:{types:['single','multi','judge'],bank:'all',diffs:['易','中','难'],order:'seq',showAns:true,kw:''}
};

function goSetup(mode){
  cfg._mode=mode;
  const c=cfg[mode];
  const T={practice:'练习测试',bank:'题库测试',mock:'模拟考试',study:'学习模式'}[mode];
  let h='<h2 class="sec">'+T+' <span class="badge">配置</span></h2>';
  h+='<div class="card setup-grid">';
  if(mode==='practice'){
    h+='<div class="full"><label class="lbl">题型选择（可多选）</label><div class="chips" id="type-chips">';
    h+=['single','multi','judge'].map(t=>'<div class="chip '+(c.types.includes(t)?'on':'')+'" data-t="'+t+'" onclick="toggleType(this)">'+TYPE_NAME[t]+'</div>').join('');
    h+='</div></div>';
    h+='<div class="full"><label class="lbl">题库范围</label><div class="chips" id="bank-chips">';
    h+='<div class="chip '+(c.bank==='all'?'on':'')+'" data-b="all" onclick="pickBankChip(this)">全部题库</div>';
    h+=banks.map(b=>'<div class="chip '+(c.bank===b?'on':'')+'" data-b="'+b+'" onclick="pickBankChip(this)">'+esc(BANK_NAME[b]||b)+(b==='研发工具'?'（必测）':'')+'</div>').join('');
    h+='</div></div>';
    h+='<div><label class="lbl">出题数量</label><input class="num" type="number" id="cfg-count" min="1" value="'+c.count+'"></div>';
    h+='<div style="display:flex;align-items:flex-end"><button class="btn btn-pri btn-lg" onclick="startPractice()">'+IC.play+'开始练习</button></div>';
    h+='<div class="full hint">'+IC.info+'<span>练习模式下答完即判：单选/判断点击选项直接判定，多选勾选后点「确认答案」。做错的题目会自动加入错题本。</span></div>';
  } else if(mode==='bank'){
    h+='<div class="full"><label class="lbl">选择题库</label><div class="bank-grid">';
    h+=banks.map(b=>{
      const n=Q.filter(x=>x.bank===b).length;
      const s=Q.filter(x=>x.bank===b&&x.type==='single').length;
      const m=Q.filter(x=>x.bank===b&&x.type==='multi').length;
      const j=Q.filter(x=>x.bank===b&&x.type==='judge').length;
      return '<div class="bank-card '+(c.bank===b?'on':'')+'" data-b="'+b+'" onclick="pickBank(this)"><div class="bc-name">'+esc(BANK_NAME[b]||b)+(b==='研发工具'?'<span class="must-badge">必测</span>':'')+'</div><div class="bc-nums">共 '+n+' 题：单选 '+s+' · 多选 '+m+(j?' · 判断 '+j:'')+'</div></div>';
    }).join('');
    h+='</div></div>';
    h+='<div><label class="lbl">出题数量（留空 = 该题库全部）</label><input class="num" type="number" id="cfg-count" min="1" placeholder="全部"></div>';
    h+='<div style="display:flex;align-items:flex-end"><button class="btn btn-pri btn-lg" onclick="startBank()">'+IC.play+'开始测试</button></div>';
    h+='<div class="full hint" id="bk-hint">请先选择题库。</div>';
  } else if(mode==='mock'){
    h+='<div class="full"><label class="lbl">题量构成（默认 30 单选 + 10 多选 + 10 判断）</label><div class="num-row">';
    h+='<label>单选</label><input class="num" type="number" id="cfg-ns" min="0" value="'+c.ns+'">';
    h+='<label>多选</label><input class="num" type="number" id="cfg-nm" min="0" value="'+c.nm+'">';
    h+='<label>判断</label><input class="num" type="number" id="cfg-nj" min="0" value="'+c.nj+'"></div></div>';
    h+='<div class="full"><label class="lbl">研发工具题库必测题数（其余从 测试岗/应用开发岗/运维岗 随机补足）</label><div class="num-row">';
    h+='<label>必测单选</label><input class="num" type="number" id="cfg-musts" min="0" max="95" value="'+c.mustS+'">';
    h+='<label>必测多选</label><input class="num" type="number" id="cfg-mustm" min="0" max="48" value="'+c.mustM+'"></div>';
    h+='<div class="hint">研发工具题库只有单选/多选，判断题全部从其他题库抽取；研发工具单选池 95 题、多选池 48 题。</div></div>';
    h+='<div><label class="lbl">考试时长（分钟）</label><input class="num" type="number" id="cfg-min" min="1" max="180" value="'+c.minutes+'"></div>';
    h+='<div><label class="lbl">及格分</label><input class="num" type="number" id="cfg-pass" min="0" max="150" value="'+c.pass+'"></div>';
    h+='<div class="full"><label class="lbl">每题分值（默认 单选 2 · 多选 3 · 判断 1，合计满分 100）</label><div class="num-row">';
    h+='<label>单选</label><input class="num" type="number" id="cfg-ws" min="0" value="'+c.wS+'">';
    h+='<label>多选</label><input class="num" type="number" id="cfg-wm" min="0" value="'+c.wM+'">';
    h+='<label>判断</label><input class="num" type="number" id="cfg-wj" min="0" value="'+c.wJ+'"></div></div>';
    h+='<div class="full"><button class="btn btn-pri btn-lg" onclick="startMock()">'+IC.play+'开始模拟考试</button></div>';
    h+='<div class="full hint">'+IC.info+'<span>模拟考试支持中断：中途关闭页面可随时回来继续；倒计时结束后自动交卷。交卷后所有错题统一收入错题本，成绩按题量与分值加权计算。</span></div>';
  } else if(mode==='study'){
    const savedStudy=loadStudySession();
    if(savedStudy && savedStudy.items && savedStudy.items.length){
      h+='<div class="full"><div class="banner show" style="margin-bottom:0"><b>'+IC.study.replace(" ico-lg","")+' 上次学习进度：'+esc(savedStudy.title)+'（第 '+(savedStudy.pos+1)+' / '+savedStudy.items.length+' 题）</b><button class="btn btn-pri btn-sm" onclick="resumeStudy()">继续学习</button><button class="btn btn-ghost btn-sm" onclick="clearStudySession();goSetup(\'study\')">清除</button></div></div>';
    }
    h+='<div class="full"><label class="lbl">题型选择（可多选）</label><div class="chips" id="study-type-chips">';
    h+=['single','multi','judge'].map(t=>'<div class="chip '+(c.types.includes(t)?'on':'')+'" data-t="'+t+'" onclick="toggleStudyType(this)">'+TYPE_NAME[t]+'</div>').join('');
    h+='</div></div>';
    h+='<div class="full"><label class="lbl">题库范围</label><div class="chips" id="study-bank-chips">';
    h+='<div class="chip '+(c.bank==='all'?'on':'')+'" data-b="all" onclick="pickStudyBank(this)">全部题库</div>';
    h+=banks.map(b=>'<div class="chip '+(c.bank===b?'on':'')+'" data-b="'+b+'" onclick="pickStudyBank(this)">'+esc(BANK_NAME[b]||b)+(b==='研发工具'?'（必测）':'')+'</div>').join('');
    h+='</div></div>';
    h+='<div class="full"><label class="lbl">难度筛选（可多选）</label><div class="chips" id="study-diff-chips">';
    h+=['易','中','难'].map(d=>'<div class="chip '+(c.diffs.includes(d)?'on':'')+'" data-d="'+d+'" onclick="toggleStudyDiff(this)">'+d+'</div>').join('');
    h+='</div></div>';
    h+='<div><label class="lbl">学习顺序</label><div class="chips" id="study-order-chips">';
    h+='<div class="chip '+(c.order==='seq'?'on':'')+'" data-o="seq" onclick="pickStudyOrder(this)">顺序学习</div>';
    h+='<div class="chip '+(c.order==='rand'?'on':'')+'" data-o="rand" onclick="pickStudyOrder(this)">随机打乱</div>';
    h+='</div></div>';
    h+='<div><label class="lbl">答案显示方式</label><div class="chips" id="study-ans-chips">';
    h+='<div class="chip '+(c.showAns?'on':'')+'" data-a="1" onclick="pickStudyAns(this)">直接显示答案</div>';
    h+='<div class="chip '+(!c.showAns?'on':'')+'" data-a="0" onclick="pickStudyAns(this)">先隐藏（自测）</div>';
    h+='</div></div>';
    h+='<div class="full"><label class="lbl">关键词 / 知识点筛选（可选）</label><input class="kw-input" type="text" id="cfg-study-kw" value="'+esc(c.kw)+'" placeholder="输入题干、解析或知识点关键词，如：GIT、RAT、开阳云" oninput="updateStudyCount()"></div>';
    h+='<div class="full" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><span class="hint" id="study-count-hint" style="margin:0"></span><button class="btn btn-pri btn-lg" style="max-width:260px" onclick="startStudy()">'+IC.play+'开始学习</button></div>';
    h+='<div class="full hint">'+IC.info+'<span>学习模式为纯浏览背题模式：不计入考试历史，支持随时隐藏/显示答案、按题号目录快速跳转，并可将重点难点一键加入错题本。</span></div>';
  }
  h+='</div>';
  $('#view-setup').innerHTML=h;
  if(mode==='study') updateStudyCount();
  view('setup');
}
function toggleType(el){
  el.classList.toggle('on');
  cfg.practice.types=$$('#type-chips .chip.on').map(x=>x.dataset.t);
}
function pickBankChip(el){
  const c=cfg.practice;
  c.bank=c.bank===el.dataset.b?'all':el.dataset.b;
  $$('#bank-chips .chip').forEach(x=>x.classList.toggle('on', x.dataset.b===c.bank));
}
function pickBank(el){
  const c=cfg.bank;
  if(!el){ c.bank=null; return; }
  c.bank=c.bank===el.dataset.b?null:el.dataset.b;
  $$('#view-setup .bank-card').forEach(x=>x.classList.toggle('on', x.dataset.b===c.bank));
  const n=c.bank?Q.filter(x=>x.bank===c.bank).length:0;
  $('#bk-hint').textContent=c.bank?('已选「'+(BANK_NAME[c.bank]||c.bank)+'」，共 '+n+' 题'):'请先选择题库。';
}

/* ============ 抽题 ============ */
function pickQuestions(mode){
  const c=cfg[mode];
  if(mode==='practice'){
    const types=c.types.length?c.types:['single'];
    cfg.practice.types=types;
    let pool=Q.filter(x=>types.includes(x.type));
    if(c.bank!=='all') pool=pool.filter(x=>x.bank===c.bank);
    const n=clampInt($('#cfg-count').value,1,pool.length,Math.min(20,pool.length)||1);
    cfg.practice.count=n;
    return shuffle(pool).slice(0,n).map(q=>({qi:Q.indexOf(q),q}));
  }
  if(mode==='bank'){
    const bk=c.bank; if(!bk) return [];
    let pool=Q.filter(x=>x.bank===bk);
    const raw=$('#cfg-count').value;
    const n=raw?clampInt(raw,1,pool.length,pool.length):pool.length;
    return shuffle(pool).slice(0,n).map(q=>({qi:Q.indexOf(q),q}));
  }
  // mock：研发工具必测 + 其他题库随机补足，按题干去重
  const warn=[];
  const rdS=Q.filter(x=>x.bank==='研发工具'&&x.type==='single');
  const rdM=Q.filter(x=>x.bank==='研发工具'&&x.type==='multi');
  const otS=Q.filter(x=>x.bank!=='研发工具'&&x.type==='single');
  const otM=Q.filter(x=>x.bank!=='研发工具'&&x.type==='multi');
  const otJ=Q.filter(x=>x.type==='judge');
  const ns=clampInt($('#cfg-ns').value,0,otS.length+rdS.length,c.ns);
  const nm=clampInt($('#cfg-nm').value,0,otM.length+rdM.length,c.nm);
  const nj=clampInt($('#cfg-nj').value,0,otJ.length,c.nj);
  if(ns<parseInt($('#cfg-ns').value)) warn.push('单选池不足，实际组 '+ns+' 题');
  if(nm<parseInt($('#cfg-nm').value)) warn.push('多选池不足，实际组 '+nm+' 题');
  if(nj<parseInt($('#cfg-nj').value)) warn.push('判断池不足，实际组 '+nj+' 题');
  const mustS=Math.min(clampInt($('#cfg-musts').value,0,rdS.length,c.mustS), ns);
  const mustM=Math.min(clampInt($('#cfg-mustm').value,0,rdM.length,c.mustM), nm);
  if(mustS<parseInt($('#cfg-musts').value)) warn.push('研发工具单选池仅 '+rdS.length+' 题，必测单选按上限抽取');
  if(mustM<parseInt($('#cfg-mustm').value)) warn.push('研发工具多选池仅 '+rdM.length+' 题，必测多选按上限抽取');
  const pick=(pool,n,seen)=>{
    const out=[]; const s=new Set(seen);
    for(const q of shuffle(pool)){
      if(out.length>=n) break;
      if(s.has(q.q)) continue;
      s.add(q.q); out.push(q);
    }
    return out;
  };
  const seenS=new Set();
  const mandS=pick(rdS,mustS,[]);
  mandS.forEach(q=>seenS.add(q.q));
  const restS=pick(otS,ns-mustS,seenS);
  const seenM=new Set();
  const mandM=pick(rdM,mustM,[]);
  mandM.forEach(q=>seenM.add(q.q));
  const restM=pick(otM,nm-mustM,seenM);
  const seenJ=new Set();
  const restJ=pick(otJ,nj,seenJ);
  const out=[...mandS.map(q=>({q,must:true})),...restS.map(q=>({q,must:false})),
             ...mandM.map(q=>({q,must:true})),...restM.map(q=>({q,must:false})),
             ...restJ.map(q=>({q,must:false}))];
  cfg.mock.ns=ns; cfg.mock.nm=nm; cfg.mock.nj=nj; cfg.mock.mustS=mustS; cfg.mock.mustM=mustM;
  if(out.length!==ns+nm+nj) warn.push('最终组卷 '+out.length+' 题（题库去重后不足，已按可用题量组卷）');
  cfg._mockWarn=warn;
  return shuffle(out).map(x=>({qi:Q.indexOf(x.q),q:x.q,must:x.must}));
}

/* ============ 开始考试 ============ */
function startPractice(){
  if(!cfg.practice.types.length) return flash('请至少选择一种题型');
  const items=pickQuestions('practice');
  if(!items.length) return flash('该题库范围内没有题目，请调整配置');
  beginSession({mode:'practice', title:'练习测试', items, timerEnd:0});
}
function startBank(){
  if(!cfg.bank.bank) return flash('请先选择题库');
  const items=pickQuestions('bank');
  beginSession({mode:'bank', title:'题库测试 · '+(BANK_NAME[cfg.bank.bank]||cfg.bank.bank), items, timerEnd:0});
}
function startMock(){
  const items=pickQuestions('mock');
  if(!items.length) return flash('题量配置为 0 或题库不足，无法开考');
  const min=parseInt($('#cfg-min').value)||45;
  const pass=parseInt($('#cfg-pass').value)||80;
  const wS=parseInt($('#cfg-ws').value)||2, wM=parseInt($('#cfg-wm').value)||3, wJ=parseInt($('#cfg-wj').value)||1;
  cfg.mock.minutes=min; cfg.mock.pass=pass; cfg.mock.wS=wS; cfg.mock.wM=wM; cfg.mock.wJ=wJ;
  beginSession({mode:'mock', title:'模拟考试', items, timerEnd:Date.now()+min*60000, weights:{single:wS,multi:wM,judge:wJ}, pass});
  if(cfg._mockWarn&&cfg._mockWarn.length){ setTimeout(()=>flash(cfg._mockWarn.join('；')),300); }
}
function beginSession(o){
  S={mode:o.mode,title:o.title,items:o.items.map(x=>({qi:x.qi,ans:null,graded:false,ok:false,must:!!x.must})),pos:0,timerEnd:o.timerEnd,startTs:Date.now(),checked:false,weights:o.weights||null,pass:o.pass||null};
  clearInterval(timerInt); timerInt=null;
  if(S.mode==='mock') saveSession();
  renderExam();
  view('exam');
  if(S.timerEnd){ startTimer(); }
}

/* ============ 考试视图 ============ */
function startTimer(){
  clearInterval(timerInt);
  timerInt=setInterval(()=>{
    const t=$('#timer');
    if(!t) return;
    const remain=Math.round((S.timerEnd-Date.now())/1000);
    if(remain<=0){ t.textContent='00:00'; finishExam(true); return; }
    t.textContent=fmtClock(remain);
    t.classList.toggle('warn', remain<300);
    S._remain=remain;
    if(S.mode==='mock' && remain%10===0) saveSession();
  },1000);
}
function renderExam(){
  if(!S) return;
  const it=S.items[S.pos], q=Q[it.qi];
  const total=S.items.length;
  const answered=S.items.filter(x=>x.ans!==null).length;
  const grid=S.mode==='mock'?'<div class="pad" style="margin-top:14px"><div class="pad-t"><span>答题卡</span><span>已答 '+answered+' / '+total+'</span></div><div class="pad-g">'+S.items.map((x,i)=>{
    const cls=(x.ans!==null?'answered ':'')+(i===S.pos?'cur':'');
    return '<button class="'+cls+'" onclick="jumpTo('+i+')">'+(i+1)+'</button>';
  }).join('')+'</div><div class="pad-legend"><span><i class="dot" style="background:#e8f7ee;border:1px solid #15803d"></i>已答</span><span><i class="dot" style="background:#fff;border:1px solid #d9e2ee"></i>未答</span><span><i class="dot" style="background:var(--pri)"></i>当前</span></div></div>':'';
  let h='<div class="exam-head"><span class="timer" style="background:transparent;color:var(--pri)">'+esc(S.title)+'</span>';
  h+='<span class="badge" style="font-size:12px;font-weight:600;color:var(--pri);background:#e3eefb;border:1px solid #c8dff7;padding:3px 10px;border-radius:20px">第 '+((S.pos+1))+' / '+total+' 题</span>';
  if(S.timerEnd) h+='<span id="timer" class="timer">'+fmtClock((S.timerEnd-Date.now())/1000)+'</span>';
  h+='<div class="prog"><i style="width:'+(answered/total*100)+'%"></i></div></div>';
  h+='<div class="exam-subbar"><div class="study-tools">';
  if(S.mode!=='mock'){
    h+='<span class="toggle-pill '+(autoNext?'on':'')+'" onclick="toggleAutoNext()">'+IC.bolt+'答对自动下一题：'+(autoNext?'开':'关')+'</span>';
  }
  const inErr=STORE.errors.has(it.qi);
  h+='<button class="btn '+(inErr?'btn-ok':'btn-ghost')+' btn-sm" onclick="toggleExamError()">'+(inErr?''+IC.check+'已在错题本':''+IC.bookmark+'收藏到错题本')+'</button>';
  h+='</div><div class="study-tools">';
  h+='<button class="btn btn-ghost btn-sm" onclick="exitExam()">'+IC.home+'退出作答</button>';
  h+='</div></div>';
  h+='<div class="card q-card"><div class="q-top"><span class="q-no">'+(S.pos+1)+'</span><span class="q-type '+q.type+'">'+TYPE_NAME[q.type]+'</span>'+bankTag(q, it.must);
  h+='</div><div class="q-text">'+fmtQ(q.q)+'</div><div class="opts'+(it.graded?' graded':'')+'" id="opts">';
  const optCls=(v)=>{
    if(!it.graded) return (it.ans!==null && (Array.isArray(it.ans)?it.ans.includes(v):it.ans===v))?' sel':'';
    const isAns=(q.type==='judge')?(v===q.answer):(Array.isArray(q.answer)?q.answer.includes(v):v===q.answer);
    const isPick=(Array.isArray(it.ans)?it.ans.includes(v):v===it.ans);
    if(isAns) return ' right';
    if(isPick) return ' wrong';
    return ' dim';
  };
  if(q.type==='judge'){
    [true,false].forEach(v=>{
      h+='<div class="opt'+optCls(v)+'" data-val="'+v+'" onclick="onPick(this)"><span class="key">'+(v?'T':'F')+'</span><span class="txt">'+(v?'正确':'错误')+'</span></div>';
    });
  } else {
    q.options.forEach((o,i)=>{
      h+='<div class="opt'+optCls(i)+'" data-val="'+i+'" onclick="onPick(this)"><span class="key">'+KEY_STR[i]+'</span><span class="txt">'+fmtQ(o)+'</span></div>';
    });
  }
  h+='</div>';
  if(it.graded){
    h+='<div class="verdict show '+(it.ok?'ok':'no')+'">'+(it.ok?IC.check+' 回答正确':IC.x+' 回答错误')+'</div>';
    h+='<div class="explain show"><b>正确答案：</b>'+esc(ansStr(q))+(q.explain?'<br><b>解析：</b>'+fmtQ(q.explain):'')+'</div>';
  } else {
    h+='<div class="verdict" id="verdict"></div><div class="explain" id="explain"></div>';
  }
  h+='<div class="exam-foot"><div class="btns">';
  h+='<button class="btn btn-ghost" onclick="jumpTo('+(S.pos-1)+')" '+(S.pos===0?'disabled':'')+'>'+IC.prev+'上一题</button>';
  if(S.mode==='mock'){
    h+='<button class="btn btn-ghost" onclick="jumpTo('+(S.pos+1)+')" '+(S.pos===total-1?'disabled':'')+'>下一题'+IC.next+'</button>';
    h+='<button class="btn btn-danger" onclick="finishExam(false)">'+IC.send+'交卷</button>';
  } else if(it.graded){
    h+=(S.pos===total-1)?'<button class="btn btn-pri" onclick="finishExam(true)">'+IC.chart+'查看结果</button>':'<button class="btn btn-pri" onclick="jumpTo('+(S.pos+1)+')">下一题'+IC.next+'</button>';
  } else {
    if(q.type==='multi') h+='<button class="btn btn-pri" id="confirm-btn" onclick="confirmMulti()">'+IC.check+'确认答案</button>';
    h+='<button class="btn btn-ghost" onclick="skipQ()">跳过</button>';
  }
  h+='</div></div></div>'+grid;
  $('#view-exam').innerHTML=h;
}

function toggleAutoNext(){ autoNext=!autoNext; renderExam(); }
function toggleExamError(){
  if(!S) return;
  const qi=S.items[S.pos].qi;
  if(STORE.errors.has(qi)){ STORE.errors.delete(qi); flash('已从错题本移除'); }
  else { STORE.errors.add(qi); flash('已收藏到错题本'); }
  storeSave();
  renderExam();
}
function exitExam(){
  if(!S) return;
  if(S.mode==='mock'){ saveSession(); clearInterval(timerInt); timerInt=null; flash('模拟考试进度已保存，可随时从首页恢复'); }
  S=null; renderHome(); view('home');
}

function onPick(el){
  if(!S) return;
  const it=S.items[S.pos], q=Q[it.qi];
  const val=el.dataset.val==='true'?true:(el.dataset.val==='false'?false:parseInt(el.dataset.val));
  if(S.mode==='mock'){
    if(q.type==='multi'){
      if(it.ans===null) it.ans=[];
      const p=it.ans.indexOf(val);
      if(p>=0) it.ans.splice(p,1); else it.ans.push(val);
      if(!it.ans.length) it.ans=null;
      renderExam();
      if(S.timerEnd){ const t=$('#timer'); if(t) t.textContent=fmtClock((S.timerEnd-Date.now())/1000); }
      saveSession();
    } else {
      it.ans=val;
      renderExam();
      if(S.timerEnd){ const t=$('#timer'); if(t) t.textContent=fmtClock((S.timerEnd-Date.now())/1000); }
      saveSession();
    }
    return;
  }
  if(it.graded) return;
  if(q.type==='multi'){ // 练习多选：勾选切换，不判定
    const idx=val;
    if(it.ans===null) it.ans=[];
    const arr=it.ans;
    const p=arr.indexOf(idx);
    if(p>=0) arr.splice(p,1); else arr.push(idx);
    el.classList.toggle('sel');
    $('#confirm-btn').disabled=arr.length===0;
    return;
  }
  // 练习单选/判断：即时判定
  it.ans=val;
  it.graded=true;
  it.ok=(val===q.answer);
  if(!it.ok && S.mode!=='review') recordError(it.qi);
  renderExam();
  if(autoNext && it.ok && S.pos<S.items.length-1){ clearTimeout(autoNextTimer); autoNextTimer=setTimeout(()=>jumpTo(S.pos+1), 650); }
}
function confirmMulti(){
  const it=S.items[S.pos], q=Q[it.qi];
  if(!it.ans || !it.ans.length) return flash('请先选择答案');
  it.graded=true;
  it.ok=sameSet(it.ans, q.answer);
  if(!it.ok && S.mode!=='review') recordError(it.qi);
  renderExam();
  if(autoNext && it.ok && S.pos<S.items.length-1){ clearTimeout(autoNextTimer); autoNextTimer=setTimeout(()=>jumpTo(S.pos+1), 650); }
}
function skipQ(){ jumpTo(S.pos+1); }
function jumpTo(i){
  if(!S) return;
  if(i<0||i>=S.items.length) return;
  S.pos=i;
  renderExam();
  if(S.mode==='mock') saveSession();
}
function recordError(qi){
  if(S.mode==='review') return;
  STORE.errors.add(qi);
  storeSave();
}


/* ============ 学习模式 ============ */
function toggleStudyType(el){
  el.classList.toggle('on');
  cfg.study.types=$$('#study-type-chips .chip.on').map(x=>x.dataset.t);
  updateStudyCount();
}
function pickStudyBank(el){
  const c=cfg.study;
  c.bank=c.bank===el.dataset.b?'all':el.dataset.b;
  $$('#study-bank-chips .chip').forEach(x=>x.classList.toggle('on', x.dataset.b===c.bank));
  updateStudyCount();
}
function toggleStudyDiff(el){
  el.classList.toggle('on');
  cfg.study.diffs=$$('#study-diff-chips .chip.on').map(x=>x.dataset.d);
  updateStudyCount();
}
function pickStudyOrder(el){
  cfg.study.order=el.dataset.o;
  $$('#study-order-chips .chip').forEach(x=>x.classList.toggle('on', x.dataset.o===cfg.study.order));
}
function pickStudyAns(el){
  cfg.study.showAns=el.dataset.a==='1';
  $$('#study-ans-chips .chip').forEach(x=>x.classList.toggle('on', (x.dataset.a==='1')===cfg.study.showAns));
}
function getStudyPool(){
  const c=cfg.study;
  const kwEl=$('#cfg-study-kw');
  if(kwEl) c.kw=kwEl.value.trim();
  const kw=c.kw.toLowerCase();
  return Q.map((q,qi)=>({q,qi})).filter(({q})=>{
    if(c.types.length && !c.types.includes(q.type)) return false;
    if(!c.types.length) return false;
    if(c.bank!=='all' && q.bank!==c.bank) return false;
    if(c.diffs.length && q.diff && !c.diffs.includes(q.diff)) return false;
    if(!c.diffs.length) return false;
    if(kw){
      const hay=((q.q||'')+' '+(q.explain||'')+' '+(q.kp||'')).toLowerCase();
      if(!hay.includes(kw)) return false;
    }
    return true;
  });
}
function updateStudyCount(){
  const el=$('#study-count-hint'); if(!el) return;
  const n=getStudyPool().length;
  el.textContent='当前筛选共匹配 '+n+' 道题';
}
function startStudy(){
  if(!cfg.study.types.length) return flash('请至少选择一种题型');
  if(!cfg.study.diffs.length) return flash('请至少选择一种难度');
  let pool=getStudyPool();
  if(!pool.length) return flash('当前筛选条件下没有题目，请调整筛选条件');
  if(cfg.study.order==='rand') pool=shuffle(pool);
  const bName=cfg.study.bank==='all'?'全部题库':(BANK_NAME[cfg.study.bank]||cfg.study.bank);
  const title='学习模式 · '+bName;
  clearInterval(timerInt); timerInt=null;
  S={
    mode:'study',
    title,
    items:pool.map(x=>({qi:x.qi,ans:null,graded:false,ok:false,must:Q[x.qi].bank==='研发工具'})),
    pos:0,
    showAns:cfg.study.showAns,
    padPage:0,
    startTs:Date.now()
  };
  saveStudySession();
  renderStudy();
  view('exam');
}
function saveStudySession(){
  if(!S||S.mode!=='study') return;
  try{
    localStorage.setItem(LS_STUDY, JSON.stringify({
      title:S.title,
      items:S.items.map(x=>x.qi),
      pos:S.pos,
      showAns:S.showAns
    }));
  }catch(e){}
}
function loadStudySession(){
  try{ return JSON.parse(localStorage.getItem(LS_STUDY)||'null'); }catch(e){ return null; }
}
function clearStudySession(){ localStorage.removeItem(LS_STUDY); }
function resumeStudy(){
  const sess=loadStudySession();
  if(!sess||!sess.items||!sess.items.length) return;
  const items=sess.items.filter(qi=>Q[qi]).map(qi=>({qi,ans:null,graded:false,ok:false,must:Q[qi].bank==='研发工具'}));
  if(!items.length){ clearStudySession(); return flash('题库数据异常，无法恢复'); }
  clearInterval(timerInt); timerInt=null;
  S={
    mode:'study',
    title:sess.title||'学习模式',
    items,
    pos:Math.min(Math.max(0,sess.pos||0),items.length-1),
    showAns:sess.showAns!==false,
    padPage:Math.floor((sess.pos||0)/100),
    startTs:Date.now()
  };
  renderStudy();
  view('exam');
  flash('已恢复上次学习进度');
}
function toggleStudyAns(){
  if(!S||S.mode!=='study') return;
  S.showAns=!S.showAns;
  saveStudySession();
  renderStudy();
}
function toggleStudyError(){
  if(!S||S.mode!=='study') return;
  const qi=S.items[S.pos].qi;
  if(STORE.errors.has(qi)){
    STORE.errors.delete(qi);
    flash('已从错题本移除');
  } else {
    STORE.errors.add(qi);
    flash('已加入错题本');
  }
  storeSave();
  renderStudy();
}
function studyJump(i){
  if(!S||S.mode!=='study') return;
  if(i<0||i>=S.items.length) return;
  S.pos=i;
  S.padPage=Math.floor(i/100);
  saveStudySession();
  renderStudy();
}
function setStudyPadPage(p){
  if(!S||S.mode!=='study') return;
  S.padPage=p;
  renderStudy();
}
function renderStudy(){
  if(!S||S.mode!=='study') return;
  const it=S.items[S.pos], q=Q[it.qi];
  const total=S.items.length;
  const inErr=STORE.errors.has(it.qi);
  const diffCls=q.diff==='易'?'easy':(q.diff==='难'?'hard':'mid');
  const show=S.showAns || it.graded;

  let h='<div class="exam-head"><span class="timer" style="background:transparent;color:var(--pri)">'+esc(S.title)+'</span>';
  h+='<span class="badge" style="font-size:12px;font-weight:600;color:var(--pri);background:#e3eefb;border:1px solid #c8dff7;padding:3px 10px;border-radius:20px">第 '+(S.pos+1)+' / '+total+' 题</span>';
  h+='<div class="prog"><i style="width:'+((S.pos+1)/total*100)+'%"></i></div></div>';

  h+='<div class="study-bar"><div class="study-tools">';
  h+='<button class="btn btn-ghost btn-sm" onclick="toggleStudyAns()">'+(S.showAns?''+IC.eyeOff+'隐藏答案（自测）':''+IC.eye+'显示答案与解析')+'</button>';
  h+='<button class="btn '+(inErr?'btn-ok':'btn-ghost')+' btn-sm" onclick="toggleStudyError()">'+(inErr?''+IC.check+'已在错题本（点击移除）':''+IC.bookmark+'加入错题本')+'</button>';
  h+='</div><div class="study-tools">';
  h+='<button class="btn btn-ghost btn-sm" onclick="goSetup(\'study\')">'+IC.sliders+'重新筛选</button>';
  h+='<button class="btn btn-ghost btn-sm" onclick="view(\'home\');renderHome()">'+IC.home+'返回首页</button>';
  h+='</div></div>';

  h+='<div class="card q-card"><div class="q-top"><span class="q-no">'+(S.pos+1)+'</span><span class="q-type '+q.type+'">'+TYPE_NAME[q.type]+'</span>'+bankTag(q, it.must);
  if(q.diff) h+='<span class="diff-tag '+diffCls+'">难度：'+esc(q.diff)+'</span>';
  if(q.kp) h+='<span class="kp-tag" title="'+esc(q.kp)+'">'+IC.tag+esc(q.kp)+'</span>';
  h+='</div><div class="q-text">'+fmtQ(q.q)+'</div>';

  const optCls=(v)=>{
    if(!show){
      return (it.ans!==null && (Array.isArray(it.ans)?it.ans.includes(v):it.ans===v))?' sel':'';
    }
    const isAns=(q.type==='judge')?(v===q.answer):(Array.isArray(q.answer)?q.answer.includes(v):v===q.answer);
    if(isAns) return ' right';
    const isPick=(it.ans!==null && (Array.isArray(it.ans)?it.ans.includes(v):v===it.ans));
    if(isPick && !isAns) return ' wrong';
    return ' dim';
  };
  h+='<div class="opts'+(show?' graded':'')+'" id="opts">';
  if(q.type==='judge'){
    [true,false].forEach(v=>{
      h+='<div class="opt'+optCls(v)+'" data-val="'+v+'" onclick="onStudyPick(this)"><span class="key">'+(v?'T':'F')+'</span><span class="txt">'+(v?'正确':'错误')+'</span></div>';
    });
  } else {
    q.options.forEach((o,i)=>{
      h+='<div class="opt'+optCls(i)+'" data-val="'+i+'" onclick="onStudyPick(this)"><span class="key">'+KEY_STR[i]+'</span><span class="txt">'+fmtQ(o)+'</span></div>';
    });
  }
  h+='</div>';

  if(!show && q.type==='multi'){
    h+='<div style="margin-top:12px"><button class="btn btn-pri btn-sm" id="study-confirm-btn" onclick="confirmStudyMulti()">'+IC.check+'核对答案</button></div>';
  }

  if(show){
    if(it.graded){
      h+='<div class="verdict show '+(it.ok?'ok':'no')+'">'+(it.ok?IC.check+' 回答正确':IC.x+' 回答错误')+'</div>';
    }
    h+='<div class="explain show"><b>正确答案：</b>'+esc(ansStr(q));
    if(q.kp) h+='<br><b>知识点：</b>'+esc(q.kp);
    h+='<br><b>解析：</b>'+(q.explain?fmtQ(q.explain):'<span style="color:var(--sub)">暂无详细解析</span>')+'</div>';
  }

  h+='<div class="exam-foot"><div class="btns">';
  h+='<button class="btn btn-ghost" onclick="studyJump('+(S.pos-1)+')" '+(S.pos===0?'disabled':'')+'>'+IC.prev+'上一题</button>';
  h+='<button class="btn btn-pri" onclick="studyJump('+(S.pos+1)+')" '+(S.pos===total-1?'disabled':'')+'>下一题'+IC.next+'</button>';
  h+='</div></div></div>';

  // 题目目录（每页100题）
  const pageSize=100;
  const pages=Math.ceil(total/pageSize);
  const curPage=Math.min(S.padPage||0, pages-1);
  const start=curPage*pageSize, end=Math.min(total, start+pageSize);
  h+='<div class="pad" style="margin-top:14px"><div class="pad-t"><span>题目目录（支持快捷键 ← / → 切题）</span><span>'+(S.pos+1)+' / '+total+'</span></div>';
  if(pages>1){
    h+='<div class="pad-pages">';
    for(let p=0;p<pages;p++){
      const ps=p*pageSize+1, pe=Math.min(total,(p+1)*pageSize);
      h+='<button class="'+(p===curPage?'on':'')+'" onclick="setStudyPadPage('+p+')">'+ps+'-'+pe+'</button>';
    }
    h+='</div>';
  }
  h+='<div class="pad-g">';
  for(let i=start;i<end;i++){
    const cls=(i===S.pos?'cur':'')+(STORE.errors.has(S.items[i].qi)?' wrong':'');
    h+='<button class="'+cls+'" onclick="studyJump('+i+')">'+(i+1)+'</button>';
  }
  h+='</div><div class="pad-legend"><span><i class="dot" style="background:var(--pri)"></i>当前</span><span><i class="dot" style="background:var(--err)"></i>错题本标记</span><span><i class="dot" style="background:#fff;border:1px solid #d9e2ee"></i>未标记</span></div></div>';

  $('#view-exam').innerHTML=h;
}
function onStudyPick(el){
  if(!S||S.mode!=='study'||S.showAns) return;
  const it=S.items[S.pos], q=Q[it.qi];
  if(it.graded) return;
  const val=el.dataset.val==='true'?true:(el.dataset.val==='false'?false:parseInt(el.dataset.val));
  if(q.type==='multi'){
    if(it.ans===null) it.ans=[];
    const p=it.ans.indexOf(val);
    if(p>=0) it.ans.splice(p,1); else it.ans.push(val);
    el.classList.toggle('sel');
    return;
  }
  it.ans=val;
  it.graded=true;
  it.ok=(val===q.answer);
  renderStudy();
}
function confirmStudyMulti(){
  if(!S||S.mode!=='study') return;
  const it=S.items[S.pos], q=Q[it.qi];
  if(!it.ans||!it.ans.length) return flash('请先选择答案');
  it.graded=true;
  it.ok=sameSet(it.ans, q.answer);
  renderStudy();
}

/* ============ 交卷 ============ */
function finishExam(auto){
  if(!S) return;
  if(S.mode==='mock'){
    const unanswered=S.items.filter(x=>x.ans===null).length;
    if(!auto && unanswered>0){ if(!confirm('还有 '+unanswered+' 道题未作答，确定交卷？')) return; }
  } else {
    const unanswered=S.items.filter(x=>!x.graded).length;
    if(!auto && unanswered>0){ if(!confirm('还有 '+unanswered+' 道题未作答（将不计分），确定结束？')) return; }
  }
  // 判分
  let correct=0, wrong=0, skipped=0;
  const wrongList=[];
  S.items.forEach(it=>{
    const q=Q[it.qi];
    if(S.mode==='mock'){
      if(it.ans===null){ skipped++; it.graded=true; it.ok=false; return; }
      it.ok=(q.type==='multi')?sameSet(it.ans,q.answer):(it.ans===q.answer);
      it.graded=true;
    }
    if(it.ok) correct++;
    else if(it.graded){ wrong++; wrongList.push(it.qi); recordError(it.qi); }
    else skipped++;
  });
  // 重做错题模式：答对的自动移出错题本
  if(S.mode==='review'){
    let removed=0;
    S.items.forEach(it=>{ if(it.ok && STORE.errors.has(it.qi)){ STORE.errors.delete(it.qi); removed++; } });
    storeSave();
    S._removed=removed;
    if(removed>0) flash(removed+' 道题已从错题本移除');
  }
  const W=S.weights||{single:2,multi:3,judge:1};
  let score=0, full=0;
  S.items.forEach(it=>{ const q=Q[it.qi]; full+=W[q.type]||0; if(it.ok) score+=W[q.type]||0; });
  const duration=Math.round((Date.now()-S.startTs)/1000);
  const rec={ ts:todayStr(), mode:S.mode, title:S.title, total:S.items.length, correct, wrong, skipped,
              percent: S.items.length?Math.round(correct/S.items.length*100):0,
              duration, wrongList, removed:S._removed||0, score, full,
              passed:(S.mode==='mock')?(score>=(S.pass||80)):null, pass:(S.mode==='mock')?(S.pass||80):null,
              weights:W, mockCfg:(S.mode==='mock')?{ns:cfg.mock.ns,nm:cfg.mock.nm,nj:cfg.mock.nj,mustS:cfg.mock.mustS,mustM:cfg.mock.mustM,minutes:cfg.mock.minutes,pass:cfg.mock.pass,wS:cfg.mock.wS,wM:cfg.mock.wM,wJ:cfg.mock.wJ}:null,
              bank:(S.mode==='bank')?cfg.bank.bank:null };
  STORE.history.unshift(rec);
  if(STORE.history.length>200) STORE.history.length=200;
  storeSave();
  if(S.mode==='mock') clearSession();
  clearInterval(timerInt); timerInt=null;
  S._result=rec;
  renderResult(rec);
  view('result');
  S=null;
}

/* ============ 结果页 ============ */
function renderResult(r){
  let h='<div class="card result-hero"><div class="ring" style="--p:'+r.percent+'"><div class="in"><b>'+r.percent+'%</b><span>正确率</span></div></div>';
  if(r.mode==='mock'){
    h+='<div class="score-big">'+r.score+' <small>/ '+r.full+' 分</small></div>';
    h+='<div class="pass-badge '+(r.passed?'ok':'no')+'">'+(r.passed?IC.check+'通过（'+r.pass+' 分及格）':IC.x+'未通过（'+r.pass+' 分及格）')+'</div>';
  } else {
    h+='<div class="score-big">'+r.score+' <small>/ '+r.full+' 分</small></div>';
  }
  h+='<h3>'+esc(r.title)+' · '+todayStr()+'</h3>';
  h+='<div style="margin-top:18px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">';
  h+='<button class="btn btn-pri" onclick="retrySame()">'+IC.refresh+'再考一次</button>';
  h+='<button class="btn btn-ghost" onclick="view(\'home\');renderHome()">回到首页</button>';
  h+=(r.wrongList.length?'<button class="btn btn-danger" onclick="retryWrong()">'+IC.refresh+'重做本次错题</button>':'');
  h+='</div></div>';
  h+='<div class="card"><div class="result-stats">';
  h+='<div class="rstat ok"><b>'+r.correct+'</b><span>答对</span></div>';
  h+='<div class="rstat err"><b>'+r.wrong+'</b><span>答错</span></div>';
  h+='<div class="rstat skp"><b>'+(r.skipped||0)+'</b><span>未答</span></div>';
  h+='<div class="rstat tm"><b>'+fmtClock(r.duration)+'</b><span>用时</span></div>';
  h+='</div></div>';
  if(r.wrongList.length){
    h+='<div class="card"><h3 style="margin-bottom:8px">本次错题（'+r.wrongList.length+' 道，已自动收入错题本）</h3>';
    r.wrongList.forEach(qi=>{
      const q=Q[qi];
      h+='<details class="review"><summary><span class="q-type '+q.type+'">'+TYPE_NAME[q.type]+'</span> '+esc(q.q)+'</summary><div class="rv-body">';
      h+='<div class="rv-line"><span class="tag">来源</span>'+esc(BANK_NAME[q.bank]||q.bank)+'</div>';
      h+='<div class="rv-line ok"><span class="tag">正确答案</span>'+esc(ansStr(q))+'</div>';
      if(q.explain) h+='<div class="rv-line"><span class="tag">解析</span>'+fmtQ(q.explain)+'</div>';
      h+='</div></details>';
    });
    h+='</div>';
  }
  h+='<div class="card" style="text-align:center"><span class="hint">成绩已保存到「历史记录」'+(r.mode==='review'&&r.removed>0?'，'+r.removed+' 道错题已移出':(r.mode==='review'?'':'，错题已自动收录'))+'</span></div>';
  $('#view-result').innerHTML=h;
}
function retrySame(){
  const last=STORE.history[0];
  if(!last) return;
  if(last.mode==='mock'&&last.mockCfg){ cfg.mock=Object.assign({},cfg.mock,last.mockCfg); goSetup('mock'); }
  else if(last.mode==='bank'){ cfg.bank.bank=last.bank; goSetup('bank'); }
  else goSetup('practice');
}
function retryWrong(){
  const last=STORE.history[0];
  if(!last||!last.wrongList.length) return;
  const items=last.wrongList.map(qi=>({qi,q:Q[qi]}));
  beginSession({mode:'review', title:'重做错题（'+items.length+' 题）', items, timerEnd:0});
}

/* ============ 错题本 ============ */
function setErrFilter(t){ errFilterType=t; renderErrors(); }
function renderErrors(){
  const allList=[...STORE.errors].filter(qi=>Q[qi]);
  const list=errFilterType==='all'?allList:allList.filter(qi=>Q[qi].type===errFilterType);
  let h='<h2 class="sec">错题本 <span class="badge">'+allList.length+' 题</span></h2>';
  if(!allList.length){
    h+='<div class="card"><div class="empty"><div class="big">'+IC.emptyOk+'</div><p>错题本是空的，继续保持！<br>做题时答错的题目会自动收录到这里，方便集中复习。</p></div></div>';
  } else {
    h+='<div class="card"><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span class="hint" style="flex:1;margin:0">错题自动收录，可在下方单独移出或重做；全部重做后答对的题目会自动移出错题本。</span>';
    h+='<button class="btn btn-pri" onclick="reworkAllErrors()">'+IC.refresh+'重做全部（'+allList.length+'题）</button>';
    h+='<button class="btn btn-danger" onclick="clearErrors()">'+IC.trash+'清空错题本</button></div>';
    h+='<div class="err-filter" style="margin-top:12px;margin-bottom:0">';
    [['all','全部 ('+allList.length+')'],['single','单选 ('+allList.filter(i=>Q[i].type==='single').length+')'],['multi','多选 ('+allList.filter(i=>Q[i].type==='multi').length+')'],['judge','判断 ('+allList.filter(i=>Q[i].type==='judge').length+')']].forEach(([k,lb])=>{
      h+='<div class="chip '+(errFilterType===k?'on':'')+'" onclick="setErrFilter(\''+k+'\')">'+lb+'</div>';
    });
    h+='</div></div>';
    list.forEach(qi=>{
      const q=Q[qi];
      h+='<div class="list-item"><div class="li-top"><span class="q-type '+q.type+'">'+TYPE_NAME[q.type]+'</span><div><div class="li-q">'+fmtQ(q.q)+'</div>';
      h+='<div class="meta-line"><span style="color:var(--ok)">'+IC.check+esc(ansStr(q))+'</span>'+bankTag(q,false)+'</div>';
      if(q.explain) h+='<div class="meta-line"><span style="color:var(--sub)">解析：'+fmtQ(q.explain)+'</span></div>';
      h+='</div></div><div class="op-btns">';
      h+='<button onclick="reworkOne('+qi+')">'+IC.refresh+'重做此题</button>';
      h+='<button class="danger" onclick="removeError('+qi+')">移除</button>';
      h+='</div></div>';
    });
  }
  $('#view-errors').innerHTML=h;
  view('errors');
}
function removeError(qi){ STORE.errors.delete(qi); storeSave(); renderErrors(); flash('已移出错题本'); }
function clearErrors(){
  if(!STORE.errors.size) return;
  if(!confirm('确定清空全部 '+STORE.errors.size+' 道错题？')) return;
  STORE.errors.clear(); storeSave(); renderErrors(); flash('错题本已清空');
}
function reworkOne(qi){
  beginSession({mode:'review', title:'重做错题', items:[{qi,q:Q[qi]}], timerEnd:0});
}
function reworkAllErrors(){
  const list=[...STORE.errors].filter(qi=>Q[qi]);
  if(!list.length) return flash('错题本是空的');
  const items=list.map(qi=>({qi,q:Q[qi]}));
  beginSession({mode:'review', title:'重做错题（'+items.length+' 题）', items, timerEnd:0});
}

/* ============ 历史记录 ============ */
function renderHistory(){
  const list=STORE.history;
  let h='<h2 class="sec">历史记录 <span class="badge">'+list.length+' 次</span></h2>';
  if(!list.length){
    h+='<div class="card"><div class="empty"><div class="big">'+IC.emptyBox+'</div><p>还没有考试记录。<br>完成一次练习测试或模拟考试后，成绩会自动保存到这里。</p></div></div>';
  } else {
    h+='<div class="card" style="display:flex;justify-content:flex-end"><button class="btn btn-danger" onclick="clearHistory()">'+IC.trash+'清空全部记录</button></div>';
    list.forEach((r,i)=>{
      const modeName={practice:'练习',bank:'题库',mock:'模拟',review:'错题重做'}[r.mode]||r.mode;
      h+='<div class="list-item"><div class="li-top"><span class="q-type">'+modeName+'</span><div><div class="li-q">'+esc(r.title)+'</div>';
      h+='<div class="meta-line">';
      if(r.mode==='mock'){
        h+='<span class="hist-score '+(r.passed?'':'no')+'">'+r.score+' / '+r.full+' 分</span><span class="pass-mini '+(r.passed?'ok':'no')+'">'+(r.passed?'通过':'未通过')+'（'+r.pass+' 分及格）</span>';
      } else {
        h+='<span class="hist-score '+(r.percent<60?'no':'')+'">'+r.percent+'%</span><span>'+r.score+' / '+r.full+' 分</span>';
      }
      h+='<span>正确 '+r.correct+' · 错误 '+r.wrong+' · 未答 '+(r.skipped||0)+'</span><span>共 '+r.total+' 题</span><span>用时 '+fmtClock(r.duration)+'</span><span>'+esc(r.ts)+'</span></div>';
      if(r.wrongList.length) h+='<details class="review"><summary>本次错题 '+r.wrongList.length+' 道（展开查看）</summary><div class="rv-body">'+r.wrongList.slice(0,30).map(qi=>{
        const q=Q[qi]; if(!q) return '';
        return '<div class="rv-q" style="margin-bottom:8px">'+esc(q.q)+'<br><span style="color:var(--ok);font-size:12.5px">'+IC.check+esc(ansStr(q))+'</span></div>';
      }).join('')+(r.wrongList.length>30?'<div class="hint">… 其余 '+(r.wrongList.length-30)+' 道略</div>':'')+'</div></details>';
      h+='</div></div><div class="op-btns" style="margin-top:4px"><button class="danger" onclick="removeHistory('+i+')">删除该条</button></div></div>';
    });
  }
  $('#view-history').innerHTML=h;
  view('history');
}
function removeHistory(i){ STORE.history.splice(i,1); storeSave(); renderHistory(); flash('记录已删除'); }
function clearHistory(){
  if(!STORE.history.length) return;
  if(!confirm('确定清空全部 '+STORE.history.length+' 条记录？')) return;
  STORE.history=[]; storeSave(); renderHistory(); flash('历史记录已清空');
}


/* ============ 题目导入 ============ */
let _importPending = null;

function renderImport(){
  const customByBank = {};
  CUSTOM_Q.forEach(q=>{ const b=q.bank||'自定义题库'; customByBank[b]=(customByBank[b]||0)+1; });
  let h='<h2 class="sec">题目导入 <span class="badge">支持 JSON / CSV</span></h2>';

  h+='<div class="card">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">';
  h+='<h3 style="font-size:16px">1. 选择文件或粘贴题目内容</h3>';
  h+='<div class="tpl-row"><span class="hint" style="margin:0">模板下载：</span>';
  h+='<button class="btn btn-ghost btn-sm" onclick="downloadTemplate(\'json\')">'+IC.file+'JSON 模板</button>';
  h+='<button class="btn btn-ghost btn-sm" onclick="downloadTemplate(\'csv\')">'+IC.file+'CSV 模板</button></div></div>';

  h+='<div class="import-box" id="import-drop" onclick="$(\'#import-file\').click()">';
  h+='<input type="file" id="import-file" accept=".json,.csv,.txt" onchange="onImportFile(this.files[0])">';
  h+='<div style="margin-bottom:8px;color:var(--pri2)">'+IC.upload+'</div>';
  h+='<div style="font-weight:600;font-size:14.5px">点击选择文件，或将 .json / .csv 文件拖拽到此处</div>';
  h+='<div class="hint">纯本地浏览器解析，不上传任何数据</div></div>';

  h+='<div style="margin-top:14px"><label class="lbl">或直接粘贴 JSON / CSV 内容</label>';
  h+='<textarea class="import-area" id="import-text" placeholder="粘贴 JSON 数组或 CSV 表格内容（含表头：题型,题干,选项A,选项B,选项C,选项D,答案,解析,知识点,难度,题库）"></textarea></div>';

  h+='<div style="margin-top:12px;display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap">';
  h+='<div><label class="lbl">默认题库名称（题目未指定时使用）</label><input class="kw-input" style="width:220px" type="text" id="import-def-bank" value="自定义题库"></div>';
  h+='<button class="btn btn-pri" onclick="parseImportText()">'+IC.search+'解析并预览</button>';
  h+='</div>';

  h+='<div id="import-preview-box"></div>';
  h+='</div>';

  h+='<div class="card"><h3 style="font-size:16px;margin-bottom:10px">2. 已导入的自定义题目 <span class="badge" style="font-size:12px;font-weight:600;color:var(--pri);background:#e3eefb;border:1px solid #c8dff7;padding:2px 9px;border-radius:16px">'+CUSTOM_Q.length+' 题</span></h3>';
  if(!CUSTOM_Q.length){
    h+='<p class="hint" style="margin:0">暂无自定义导入题目。导入后的题目会自动保存在浏览器本地，可直接用于学习模式、练习测试和题库测试。</p>';
  } else {
    h+='<div class="bank-grid" style="margin-bottom:12px">';
    Object.keys(customByBank).forEach(b=>{
      h+='<div class="bank-card" style="cursor:default"><div class="bc-name">'+esc(b)+'</div><div class="bc-nums">已导入 '+customByBank[b]+' 题</div></div>';
    });
    h+='</div>';
    h+='<div style="display:flex;gap:10px;flex-wrap:wrap">';
    h+='<button class="btn btn-ghost btn-sm" onclick="exportCustomQ()">'+IC.download+'导出自定义题目 (JSON)</button>';
    h+='<button class="btn btn-danger btn-sm" onclick="clearCustomQ()">'+IC.trash+'清空全部自定义题目</button></div>';
  }
  h+='</div>';

  $('#view-import').innerHTML=h;
  _importPending=null;

  const drop=$('#import-drop');
  if(drop){
    drop.addEventListener('dragover',e=>{ e.preventDefault(); drop.classList.add('drag'); });
    drop.addEventListener('dragleave',()=>{ drop.classList.remove('drag'); });
    drop.addEventListener('drop',e=>{
      e.preventDefault(); drop.classList.remove('drag');
      if(e.dataTransfer.files && e.dataTransfer.files[0]) onImportFile(e.dataTransfer.files[0]);
    });
  }
  view('import');
}

function onImportFile(file){
  if(!file) return;
  const reader=new FileReader();
  reader.onload=e=>{
    const txt=String(e.target.result||'').replace(/^\uFEFF/,'');
    const ta=$('#import-text');
    if(ta) ta.value=txt;
    parseImportText();
  };
  reader.readAsText(file, 'utf-8');
}

function parseCSVRows(text){
  const rows=[]; let row=[]; let cur=''; let inQ=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i], nx=text[i+1];
    if(inQ){
      if(ch==='"' && nx==='"'){ cur+='"'; i++; }
      else if(ch==='"'){ inQ=false; }
      else cur+=ch;
    } else {
      if(ch==='"'){ inQ=true; }
      else if(ch===','){ row.push(cur.trim()); cur=''; }
      else if(ch==='\r' && nx==='\n'){ row.push(cur.trim()); rows.push(row); row=[]; cur=''; i++; }
      else if(ch==='\n' || ch==='\r'){ row.push(cur.trim()); rows.push(row); row=[]; cur=''; }
      else cur+=ch;
    }
  }
  if(cur.length>0 || row.length>0){ row.push(cur.trim()); rows.push(row); }
  return rows.filter(r=>r.some(c=>c!==''));
}

function normType(v){
  const s=String(v||'').trim().toLowerCase();
  if(s==='single'||s==='单选'||s==='单选题') return 'single';
  if(s==='multi'||s==='多选'||s==='多选题') return 'multi';
  if(s==='judge'||s==='判断'||s==='判断题') return 'judge';
  return '';
}

function normAnswer(type, rawAns, optLen){
  if(type==='judge'){
    if(typeof rawAns==='boolean') return rawAns;
    const s=String(rawAns||'').trim().toLowerCase();
    if(['true','1','对','正确','是','√','✔','t','y','yes'].includes(s)) return true;
    if(['false','0','错','错误','否','×','✘','f','n','no'].includes(s)) return false;
    return null;
  }
  const parseOne=x=>{
    if(typeof x==='number' && Number.isInteger(x)) return (x>=0 && x<optLen)?x:null;
    const s=String(x||'').trim().toUpperCase();
    if(/^\d+$/.test(s)){ const n=parseInt(s,10); return (n>=0 && n<optLen)?n:null; }
    if(/^[A-P]$/.test(s)){ const idx=KEY_STR.indexOf(s); return (idx>=0 && idx<optLen)?idx:null; }
    return null;
  };
  if(type==='single'){
    if(Array.isArray(rawAns)) return rawAns.length===1?parseOne(rawAns[0]):null;
    return parseOne(rawAns);
  }
  if(type==='multi'){
    let parts=[];
    if(Array.isArray(rawAns)) parts=rawAns;
    else {
      const s=String(rawAns||'').trim().toUpperCase();
      if(/^[A-P]+$/.test(s)) parts=s.split('');
      else parts=s.split(/[,，;；\s|]+/).filter(Boolean);
    }
    const idxs=[...new Set(parts.map(parseOne).filter(x=>x!==null))];
    return idxs.length?idxs.sort((a,b)=>a-b):null;
  }
  return null;
}

function normDiff(v){
  const s=String(v||'').trim();
  return ['易','中','难'].includes(s)?s:'中';
}

function normalizeQuestionObj(raw, defBank){
  if(!raw || typeof raw!=='object') return null;
  const type=normType(raw.type||raw['题型']);
  const qText=String(raw.q||raw['题干']||raw.question||'').trim();
  if(!type || !qText) return null;

  let options=[];
  if(type==='judge'){
    options=['正确','错误'];
  } else {
    if(Array.isArray(raw.options)){
      options=raw.options.map(x=>String(x||'').trim()).filter(Boolean);
    } else {
      for(let i=0;i<16;i++){
        const k=KEY_STR[i];
        const val=raw['选项'+k] ?? raw['option'+k] ?? raw[k];
        if(val!==undefined && String(val).trim()!=='') options.push(String(val).trim());
      }
    }
    if(options.length<2) return null;
  }

  const ansRaw=(raw.answer!==undefined)?raw.answer:raw['答案'];
  const answer=normAnswer(type, ansRaw, options.length);
  if(answer===null) return null;

  return {
    type,
    q: qText,
    options,
    answer,
    explain: String(raw.explain||raw['解析']||'').trim(),
    kp: String(raw.kp||raw['知识点']||'').trim(),
    diff: normDiff(raw.diff||raw['难度']),
    bank: String(raw.bank||raw['题库']||defBank||'自定义题库').trim() || '自定义题库'
  };
}

function parseImportText(){
  const raw=($('#import-text')?.value||'').replace(/^\uFEFF/,'').trim();
  const box=$('#import-preview-box');
  if(!raw){ box.innerHTML='<div class="import-preview err">请先选择文件或粘贴题目内容。</div>'; _importPending=null; return; }
  const defBank=($('#import-def-bank')?.value||'').trim()||'自定义题库';
  let list=[]; let invalid=0;

  if(raw.startsWith('[') || raw.startsWith('{')){
    try{
      const parsed=JSON.parse(raw);
      const arr=Array.isArray(parsed)?parsed:(Array.isArray(parsed.data)?parsed.data:[parsed]);
      arr.forEach(item=>{
        const norm=normalizeQuestionObj(item, defBank);
        if(norm) list.push(norm); else invalid++;
      });
    }catch(e){
      box.innerHTML='<div class="import-preview err">JSON 格式解析失败：'+esc(e.message)+'</div>';
      _importPending=null;
      return;
    }
  } else {
    const rows=parseCSVRows(raw);
    if(rows.length<2){
      box.innerHTML='<div class="import-preview err">未能识别为有效的 JSON 或 CSV（CSV 需包含表头行和至少 1 行数据）。</div>';
      _importPending=null;
      return;
    }
    const headers=rows[0].map(h=>h.replace(/^\uFEFF/,'').trim());
    for(let r=1;r<rows.length;r++){
      const obj={};
      headers.forEach((h,idx)=>{ obj[h]=rows[r][idx]??''; });
      const norm=normalizeQuestionObj(obj, defBank);
      if(norm) list.push(norm); else invalid++;
    }
  }

  if(!list.length){
    box.innerHTML='<div class="import-preview err">未解析到有效题目（跳过无效记录 '+invalid+' 条），请检查字段格式或下载模板对照。</div>';
    _importPending=null;
    return;
  }
  _importPending=list;
  const cnt=t=>list.filter(x=>x.type===t).length;
  const bks=[...new Set(list.map(x=>x.bank))];
  let h='<div class="import-preview">';
  h+='<div><b>解析成功：共 '+list.length+' 道有效题目</b>'+(invalid?'（已跳过无效 '+invalid+' 条）':'')+'</div>';
  h+='<div style="margin-top:4px">题型分布：单选 '+cnt('single')+' · 多选 '+cnt('multi')+' · 判断 '+cnt('judge')+'</div>';
  h+='<div>目标题库：'+bks.map(b=>esc(b)).join('、')+'</div>';
  h+='<div class="preview-sample"><b>预览前 '+Math.min(3,list.length)+' 题：</b>';
  list.slice(0,3).forEach((q,idx)=>{ h+='<div>'+(idx+1)+'. ['+TYPE_NAME[q.type]+'] '+esc(q.q)+'</div>'; });
  h+='</div>';
  h+='<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">';
  h+='<button class="btn btn-pri btn-sm" onclick="confirmImport()">'+IC.check+'确认导入到题库</button>';
  h+='<button class="btn btn-ghost btn-sm" onclick="$(\'#import-preview-box\').innerHTML=\'\';_importPending=null">取消</button>';
  h+='</div></div>';
  box.innerHTML=h;
}

function confirmImport(){
  if(!_importPending || !_importPending.length) return;
  const added=_importPending.length;
  CUSTOM_Q=CUSTOM_Q.concat(_importPending);
  saveCustomQ(CUSTOM_Q);
  Q=[...BASE_Q, ...CUSTOM_Q];
  rebuildBanks();
  _importPending=null;
  flash('成功导入 '+added+' 道题目');
  renderImport();
}

function clearCustomQ(){
  if(!CUSTOM_Q.length) return;
  if(!confirm('确定清空全部 '+CUSTOM_Q.length+' 道自定义导入题目？')) return;
  CUSTOM_Q=[];
  saveCustomQ(CUSTOM_Q);
  Q=[...BASE_Q];
  rebuildBanks();
  let changed=false;
  for(const qi of [...STORE.errors]){ if(qi>=Q.length){ STORE.errors.delete(qi); changed=true; } }
  if(changed) storeSave();
  flash('已清空自定义题目');
  renderImport();
}

function exportCustomQ(){
  if(!CUSTOM_Q.length) return flash('没有可导出的自定义题目');
  const blob=new Blob([JSON.stringify(CUSTOM_Q, null, 2)], {type:'application/json;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='custom_questions.json';
  a.click();
  URL.revokeObjectURL(a.href);
}

function downloadTemplate(fmt){
  let content='', fname='', mime='';
  if(fmt==='json'){
    const sample=[
      {type:'single',q:'Git 中用于查看提交历史记录的命令是？',options:['git status','git log','git diff','git branch'],answer:1,explain:'git log 用于查看提交历史。',kp:'GIT',diff:'易',bank:'自定义题库'},
      {type:'multi',q:'以下哪些属于 HTTP 常见请求方法？',options:['GET','POST','FETCH','DELETE'],answer:[0,1,3],explain:'GET、POST、DELETE 均为标准 HTTP 方法。',kp:'HTTP基础',diff:'中',bank:'自定义题库'},
      {type:'judge',q:'HTTPS 默认使用 443 端口。',answer:true,explain:'HTTP 默认 80，HTTPS 默认 443。',kp:'网络基础',diff:'易',bank:'自定义题库'}
    ];
    content=JSON.stringify(sample, null, 2);
    fname='quiz_import_template.json';
    mime='application/json;charset=utf-8';
  } else {
    content='\uFEFF题型,题干,选项A,选项B,选项C,选项D,答案,解析,知识点,难度,题库\n'
      +'单选,Git 中用于查看提交历史记录的命令是？,git status,git log,git diff,git branch,B,git log 用于查看提交历史。,GIT,易,自定义题库\n'
      +'多选,以下哪些属于 HTTP 常见请求方法？,GET,POST,FETCH,DELETE,ABD,GET/POST/DELETE 均为标准 HTTP 方法。,HTTP基础,中,自定义题库\n'
      +'判断,HTTPS 默认使用 443 端口。,,,,,正确,HTTP 默认 80，HTTPS 默认 443。,网络基础,易,自定义题库\n';
    fname='quiz_import_template.csv';
    mime='text/csv;charset=utf-8';
  }
  const blob=new Blob([content], {type:mime});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=fname;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ============ 模拟考试持久化 ============ */
function saveSession(){
  if(!S||S.mode!=='mock') return;
  const remain=Math.max(0,Math.round((S.timerEnd-Date.now())/1000));
  localStorage.setItem(LS_SESSION, JSON.stringify({
    title:S.title, items:S.items.map(x=>x.qi), answers:S.items.map(x=>x.ans),
    remain, startTs:S.startTs, total:S.items.length, weights:S.weights, pass:S.pass
  }));
}
function loadSession(){
  try{ const o=JSON.parse(localStorage.getItem(LS_SESSION)||'null'); return o; }catch(e){ return null; }
}
function clearSession(){ localStorage.removeItem(LS_SESSION); }
function resumeMock(){
  const sess=loadSession(); if(!sess) return;
  const items=sess.items.map((qi,i)=>({qi, q:Q[qi], ans:sess.answers[i], graded:false, ok:false, must:false}));
  if(items.some(x=>!x.q)){ flash('题库数据异常，无法恢复'); clearSession(); return; }
  items.forEach(it=>{ if(Q[it.qi]&&Q[it.qi].bank==='研发工具') it.must=true; });
  S={mode:'mock', title:sess.title, items, pos:0, timerEnd:Date.now()+sess.remain*1000, startTs:sess.startTs, checked:false, weights:sess.weights, pass:sess.pass};
  clearInterval(timerInt); timerInt=null;
  renderExam(); view('exam'); startTimer();
  flash('已恢复模拟考试，剩余 '+fmtClock(sess.remain));
}
function discardMock(){ clearSession(); renderHome(); flash('已放弃该场模拟考试'); }

/* ============ 导航 ============ */
document.addEventListener('click',e=>{
  const nav=e.target.closest('[data-nav]');
  if(nav){ const n=nav.dataset.nav; if(n==='home'){renderHome();view('home');} else if(n==='import'){renderImport();} else if(n==='errors'){renderErrors();} else if(n==='history'){renderHistory();} }
});
window.addEventListener('beforeunload',()=>{ if(S&&S.mode==='mock') saveSession(); });
document.addEventListener('keydown',e=>{
  if(!S) return;
  if(e.target && (e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')) return;
  if(S.mode==='study'){
    if(e.key==='ArrowLeft'){ e.preventDefault(); studyJump(S.pos-1); }
    else if(e.key==='ArrowRight'){ e.preventDefault(); studyJump(S.pos+1); }
    else if(e.key===' '){ e.preventDefault(); toggleStudyAns(); }
    return;
  }
  if(e.key==='ArrowLeft'){ e.preventDefault(); jumpTo(S.pos-1); }
  else if(e.key==='ArrowRight'){ e.preventDefault(); jumpTo(S.pos+1); }
  else if(/^[1-9]$/.test(e.key)){
    const opts=$$('#opts .opt');
    const idx=parseInt(e.key,10)-1;
    if(opts[idx]) opts[idx].click();
  } else if(e.key==='Enter'){
    const cbtn=$('#confirm-btn');
    if(cbtn && !cbtn.disabled) cbtn.click();
  }
});

/* ============ 启动 ============ */
renderHome();
view('home');