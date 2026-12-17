'use strict';
const $ = id => document.getElementById(id);
const site = 'https://www.crafttrendfair.co.kr';
const zones = {
  A:['테이블웨어·주방용품','#f2d977'], B:['오브제·데코레이션','#efb5cb'],
  C:['매개관','#cdb388'], D:['패션·장신구','#b3d7ca'],
  E:['생활·사무용품','#43a99b'], F:['가구·조명','#7bcac3'], G:['갤러리관','#af9c85']
};
const icons = {
  heart:'M20.8 4.7a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M8 3v4M16 3v4',
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16',
  route:'M8 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm0 0h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9m5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9Q3 9 6 4q3-4 6 5 3-9 6-5 3 5-6 5Z',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10v.3',
  moon:'M21 14A9.5 9.5 0 0 1 10 3A9.2 9.2 0 1 0 21 14Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  hand:'M8 14V4a2 2 0 0 1 4 0v8-4a2 2 0 0 1 4 0v4-2a2 2 0 0 1 4 0v6a6 6 0 0 1-6 6h-1q-4 0-6-3l-4-6q0-3 3-1Z',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  close:'M5 5l14 14M19 5 5 19',external:'M6 18 18 6M6 6h12v12',check:'M4 12l5 5L20 6'
};
function icon(key) {
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(node => node.outerHTML = icon(node.dataset.icon));
const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const byNo = new Map(booths.map(b => [b.no,b]));
const tidy = text => text.toLowerCase().replace(/[\s·\-./]/g,'');
const specials = {
  B075:['special','수집의 감각 · 로에베 재단 공예상과 호모 파베르 비엔날레로 세계에 알려진 한국 공예가 34명의 작품을 만납니다.'],
  B121:['kcdf','공예가 15명의 신상품과 한지 도서 11종, 메종&오브제 한지관 참가 기업의 제품을 소개합니다.'],
  B123:['kcdf','기업 12곳과 창작자 13팀이 한복, 한지, 나전칠기 등을 활용해 만든 협업 상품을 전시합니다.'],
  B122:['marunuma','한국공예·디자인문화진흥원과 일본 마루누마 예술의 숲이 함께 지원하는 한일 창작 교류를 소개합니다.'],
  C002:['lounge','나전칠기, 화각, 자수, 금속공예 등 장인 23명의 작업을 살펴볼 수 있습니다.']
};
for (const b of booths) {
  b.color = b.id ? zones[b.no[0]][1] : '#d9d8d2';
  b.zone = b.id ? zones[b.no[0]][0] : specials[b.no] ? '주요 전시' : '배치도';
  b.key = tidy([b.no,b.name,b.en,b.artist,b.zone,b.materials,b.works,b.tags,specials[b.no]?.[1]].join(' '));
}
function read(key,fallback) {
  try { return JSON.parse(localStorage.getItem('ctf26.'+key)) ?? fallback; }
  catch { return fallback; }
}
function save(key,value) {
  try { localStorage.setItem('ctf26.'+key,JSON.stringify(value)); } catch { /* Private browsing */ }
}
const restore = key => new Set(read(key,[]).filter(no => byNo.has(no)));
const liked = restore('likes');
const stops = restore('stops');
for (const [key,[title]] of Object.entries(zones)) {
  $('group').add(new Option(title,key));
}
const ordered = [...booths].sort((a,b)=>a.no.localeCompare(b.no));
for (const b of ordered) $('start').add(new Option(b.no+' · '+b.name,b.no));
$('start').value = read('door','auto');
let tab = 'browse', filter = '', router, toastTimer;
function toast(text) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').hidden = true,2000);
}
function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('theme').innerHTML = icon(dark ? 'sun' : 'moon');
  save('dark',dark);
}
theme(read('dark',false));
$('theme').onclick = () => theme(!document.documentElement.classList.contains('dark'));
function badge(b) {
  return `<b class="code" style="--color:${b.color}">${b.no}</b>`;
}
function favorite(b) {
  const on = liked.has(b.no);
  return `<button class="fav ${on?'saved':''}" data-like="${b.no}" aria-label="${b.no} 찜하기" aria-pressed="${on}">${icon('heart')}</button>`;
}
const photo = (b,style) => `<img class="${style}" alt="" loading="lazy" src="${site}/img/ex/${b.id}_0.jpg" referrerpolicy="no-referrer">`;
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG') e.target.hidden = true;
},true);
function row(b,mode,index) {
  const planning = mode === 'plan', picking = mode === 'pick';
  const lead = planning ? `<span class="step">${index+1}</span>` : b.id && !picking ? photo(b,'thumb') : '';
  let control = favorite(b);
  if (planning) control = `<button class="remove" data-stop="${b.no}" aria-label="${b.no} 동선에서 빼기">${icon('close')}</button>`;
  if (picking) control = icon(stops.has(b.no) ? 'check':'plus');
  return `<div class="${planning?'routeRow':'row'}">
    <button class="open" data-${picking?'stop':'open'}="${b.no}" ${picking?'aria-pressed="'+stops.has(b.no)+'"':''}>
      ${lead}<span class="name"><strong>${escapeHTML(b.name)}</strong><small>${badge(b)}${b.zone}</small></span>
      ${picking?control:''}
    </button>${picking?'':control}
  </div>`;
}
function matches(query) {
  const q = tidy(query).replace(/^([a-g])(\d{1,2})$/,(_,letter,n) => letter+n.padStart(3,'0'));
  if (/^[a-g]\d{3}$/.test(q)) return b => b.no === q.toUpperCase();
  return b => b.key.includes(q);
}
$('categories').innerHTML = '<button data-zone="">전체</button>' + Object.entries(zones).map(([key,[name,color]]) =>
  `<button data-zone="${key}"><i class="dot" style="--color:${color}"></i>${name}</button>`).join('');
function syncLikes() {
  $('likes').textContent = liked.size;
  $('liked').classList.toggle('active',filter==='likes' && tab==='browse');
  document.querySelectorAll('[data-like]').forEach(el => {
    const on = liked.has(el.dataset.like);
    el.classList.toggle('saved',on);
    el.setAttribute('aria-pressed',on);
  });
  if (tab==='browse') $('go').innerHTML = icon('route') + (liked.size ? '찜한 부스 동선 짜기 <b>'+liked.size+'</b>' : '동선 짜기');
}
function browse() {
  const q = $('query').value.trim();
  const results = booths.filter(matches(q)).filter(b => {
    if (filter==='likes') return liked.has(b.no);
    if (filter) return b.id && b.no.startsWith(filter);
    return b.id || q;
  });
  const collator = new Intl.Collator('ko',{numeric:true});
  results.sort((a,b) => $('sort').value === 'no' ? a.no.localeCompare(b.no) : collator.compare(a.name,b.name));
  $('listTitle').innerHTML = (filter==='likes'?'찜한 부스':q?'검색 결과':'참가사') + ' <b id="total">'+results.length+'</b>';
  $('list').innerHTML = results.map(b => row(b,'browse')).join('') ||
    `<p class="empty">${filter==='likes' && !liked.size ? '하트를 눌러 부스를 찜해 보세요.' : '조건에 맞는 부스가 없습니다.'}</p>`;
  $('list').scrollTop = 0;
  document.querySelectorAll('[data-zone]').forEach(el => {
    const active = filter===el.dataset.zone;
    el.classList.toggle('active',active);
    el.setAttribute('aria-pressed',active);
  });
  const show = filter || q ? new Set(results.map(b=>b.no)) : null;
  shade(show);
  mark(show && results.length===1 ? [results[0].no] : [...liked].filter(no=>!show || show.has(no)));
  syncLikes();
}
function chooseFilter(value) {
  filter = filter===value ? '' : value;
  $('query').value='';
  switchTo('browse');
}
$('liked').onclick = () => chooseFilter('likes');
$('sort').onchange = browse;
$('query').oninput = () => { resetMap(); browse(); };

function showDetail(no) {
  const b=byNo.get(no), info=specials[no];
  const facts = b.id ? [['주요 소재',b.materials],['작품·참여 작가',b.works],['가능한 거래',b.trades]] : [];
  const links = (b.links || []).map(url => [url,url.includes('instagram.com')?'인스타그램':'홈페이지']);
  links.unshift([site+(b.id?'/exhibitors/'+b.id+'/':info?'/programs/'+info[0]+'/':'/about/'),'공식 안내']);
  $('detail').innerHTML = `<div class="line"><span>${badge(b)}${b.zone}</span>
    <button data-close aria-label="닫기">${icon('close')}</button></div>
    ${b.id?photo(b,'hero'):''}
    <div class="line"><h2>${escapeHTML(b.name)}</h2>${favorite(b)}</div>
    <small>${escapeHTML([b.en,b.artist].filter(Boolean).join(' · '))}</small>
    ${info?'<p>'+info[1]+'</p>':''}
    ${facts.filter(([,items])=>items.length).map(([key,items]) => '<p><b>'+key+'</b>'+escapeHTML(items.join(' · '))+'</p>').join('')}
    <div class="chips">${links.map(([url,title])=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${title} ↗</a>`).join('')}</div>
    <div class="line"><button class="secondary" id="locate">지도에서 보기</button>
    <button class="primary" data-stop="${no}">${stops.has(no)?'동선에서 빼기':'동선에 추가'}</button></div>`;
  $('locate').onclick = () => {
    $('detail').close();
    if (tab!=='plan' || !stops.has(no)) {
      filter=''; $('query').value=no;
      switchTo('browse');
    }
    setZoom(3,...center(b));
    $('mapCard').scrollIntoView({block:'nearest'});
  };
  $('detail').showModal();
  $('detail').scrollTop=0;
}

const center = ({rect:[x,y,w,h]}) => [x+w/2,y+h/2];
const labelMeasure = document.createElement('canvas').getContext('2d');
labelMeasure.font = '700 100px Arial, "Malgun Gothic", sans-serif';

// Fit each name in floor-plan units so pinching scales the label with its booth.
function boothName(b) {
  const [cx,cy] = center(b);
  const width = b.rect[2] - 4;
  const height = b.rect[3] - 4;
  const letters = Array.from(b.name.trim());
  const widths = letters.map(char => labelMeasure.measureText(char).width / 100);
  // Keep short names such as 엄성희 on one line and avoid splitting six syllables into three.
  const nameWidth = widths.reduce((sum,w) => sum+w, 0);
  const columns = nameWidth <= 3 ? nameWidth : 3;
  let size = Math.min(11, width / columns);
  let lines;
  for (; size >= 3; size -= .5) {
    lines = [];
    let line = '', used = 0;
    for (const [i,char] of letters.entries()) {
      if (used + widths[i]*size > width + .01 && line) {
        lines.push(line.trim());
        line = '';
        used = 0;
      }
      if (!line && char === ' ') continue;
      line += char;
      used += widths[i]*size;
    }
    if (line) lines.push(line.trim());
    if (lines.length * size * 1.15 <= height) break;
  }
  // Position the first alphabetic baseline explicitly for multiline SVG text in WebKit.
  const top = cy + size*.34 - (lines.length-1)*size*1.15/2;
  const rows = lines.map((line,i) =>
    `<tspan x="${cx}" y="${top+i*size*1.15}">${escapeHTML(line)}</tspan>`
  ).join('');
  return `<text class="boothName" text-rendering="geometricPrecision" style="font-size:${size}px">${rows}</text>`;
}

function setLabelMode(names) {
  $('map').classList.toggle('names', names);
  $('numberLabels').setAttribute('aria-pressed', !names);
  $('nameLabels').setAttribute('aria-pressed', names);
  save('showNames', names);
}
setLabelMode(read('showNames',false));
$('numberLabels').onclick = () => setLabelMode(false);
$('nameLabels').onclick = () => setLabelMode(true);

const labels = {A001:'안내|보관',A034:'비즈니스|라운지',B001:'쇼케이스관',B020:'카페',B047:'다목적|공간',B075:'기획관',B121:'KCDF 홍보관',B122:'마루누마|예술의 숲',B123:'KCDF 홍보관',C002:'전통공예 라운지',G003:'VIP 라운지',E013:'프레스'};
$('floor').innerHTML = booths.map(b => {
  const [x,y,w,h]=b.rect, [cx,cy]=center(b);
  const lines = labels[b.no]?.split('|');
  const text = lines ? lines.map((l,i)=>`<text class="landmark" x="${cx}" y="${cy+6+(i-(lines.length-1)/2)*16}" style="font-size:${w<65?10:14}px">${l}</text>`).join('') :
    `<text class="${b.id?'boothNumber':''}" x="${cx}" y="${cy+3.6}" style="font-size:${w<28?9.5:10.7}px">${b.no}</text>` +
    (b.id ? boothName(b) : '');
  return `<g data-open="${b.no}" fill="#242721"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.2" fill="${b.color}"/>${text}</g>`;
}).join('') + [390,1094].map((x,i)=>`<path d="M${x-48} 851h96" stroke="currentColor" stroke-width="7"/><text class="entry" x="${x}" y="835">↑ 출입구 A${i?'1·A2':'3·A4'}</text>`).join('');
const cells=new Map([...$('floor').querySelectorAll('g')].map(el=>[el.dataset.open,el]));
function shade(visible) {
  for (const [no,el] of cells) {
    el.classList.toggle('faded',!!visible && !visible.has(no));
    el.classList.toggle('highlight',visible?.size===1 && visible.has(no));
  }
}
function marker(no,content) {
  const booth = byNo.get(no);
  const [x,y] = center(booth);
  const [, ,w,h] = booth.rect;
  return `<g transform="translate(${x} ${y})"><g class="symbol" style="--corner:translate(${w/2}px,${-h/2}px)">${content}</g></g>`;
}
function mark(order,numbered=false) {
  $('markers').innerHTML=order.map((no,i)=>{
    const r=numbered?13:9;
    return marker(no,`<circle r="${r}" fill="#b93519" stroke="white" stroke-width="2"/>
      ${numbered?`<text y="5" style="font-size:${i>=99?11:15}px">${i+1}</text>`:'<path d="M0 4C-12-3-3-7 0-3C3-7 12-3 0 4" fill="white"/>'}`);
  }).join('');
}
let zoom=1, mx=757.5, my=491.5;
const map=$('map'), pointers=new Map();
function setZoom(value,x=mx,y=my) {
  zoom=Math.min(10,Math.max(1,value));
  const w=1465/zoom, h=785/zoom;
  mx=Math.min(1490-w/2,Math.max(25+w/2,x));
  my=Math.min(884-h/2,Math.max(99+h/2,y));
  map.setAttribute('viewBox',[mx-w/2,my-h/2,w,h].join(' '));
  $('reset').textContent=Math.round(zoom*100)+'%';
}
function resetMap(){setZoom(1);}
$('reset').onclick=resetMap;
$('larger').onclick=()=>setZoom(zoom*1.5);
$('smaller').onclick=()=>setZoom(zoom/1.5);
function expand(wide) {
  $('mapCard').classList.toggle('wide',wide);
  $('full').innerHTML=icon(wide?'close':'expand');
  $('full').setAttribute('aria-label',wide?'큰 지도 닫기':'큰 지도 열기');
}
$('full').onclick=()=>expand(!$('mapCard').classList.contains('wide'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')) expand(false);});
function zoomAround(value,x,y,dx=0,dy=0) {
  const point=new DOMPoint(x,y).matrixTransform(map.getScreenCTM().inverse());
  const ratio=zoom/Math.max(1,Math.min(value,10));
  const factor=map.getScreenCTM().a;
  setZoom(value,point.x+(mx-point.x)*ratio-dx/factor,point.y+(my-point.y)*ratio-dy/factor);
}
map.addEventListener('wheel',e=>{
  e.preventDefault();
  zoomAround(zoom*(e.deltaY>0?0.84:1.2),e.clientX,e.clientY);
},{passive:false});
let tap;
map.onpointerdown=e=>{
  pointers.set(e.pointerId,e);
  tap=pointers.size===1?e:null;
  map.setPointerCapture(e.pointerId);
  $('tip').hidden=true;
};
function gesture(){
  const [a,b=a]=pointers.values();
  return [(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)];
}
map.onpointermove=e=>{
  if (!pointers.has(e.pointerId)) {
    const b=byNo.get(e.target.closest('g[data-open]')?.dataset.open);
    const tip=$('tip'), bounds=map.getBoundingClientRect();
    tip.hidden=!b;
    if (b) {
      tip.textContent=b.no+' · '+b.name;
      tip.style.left=Math.max(0,Math.min(e.clientX-bounds.left+12,bounds.width-tip.offsetWidth))+'px';
      tip.style.top=Math.max(0,e.clientY-bounds.top-tip.offsetHeight-12)+'px';
    }
    return;
  }
  const [x,y,d]=gesture();
  pointers.set(e.pointerId,e);
  const [nx,ny,nd]=gesture();
  if(tap && Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)>6) tap=null;
  zoomAround(d?zoom*nd/d:zoom,x,y,nx-x,ny-y);
};
map.onpointerleave=()=>$('tip').hidden=true;
map.onpointerup=e=>{
  pointers.delete(e.pointerId);
  const no=tap?.target.closest('g[data-open]')?.dataset.open;
  tap=null;
  if(no) showDetail(no);
};
map.onpointercancel=e=>{tap=null;pointers.delete(e.pointerId);};

function plan() {
  const start = $('start').value;
  $('number').textContent = stops.size;
  $('clear').disabled = !stops.size;
  $('loadLikes').disabled = !liked.size;
  $('go').innerHTML = icon('map') + '부스 지도 보기';
  shade(stops.size ? stops : null);
  if (!stops.size) {
    $('path').innerHTML = $('markers').innerHTML = '';
    $('routeNote').textContent = '';
    $('list').innerHTML = '<p class="empty">지도에서 부스를 누르거나<br>부스 선택으로 방문할 곳을 추가하세요.</p>';
    return;
  }
  router ??= makeRouter(booths);
  const targets = [...stops].filter(no=>no!==start);
  const {door,order,line} = router(targets,start);
  const entry = byNo.has(door) ? door : door==='left'?'A3·A4':'A1·A2';
  $('number').textContent = order.length;
  $('routeNote').textContent = entry+' 출발 · 배치도 통로 기준 추천 순서';
  $('path').innerHTML = `<polyline points="${line.join(' ')}" fill="none" stroke="#c53818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${line[0][0]}" cy="${line[0][1]}" r="8" fill="#c53818"/>`;
  mark(order,true);
  if (byNo.has(door)) {
    cells.get(door).classList.remove('faded');
    $('markers').insertAdjacentHTML('beforeend',marker(door,'<circle r="14" fill="#213b34"/><text y="4" style="font-size:11px">출발</text>'));
  }
  $('list').innerHTML = order.map((no,i)=>row(byNo.get(no),'plan',i)).join('') ||
    '<p class="empty">출발지 외에 방문할 곳을 추가하세요.</p>';
}
function persistStops() {
  save('stops',[...stops]);
  if (tab==='plan') plan();
}
function addLikes() {
  liked.forEach(no=>stops.add(no));
  persistStops();
}
$('loadLikes').onclick = () => {
  stops.clear();
  addLikes();
};
$('start').onchange=()=>{save('door',$('start').value);plan();};
$('clear').onclick=()=>{
  if (confirm('동선에서 모든 부스를 뺄까요?')) {
    stops.clear();
    persistStops();
  }
};
function pickResults() {
  const group = $('group').value;
  const text = $('find').value.trim();
  return booths.filter(matches(text)).filter(b => {
    if (group) return b.id && b.no.startsWith(group);
    return b.id || text;
  });
}
function choices() {
  const scroll=$('choices').scrollTop;
  $('choices').innerHTML=pickResults().map(b=>row(b,'pick')).join('') || '<p class="empty">검색 결과가 없습니다.</p>';
  $('choices').scrollTop=scroll;
  $('done').textContent=stops.size+'곳 선택 완료';
}
$('addStop').onclick=()=>{
  $('find').value='';
  $('group').value='';
  choices();
  $('picker').showModal();
  $('choices').scrollTop=0;
};
$('group').onchange=$('find').oninput=()=>{choices();$('choices').scrollTop=0;};
function selectGroup(add) {
  for (const b of pickResults()) {
    if (add) stops.add(b.no);
    else stops.delete(b.no);
  }
  persistStops();
  choices();
}
$('selectAll').onclick=()=>selectGroup(true);
$('unselect').onclick=()=>selectGroup(false);
$('go').onclick=()=>{
  if(tab==='plan') switchTo('browse');
  else { addLikes();switchTo('plan'); }
};
function switchTo(next) {
  tab=next;
  const planning=next==='plan';
  document.querySelectorAll('[data-tab]').forEach(btn=>{
    btn.classList.toggle('active',btn.dataset.tab===next);
    btn.setAttribute('aria-pressed',btn.dataset.tab===next);
  });
  $('events').hidden=next!=='events';
  $('info').hidden=next!=='info';
  $('explore').hidden=next!=='browse'&&!planning;
  $('explore').classList.toggle('planning',planning);
  $('tools').hidden=$('categories').hidden=next!=='browse';
  $('planner').hidden=!planning;
  $('mapTitle').textContent=planning?'추천 동선':'부스 배치도';
  $('path').innerHTML='';
  $('list').scrollTop=0;
  resetMap();
  syncLikes();
  if (planning) plan();
  if (next==='browse') browse();
  window.scrollTo(0,0);
}
function boothButtons(numbers) {
  return numbers.map(no=>`<button data-open="${no}">${badge(byNo.get(no))}${byNo.get(no).name}</button>`).join('');
}
$('amenities').innerHTML=boothButtons(['A001','B020','B047','A034','G003','E013']);
const events = [
  {
    date:'12.17 – 12.20 · A홀 등록데스크',
    title:'홈·테이블데코페어 연계 할인',
    text:'홈·테이블데코페어 QR 입장권을 등록데스크에 보여주면 공예트렌드페어 1일권을 12,000원에서 6,000원으로 할인받을 수 있습니다.',
    link:'https://www.pixnoy.com/post/6713615168626764422662/', label:'공식 계정 공지 보기'
  },
  {
    date:'12.17 – 12.20 · 매개관',
    title:'문화도시통영 × 디자이너와의 만남',
    text:'17일 16시 안태정 · 18일 15시 진효승 · 19일 16시 박영하 · 20일 15시 김주일. 회차당 20명, 약 45분간 진행합니다. 예약자 대상이며 잔여석은 부스에 문의하세요.',
    link:'https://www.pixnoy.com/fr/post/6713551270502467441345/',label:'문화도시통영 공지 보기',numbers:['C001']
  },
  {
    date:'12.17 – 12.20 · 협업 전시',
    title:'오늘전통협업 × 공예커넥트 × 한지가헌',
    text:'B123에서 신세계와 버금메이킹, 하이브와 오이뮤 등 13팀의 협업 상품을 만나보세요. B121에서는 공예가 15명이 만든 신상품과 한지 출판사·기업의 작업을 이어서 볼 수 있습니다.',
    link:site+'/programs/kcdf/',numbers:['B123','B121']
  },
  {
    date:'12.17 – 12.20 · 국제 교류',
    title:'마루누마 예술의 숲과 한국 공예가',
    text:'한일 창작 교류를 통해 소개하는 조민열, 김수아, 이형찬의 작품을 만나보세요. 기획관에서는 국제 공예상과 비엔날레에 참여한 한국 작가들의 작업을 함께 감상할 수 있습니다.',
    link:site+'/programs/marunuma/',numbers:['B122','B075']
  },
  {
    date:'12.17 – 12.20 · 기획관',
    title:'수집의 감각 · Collectible Craft',
    text:specials.B075[1],link:site+'/programs/special/',numbers:['B075']
  },
  {
    date:'12.17 – 12.20 · 특별 전시',
    title:'전통공예 라운지',
    text:specials.C002[1],link:site+'/programs/lounge/',numbers:['C002']
  }
];
$('cards').innerHTML=events.map(({date,title,text,link,label,numbers=[]})=>`
  <article class="panel"><span class="date">${date}</span><h3>${title}</h3><p>${text}</p>
    <div class="chips">${boothButtons(numbers)}
      ${numbers.length?'<button data-tour="'+numbers.join(',')+'">'+icon('route')+'동선에 추가</button>':''}
    </div><a href="${link}" target="_blank" rel="noopener">${label || '공식 전시 안내'} ↗</a>
  </article>`).join('');

document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button) return;
  const action=button.dataset;
  if ('tab' in action) {
    if (action.tab==='plan' && !stops.size) addLikes();
    if (action.tab==='browse' && filter==='likes') filter='';
    switchTo(action.tab);
  }
  if ('zone' in action) chooseFilter(action.zone);
  if ('close' in action) button.closest('dialog').close();
  if (action.open) showDetail(action.open);
  if (action.like) {
    const no=action.like;
    if(liked.has(no)) liked.delete(no);
    else liked.add(no);
    save('likes',[...liked]);
    syncLikes();
    if(tab==='browse') {
      if(filter==='likes') browse();
      else {
        const results=[...cells].filter(([,cell])=>!cell.classList.contains('faded')).map(([key])=>key);
        mark(results.length===1?results:results.filter(key=>liked.has(key)));
      }
    }
    if(tab==='plan') $('loadLikes').disabled=!liked.size;
  }
  if(action.stop) {
    const no=action.stop;
    if(stops.has(no)) stops.delete(no);
    else stops.add(no);
    persistStops();
    if($('picker').open) choices();
    if($('detail').open) {
      $('detail').close();
      toast(no+(stops.has(no)?' 동선에 추가했습니다.':' 동선에서 뺐습니다.'));
    }
  }
  if(action.tour) {
    action.tour.split(',').forEach(no=>stops.add(no));
    persistStops();
    switchTo('plan');
  }
});
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.addEventListener('click',e=>{
    if(e.target===dialog && !dialog.matches(':hover')) dialog.close();
  });
});
switchTo('browse');
