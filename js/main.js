{
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const tg=t=>`https://t.me/${TG}?text=${encodeURIComponent(t)}`;
$$('[data-tg]').forEach(a=>a.href=tg('Вітаю! Хочу замовити портрет. Підкажіть, будь ласка, вартість і терміни.'));

/* Крила: пружина тягнеться до цілі, а на ціль впливають дихання, курсор і прокрутка */
const gl=$('gl'),gr=$('gr'),wings=$('wings');
let target=0,ang=0,vel=0,seen=true,lastY=scrollY,lift=0;
const pose=a=>{const s=1+a*.004;gl.setAttribute('transform',`translate(492 262) rotate(${a}) scale(1 ${s}) translate(-492 -262)`);gr.setAttribute('transform',`translate(508 262) rotate(${-a}) scale(1 ${s}) translate(-508 -262)`)};
new IntersectionObserver(e=>{const was=seen;seen=e[0].isIntersecting;if(seen&&!was&&!calm)requestAnimationFrame(beat)}).observe(wings);
function beat(t){
  if(!seen)return;
  const dy=scrollY-lastY;lastY=scrollY;lift+=(Math.max(-14,Math.min(14,dy*.6))-lift)*.12;
  const goal=Math.sin(t/1500)*2.6+target+lift;
  vel=(vel+(goal-ang)*.035)*.86;ang+=vel;pose(ang);requestAnimationFrame(beat);
}
if(!calm){requestAnimationFrame(beat);
  if(fine)$$('.hero')[0].addEventListener('pointermove',e=>{const r=wings.getBoundingClientRect();target=Math.max(-7,Math.min(9,(e.clientY-r.top-r.height*.6)/r.height*-9))});
}

/* Пір’їни, що розлітаються з точки */
function puff(x,y,n,wide,size=14){for(let i=0;i<n;i++){const f=document.createElementNS('http://www.w3.org/2000/svg','svg');f.setAttribute('class','puff');f.innerHTML='<use href="#fe"/>';f.style.cssText=`left:${x}px;top:${y}px;width:${size}px;height:${size*3}px`;document.body.append(f);
  const d=((i+.5)/n-.5)*2*wide+(Math.random()-.5)*wide*.3,up=wide*(.35+Math.random()*.6);
  f.animate([{transform:'translate(-50%,-50%) rotate(0deg) scale(.3)',opacity:0,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:`translate(${d*.8}px,${-up}px) rotate(${d}deg) scale(1)`,opacity:1,offset:.32,easing:'ease-in-out'},{transform:`translate(${d*1.25}px,${wide*.5}px) rotate(${-d*.7}deg) scale(.95)`,opacity:.9,offset:.7,easing:'ease-in'},{transform:`translate(${d}px,${wide*1.6+60}px) rotate(${d*.5}deg) scale(.9)`,opacity:0}],{duration:1500+wide*5+Math.random()*500}).onfinish=()=>f.remove()}}

/* Заставка: пір’їна падає, крила малюються олівцем і змахують, сонце стає вікном для відео */
const root=document.documentElement,intro=$('intro'),mission=$('mission');
const start=()=>{if(!calm)mission.play().catch(()=>{})};
if(root.classList.contains('intro')){
  try{sessionStorage.kryla=1}catch(e){}
  const el=s=>intro.querySelector(s),run=[],soft='cubic-bezier(.45,0,.2,1)';
  const an=(e,k,delay,duration,easing=soft)=>{const a=e.animate(k,{delay,duration,easing,fill:'both'});run.push(a);return a};
  // контур проступає лінією, потім заливається
  const sketch=(e,delay,duration)=>{an(e,[{opacity:0},{opacity:1}],delay,60);an(e,[{strokeDashoffset:1},{strokeDashoffset:0}],delay,duration);an(e,[{fillOpacity:0},{fillOpacity:1}],delay+duration*.72,450);an(e,[{strokeWidth:2.4},{strokeWidth:0}],delay+duration,400)};
  const W=el('.wings').getBoundingClientRect(),cx=W.left+W.width/2,cy=W.top+W.height*.9,q=$('quill');
  const at=(x,y,r)=>`translate(${cx-17+x}px,${cy-102+y}px) rotate(${r}deg)`,h=cy+40;
  an(q,[{transform:at(-70,-h,-40)},{transform:at(80,-h*.66,38),offset:.32},{transform:at(-56,-h*.32,-30),offset:.64},{transform:at(0,0,0)}],0,1350,'ease-in-out');
  an(q,[{opacity:1},{opacity:1,offset:.8},{opacity:0}],0,1750,'linear');
  sketch(el('.wings'),1300,1150);
  an(el('.sun'),[{transform:'scale(0)',opacity:1},{transform:'scale(1.06)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],2150,900);
  for(const [s,d] of [['.l',1],['.r',-1]])an(el('.wings '+s),[0,-26,14,-18,8,0].map(r=>({transform:`rotate(${r*d}deg)`,easing:'ease-in-out'})),2350,1500,'linear');
  sketch(el('.k'),2300,1000);sketch(el('.h'),2700,1050);
  const burst=setTimeout(()=>puff(cx,cy,innerWidth>700?12:8,Math.min(300,innerWidth*.42),20),2650);
  let gone=false;
  const fly=()=>{if(gone)return;gone=true;clearTimeout(burst);run.forEach(a=>a.finish());
    const film=$$('.film')[0],w=el('.wings'),a=w.getBoundingClientRect(),b=wings.getBoundingClientRect(),u=3371/el('.big').getBoundingClientRect().width,k=b.width/a.width;
    const s=el('.sun').getBoundingClientRect(),f=film.getBoundingClientRect(),z=s.width/f.width,R=f.width/2;
    const dx=(b.left+b.width/2-a.left-a.width/2)*u,dy=(b.top+b.height/2-a.top-a.height/2)*u;
    intro.classList.add('fly');root.classList.add('show');
    const t={duration:1250,easing:'cubic-bezier(.6,0,.15,1)',fill:'forwards'};
    w.animate([{transform:'none'},{transform:`translate(${dx}px,${dy}px) scale(${k})`}],t);
    el('.sun').animate([{opacity:1},{opacity:0}],{duration:200,delay:120,fill:'both'});
    const all=[film.animate([{opacity:0},{opacity:1}],{duration:160,fill:'forwards'}),
      film.animate([{transformOrigin:'0 0',transform:`translate(${s.left-f.left}px,${s.top-f.top}px) scale(${z})`,clipPath:`inset(0px 0px ${f.height-R}px 0px round ${R}px ${R}px 0px 0px)`},{transformOrigin:'0 0',transform:'translate(0px,0px) scale(1)',clipPath:`inset(0px 0px 0px 0px round ${R}px ${R}px 34px 34px)`}],t),
      film.animate([{opacity:1},{opacity:1,offset:.35},{opacity:0}],{duration:1250,fill:'forwards',pseudoElement:'::after'})];
    setTimeout(()=>{root.classList.remove('intro','show');intro.remove();all.forEach(x=>x.cancel());vel=1.8},1270);start()};
  setTimeout(fly,4150);intro.onclick=fly;addEventListener('keydown',fly,{once:true});addEventListener('wheel',fly,{once:true,passive:true});
}else{intro.remove();start()}

/* Відео місії */
const play=$('play'),sound=$('sound'),sub=$('sub');
const sync=()=>{play.className=mission.paused?'':'on';play.setAttribute('aria-label',mission.paused?'Відтворити':'Пауза')};
mission.onplay=mission.onpause=sync;sync();
play.onclick=()=>mission.paused?mission.play().catch(()=>{}):mission.pause();
sound.onclick=()=>{mission.muted=!mission.muted;sound.textContent=mission.muted?'Увімкнути звук':'Вимкнути звук';if(!mission.muted){mission.currentTime=0;mission.play().catch(()=>{})}};
mission.ontimeupdate=()=>{const c=CUES.filter(c=>c[0]<=mission.currentTime+.05).pop();const s=c?c[1]:'';if(sub.textContent!==s)sub.textContent=s};
new IntersectionObserver(e=>{if(!e[0].isIntersecting&&!mission.muted)sound.click()}).observe(mission);

/* Цитата проявляється словами, як малюнок */
const q=$('quote');
if(!calm){
  q.innerHTML=q.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const ws=$$('span',q);
  const ink=()=>{const r=q.getBoundingClientRect(),p=(innerHeight*.88-r.top)/(innerHeight*.5+r.height*.4);ws.forEach((w,i)=>w.style.opacity=Math.max(.28,Math.min(1,(p*ws.length-i)/3)))};
  addEventListener('scroll',ink,{passive:true});ink();
  document.querySelector('.fall').innerHTML=[6,24,47,68,88].map((x,i)=>`<svg style="left:${x}%;--d:${13+i*2.3}s;--w:${-i*4.1}s;--s:${22+i%3*9}px"><use href="#fe"/></svg>`).join('');
}

/* Галерея: колонки рівняються за висотою */
const grid=$('grid');let colsN=0;
const cap=w=>[w.t,w.size,w.tech,w.price].filter(Boolean).join(', ');
const cards=WORKS.map((w,i)=>{const b=document.createElement('button');b.className='card';b.innerHTML=`<svg class="cw" viewBox="0 0 1000 297" aria-hidden="true"><g class="l"><use href="#wL" width="1000" height="297"/></g><g class="r"><use href="#wR" width="1000" height="297"/></g></svg><img src="img/${w.id}-s.webp" width="${w.w}" height="${w.h}" loading="lazy" alt="Портрет: ${w.t}"><span>${cap(w)}</span>`;b.onclick=()=>open(WORKS,i);return b});
function lay(){const n=innerWidth>1100?4:innerWidth>700?3:2;if(n===colsN)return;colsN=n;const c=Array.from({length:n},()=>({e:document.createElement('div'),h:0}));cards.forEach((b,i)=>{const m=c.reduce((a,x)=>x.h<a.h-.01?x:a);m.e.append(b);m.h+=WORKS[i].h/WORKS[i].w+.2});grid.replaceChildren(...c.map(x=>x.e))}
lay();addEventListener('resize',lay);
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  $$('.card,ol li,.fin,h2').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('wait');io.observe(e)}})}

/* Процес */
const reel=$('reel'),VS=VIDEOS.map(([id,t])=>({id,t,video:true}));
reel.append(...VS.map((v,i)=>{const b=document.createElement('button');b.innerHTML=`<img src="img/v-${v.id}.webp" width="360" height="640" loading="lazy" alt=""><i class="tri" aria-hidden="true"></i><span>${v.t}</span>`;b.setAttribute('aria-label','Дивитися відео: '+v.t);b.onclick=()=>open(VS,i);return b}));
$$('.arrows button').forEach(b=>b.onclick=()=>reel.scrollBy({left:b.dataset.d*reel.clientWidth*.7,behavior:calm?'auto':'smooth'}));

/* Перегляд роботи або відео */
const box=$('box'),view=$('view');let resume=false;let list=WORKS,at=0;
function show(){const w=list[at];view.className='';view.innerHTML=w.video?`<video src="video/${w.id}.mp4" poster="img/v-${w.id}.webp" controls playsinline autoplay controlslist="nodownload"></video>`:`<img src="img/${w.id}.webp" width="${w.w}" height="${w.h}" alt="Портрет: ${w.t}">`;
  $('ttl').textContent=cap(w);$('try').hidden=!!w.video||w.wall===false;$('want').href=tg(`Вітаю! Сподобався ваш портрет «${w.t}». Хочу замовити схожий. Підкажіть, будь ласка, вартість і терміни.`)}
function open(l,i){list=l;at=i;if(!box.open){resume=!mission.paused;mission.pause()}show();if(!box.open)box.showModal();document.body.style.overflow='hidden'}
const step=d=>{at=(at+d+list.length)%list.length;show()};
$$('[data-n]',box).forEach(b=>b.onclick=()=>step(+b.dataset.n));
box.querySelector('.x').onclick=()=>box.close();
box.addEventListener('close',()=>{view.innerHTML='';document.body.style.overflow='';if(resume)mission.play().catch(()=>{})});
box.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
const pan=e=>{const r=view.getBoundingClientRect();view.scrollLeft=(e.clientX-r.left)/r.width*(view.scrollWidth-r.width);view.scrollTop=(e.clientY-r.top)/r.height*(view.scrollHeight-r.height)};
view.addEventListener('click',e=>{if(e.target===view)return box.close();if(e.target.tagName!=='IMG')return;view.style.setProperty('--z',Math.max(innerWidth*1.2,list[at].w*1.25)/(fine?1.35:1)+'px');view.classList.toggle('zoom');pan(e)});
view.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&view.classList.contains('zoom'))pan(e)});

/* Примірка: одна одиниця малюнка дорівнює 1 см */
const SIZES={'А5':[14.8,21],'А4':[21,29.7],'А3':[29.7,42],'А2':[42,59.4],'А1':[59.4,84.1],'А0':[84.1,118.9]},WALLS={'Пудрова':['#dcbdb8','pudrova'],'Біла':['#eeebe7','bila'],'Шавлієва':['#b9c1b1','shavliya'],'Графітова':['#5b585c','hrafit']},CX=170,CY=108;
let now=null,raf=0,url='',pick='';
const radios=(name,keys,on,body)=>keys.map((k,i)=>`<label><input type="radio" id="${name}${i}" name="${name}" value="${k}"${k===on?' checked':''}>${body(k)}</label>`).join('');
$('sizes').innerHTML=radios('s',Object.keys(SIZES),'А2',k=>`<span>${k}</span>`);
$('walls').innerHTML=radios('w',Object.keys(WALLS),'Пудрова',k=>`<span style="--c:${WALLS[k][0]}" title="${k}" role="img" aria-label="${k}"></span>`);
const val=n=>document.querySelector(`input[name=${n}]:checked`).value,photo=$('photo');
const set=(id,x,y,w,h)=>{for(const[k,v]of Object.entries({x,y,width:w,height:h}))$(id).setAttribute(k,v)};
// iw, ih: розмір фото; px, py: яку частину видно, коли пропорції рамки й фото різні
let iw=840,ih=1188,px=.5,py=.3;
const draw=(w,h)=>{const x=CX-w/2,y=CY-h/2;set('shA',x+3.4,y+4.6,w,h);set('shB',x+.7,y+1,w,h);set('side',x,y,w+.45,h+.45);set('ph',x,y,w,h);
  const s=Math.max(w/iw,h/ih);set('photo',(w-iw*s)*px,(h-ih*s)*py,iw*s,ih*s)};
// Стіна міняє колір плавно: нова кімната проявляється поверх попередньої
let wallNow='',top=0;
function paint(k){if(k===wallNow)return;const first=!wallNow;wallNow=k;const src=`img/room-${k}.webp`,im=new Image();im.onload=()=>{if(wallNow!==k)return;top^=1;const a=$('r'+top),b=$('r'+(top^1));a.setAttribute('href',src);a.parentNode.insertBefore(b,a);if(!calm&&!first)a.animate([{opacity:0},{opacity:1}],{duration:700,easing:'ease'})};im.src=src}
// Посунути фото в рамці
const ph=$('ph');let grab=null;
ph.addEventListener('pointerdown',e=>{e.preventDefault();grab=[e.clientX,e.clientY,px,py];ph.setPointerCapture(e.pointerId)});
ph.addEventListener('pointermove',e=>{if(!grab||!now)return;const u=scene.getScreenCTM().a,[w,h]=now,s=Math.max(w/iw,h/ih),lim=n=>Math.max(0,Math.min(1,n)),ex=(iw*s-w)*u,ey=(ih*s-h)*u;
  if(ex>1)px=lim(grab[2]-(e.clientX-grab[0])/ex);if(ey>1)py=lim(grab[3]-(e.clientY-grab[1])/ey);draw(...now)});
for(const n of ['pointerup','pointercancel'])ph.addEventListener(n,()=>grab=null);
const scene=$('scene'),pane=()=>{const r=$('room').getBoundingClientRect();scene.setAttribute('preserveAspectRatio',r.width/r.height<262/300?'xMidYMid slice':'xMidYMid meet')};
pane();addEventListener('resize',pane);
function fit(){
  const s=val('s'),v=val('o')==='v',[a,b]=SIZES[s],to=v?[a,b]:[b,a],dim=to.map(n=>String(n).replace('.',',')).join(' × ')+' см';
  $('cap').textContent=`${s}, ${dim}`;
  $('order').href=tg(`Вітаю! Хочу замовити портрет ${s}, ${v?'вертикальний':'горизонтальний'} (${dim}). Підкажіть, будь ласка, вартість і терміни.`);
  paint(WALLS[val('w')][1]);photo.classList.toggle('coal',!!url);
  const src=url||`img/${pick||(v?'mriya':'vyshyvanka')}.webp`;if(photo.getAttribute('href')!==src){photo.setAttribute('href',src);px=.5;py=.3;const im=new Image();im.onload=()=>{if(photo.getAttribute('href')!==src)return;iw=im.naturalWidth;ih=im.naturalHeight;draw(...now)};im.src=src}
  cancelAnimationFrame(raf);const from=now||to;
  if(calm||!now){now=to;draw(...to);return}
  const t0=performance.now(),go=t=>{const p=Math.max(0,Math.min(1,(t-t0)/800)),e=1-(1-p)**4;now=from.map((n,i)=>n+(to[i]-n)*e);draw(...now);if(p<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go);
}
$('panel').addEventListener('change',e=>{if(e.target.type==='radio')fit()});
const free=()=>{if(url)URL.revokeObjectURL(url);url=''};
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{free();url=u;$(im.width>im.height?'oh':'ov').checked=true;$('msg').textContent='Фото стало чорно-білим, як вугільний портрет. Його можна посунути в рамці. Фото лишається у вашому браузері.';fit()};
  im.onerror=()=>{URL.revokeObjectURL(u);$('msg').textContent='Це фото не відкрилося. Спробуйте JPG або PNG.'};im.src=u};
$('try').onclick=()=>{const w=list[at];free();$('file').value='';pick=w.art||w.id;$(w.w>w.h?'oh':'ov').checked=true;if(SIZES[w.size])$$('input[name=s]').forEach(i=>i.checked=i.value===w.size);fit();box.close();$('prymirka').scrollIntoView({behavior:calm?'auto':'smooth'})};
fit();

/* Пір’їни від кліку */
if(!calm&&fine)addEventListener('click',e=>{if(e.clientX&&!box.open&&!root.classList.contains('intro'))puff(e.clientX,e.clientY,3,46)});
}
