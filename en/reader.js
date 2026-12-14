'use strict';

const $ = (q, p = document) => p.querySelector(q);
const main = $('#main');
const byNumber = new Map(fables.map(f => [f.number, f]));
const fields = [...new Set(fables.map(f => f.field))];
const storage = {
  get(key, fallback) {
    try { return localStorage.getItem('ff-en-' + key) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('ff-en-' + key, value); } catch {}
  }
};
const read = new Set(storage.get('read','').split(',').filter(id => byNumber.has(id)));
let current = null;
let selected = 'All topics';
let featured = 0;
let last = storage.get('last','');
let size = Math.max(17, Math.min(26, Number(storage.get('size',20)) || 20));
const next = '<span aria-hidden="true">\u2192</span>';
const prev = '<span aria-hidden="true">\u2190</span>';
function art(f, priority = false) {
  const url = '../assets/story-' + f.number;
  return `<picture><source media="(max-width: 640px)" type="image/avif" srcset="${url}-mobile.avif"><source media="(max-width: 640px)" srcset="${url}-mobile.jpg"><img src="${url}.webp" alt="${f.alt}" width="1536" height="1024" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}></picture>`;
}
function feature() {
  const f = fables[featured];
  $('#lead').innerHTML = art(f,true) + `<div class="wrap lead-copy"><div class="over">Fable ${f.number} <b></b> ${f.concept}</div>
    <h1>${f.title}</h1><p>${f.question}</p>
    <a class="start" href="#${f.number}">Read the story ${next}</a></div>`;
}
function showLibrary() {
  const list = fables.filter(f => selected === 'All topics' || selected === f.field);
  $('#library').innerHTML = list.map(f => `<li><a href="#${f.number}">
    ${art(f)}
    <div class="over"><span>${f.number}</span> ${f.concept}${read.has(f.number) ? '<em>Read \u2713</em>' : ''}</div>
    <h3>${f.title}</h3>
    <p>${f.question}</p>
    </a></li>`).join('');
  $('#count').textContent = list.length + ' stories' + (read.size ? ' \u00b7 ' + read.size + ' of 15 read' : '');
}
function home() {
  document.title = 'Financial Fables \u00b7 Fifteen illustrated stories';
  $('#lang').href = '../' + (location.hash === '#stories' ? '#stories' : '#home');
  const resume = byNumber.get(last);
  main.innerHTML = `<section class="feature" aria-label="Featured stories">
    <div id="lead" aria-live="polite"></div>
    <div class="pager wrap"><button class="turn" data-turn="-1" aria-label="Previous featured story">${prev}</button><button class="turn" data-turn="1" aria-label="Next featured story">${next}</button></div>
    </section>
    <section class="wrap collection" id="stories" tabindex="-1">
      ${resume ? `<a class="resume" href="#${last}">${read.has(last) ? 'Last read' : 'Resume'} \u00b7 ${resume.title} ${next}</a>` : ''}
      <div class="shelf"><div><h2>The collection</h2><p id="count" role="status"></p></div>
      <select aria-label="Filter by topic" id="topic">${['All topics',...fields].map(s=>`<option ${selected===s?'selected':''}>${s}</option>`).join('')}</select></div>
      <ul id="library"></ul>
    </section>`;
  $('#topic').onchange = e => { selected = e.target.value; showLibrary(); };
  feature();
  showLibrary();
}
function setSize() {
  document.documentElement.style.setProperty('--size', size+'px');
  for (const el of document.querySelectorAll('[data-zoom]')) el.disabled = size===Number(el.dataset.limit);
}
function setTheme(dark) {
  document.documentElement.dataset.theme = dark?'dark':'light';
  $('#night').setAttribute('aria-pressed',String(dark));
  $('#night').title = dark ? 'Use light paper' : 'Use dark paper';
}
function chapter(f) {
  const i = fables.indexOf(f);
  const before = fables[i-1], after = fables[i+1];
  document.title = f.title + ' \u00b7 Financial Fables';
  $('#lang').href = '../#' + f.number;
  last = f.number;
  storage.set('last',last);
  const quiz = f.quiz;
  main.innerHTML = `<article>
    <header class="chapter wrap"><div><a class="over" href="#stories">${prev} Library</a>
    <div class="over">Fable ${f.number} / 15 <b></b> ${f.field}</div>
    <h1>${f.title}</h1><p>${f.question}</p></div>${art(f,true)}</header>
    <div class="paper wrap">
    <aside><div class="controls"><span>Text size</span>
      <button class="plain" data-zoom="-1" data-limit="17" aria-label="Decrease text size">A\u2212</button>
      <button class="plain" data-zoom="1" data-limit="26" aria-label="Increase text size">A+</button></div>
      <button class="plain" data-jump="idea">The idea \u2193</button>
      <button class="plain" data-jump="quiz">The question \u2193</button>
    </aside>
    <div class="column"><div class="prose">${f.body.map(p=>'<p>'+p+'</p>').join('')}</div>
    ${f.number==='14' ? '<section id="replay" tabindex="-1"></section>' : ''}
    <section id="idea" tabindex="-1"><div class="over">The idea</div>
    <h2>${f.concept}</h2>${f.lesson.map(p=>'<p>'+p+'</p>').join('')}</section>
    <section id="quiz" aria-labelledby="prompt" tabindex="-1">
      <div class="over">A different setting</div>
      <h2 id="prompt">${quiz.q}</h2>
      <div class="answers">${quiz.options.map((opt,k)=>`<button data-pick="${k}"><b>${'ABC'[k]}</b>${opt}</button>`).join('')}</div>
      <div id="feedback" role="status" aria-live="polite"></div>
      <button class="plain reset" id="retry" hidden>Try again \u21ba</button>
    </section>
    <nav class="siblings" aria-label="More stories">
      ${before ? `<a href="#${before.number}"><span>${prev} Previous</span>${before.title}</a>` : '<a href="#stories">\u2190 Library</a>'}
      ${after ? `<a href="#${after.number}"><span>Next ${next}</span>${after.title}</a>` : '<a href="#stories">All stories \u2197</a>'}
    </nav></div></div>
  </article>`;
  if (f.number==='14') mountReplay();
  setSize();
}
function answer(k) {
  const {quiz:q,number} = current;
  const correct = k === q.correct;
  for(const el of document.querySelectorAll('[data-pick]')) {
    el.disabled = true;
    const index = +el.dataset.pick;
    if(index===q.correct) el.classList.add('right');
    else if(index===k) el.classList.add('wrong');
  }
  $('#feedback').innerHTML = '<strong>' + (correct ? 'Correct.' : 'The answer is '+ 'ABC'[q.correct]+'.')+'</strong> '+q.why;
  $('#retry').hidden = false;
  read.add(number);
  storage.set('read',[...read].join(','));
}
// One illustrative ordering consistent with the two ten-round totals in Fable 14.
function mountReplay() {
  const turns = 'HTHTHHTHTH' + 'THTTHTHTHT';
  const balances = [100];
  for (const turn of turns) balances.push(balances.at(-1)*(turn==='H' ? 1.6 : 0.5));
  const y = value => 200 - 185*value/Math.max(...balances);
  const points = balances.map((v,i)=>[12+i*28.8, y(v)]);
  const panel = $('#replay');
  panel.innerHTML = `<div class="over">The second room</div>
    <h2>Follow one account</h2>
    <p>Slide through one possible order of Chen's twenty tosses. Each round starts with the last balance.</p>
    <div class="balance"><output id="sum" for="turn"></output><span id="record"></span></div>
    <svg viewBox="0 0 600 215" role="img" aria-label="The account begins at 100 coins, reaches 104.86 after ten tosses and ends at 10.74 after twenty.">
      <path d="M12 ${y(100)} H588" stroke="currentColor" stroke-dasharray="4 6" opacity=".45"/>
      <polyline points="${points.join(' ')}" fill="none" stroke="currentColor" opacity=".22" stroke-width="3"/>
      <polyline id="path" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>
      <circle id="spot" r="6" fill="currentColor"/>
    </svg>
    <input type="range" min="0" max="20" value="10" step="1" aria-label="Number of tosses" id="turn">
    <div class="turn-labels"><span>Start</span><strong id="step"></strong><span>20 tosses</span></div>
    <div class="action-row"><button type="button" id="backOne">\u2190 Back</button>
    <button type="button" id="nextOne">Next toss \u2192</button></div>`;
  const slider = $('#turn');
  function draw() {
    const k=Number(slider.value);
    const heads=turns.slice(0,k).split('H').length-1;
    const record=heads+' '+(heads===1?'head':'heads')+' / '+(k-heads)+' '+(k-heads===1?'tail':'tails');
    $('#record').textContent=record;
    $('#step').textContent='Toss '+k;
    $('#sum').value=balances[k].toFixed(2)+' coins';
    slider.setAttribute('aria-valuetext','Toss '+k+', '+record+', '+$('#sum').value);
    $('#path').setAttribute('points',points.slice(0,k+1).join(' '));
    $('#spot').setAttribute('cx',points[k][0]);
    $('#spot').setAttribute('cy',points[k][1]);
    $('#backOne').disabled=k===0;
    $('#nextOne').disabled=k===20;
  }
  slider.oninput=draw;
  $('#backOne').onclick=()=>{ slider.stepDown(); draw(); };
  $('#nextOne').onclick=()=>{ slider.stepUp(); draw(); };
  draw();
}

function progress() {
  const p = $('#progress');
  p.hidden = !current;
  if (current) p.style.transform = 'scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')';
}
function route() {
  const replay = location.hash==='#14/replay';
  current = byNumber.get(replay ? '14' : location.hash.slice(1)) ?? null;
  if(current) chapter(current); else home();
  const anchor = replay ? $('#replay') : location.hash==='#stories' ? $('#stories') : main;
  anchor.focus({preventScroll:true});
  if(anchor===main) window.scrollTo(0,0); else anchor.scrollIntoView();
  progress();
}
document.addEventListener('click',ev=>{
  const button=ev.target.closest('button');
  if(!button || button.disabled) return;
  const data=button.dataset;
  if(button.id==='night') {
    setTheme(document.documentElement.dataset.theme!=='dark');
    storage.set('theme',document.documentElement.dataset.theme);
  } else if(data.turn) {
    featured=(featured+fables.length+Number(data.turn))%fables.length;
    feature();
  } else if(data.zoom) {
    size+=Number(data.zoom);
    setSize();
    storage.set('size',size);
    progress();
  } else if(data.jump) {
    const part=document.getElementById(data.jump);
    part.focus({preventScroll:true});
    part.scrollIntoView();
  } else if(data.pick!==undefined) answer(+data.pick);
  else if(button.id==='retry') {
    $('#feedback').textContent='';
    $('#retry').hidden=true;
    for(const el of document.querySelectorAll('[data-pick]')) {
      el.disabled=false;
      el.classList.remove('wrong','right');
    }
    $('[data-pick]').focus();
  }
});
document.addEventListener('keydown',ev=>{
  if(!current||ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.target.matches('input,textarea,select')) return;
  const i=fables.indexOf(current);
  if(ev.key==='Escape') location.hash='stories';
  if(ev.key==='ArrowLeft'&&i>0) location.hash=fables[i-1].number;
  if(ev.key==='ArrowRight'&&i+1<fables.length) location.hash=fables[i+1].number;
});
if('scrollRestoration' in history) history.scrollRestoration='manual';
setTheme(storage.get('theme','light')==='dark');
window.addEventListener('scroll',progress,{passive:true});
window.addEventListener('resize',progress);
window.addEventListener('hashchange',route);
route();
