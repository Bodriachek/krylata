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

/* Заставка: крила з логотипа долітають до свого місця на сторінці */
const root=document.documentElement,intro=$('intro'),mission=$('mission');
const start=()=>{if(!calm)mission.play().catch(()=>{})};
if(root.classList.contains('intro')){
  try{sessionStorage.kryla=1}catch(e){}
  let gone=false;
  const fly=()=>{if(gone)return;gone=true;
    const w=intro.querySelector('.wings'),a=w.getBoundingClientRect(),b=wings.getBoundingClientRect(),box=intro.querySelector('svg').getBoundingClientRect(),u=3371/box.width,k=b.width/a.width;
    const dx=(b.left+b.width/2-a.left-a.width/2)*u,dy=(b.top+b.height/2-a.top-a.height/2)*u;
    intro.classList.add('fly');root.classList.add('show');
    const an=w.animate([{transform:'none'},{transform:`translate(${dx}px,${dy}px) scale(${k})`}],{duration:1150,easing:'cubic-bezier(.6,0,.15,1)',fill:'forwards'});
    const end=()=>{if(!intro.isConnected)return;root.classList.remove('intro','show');intro.remove();vel=1.6};
    an.onfinish=end;setTimeout(end,1500);start()};
  setTimeout(fly,2500);intro.onclick=fly;addEventListener('keydown',fly,{once:true});addEventListener('wheel',fly,{once:true,passive:true});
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
  $('ttl').textContent=cap(w);$('try').hidden=!!w.video;$('want').href=tg(`Вітаю! Сподобався ваш портрет «${w.t}». Хочу замовити схожий. Підкажіть, будь ласка, вартість і терміни.`)}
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
const SIZES={'А5':[14.8,21],'А4':[21,29.7],'А3':[29.7,42],'А2':[42,59.4],'А1':[59.4,84.1],'А0':[84.1,118.9]},WALLS={'Пудрова':'#eadcdb','Біла':'#f3f1ef','Шавлієва':'#d5d9d0','Графітова':'#77727a'},CX=170,CY=108;
let now=null,raf=0,url='',pick='';
const radios=(name,keys,on,body)=>keys.map((k,i)=>`<label><input type="radio" id="${name}${i}" name="${name}" value="${k}"${k===on?' checked':''}>${body(k)}</label>`).join('');
$('sizes').innerHTML=radios('s',Object.keys(SIZES),'А2',k=>`<span>${k}</span>`);
$('walls').innerHTML=radios('w',Object.keys(WALLS),'Пудрова',k=>`<span style="--c:${WALLS[k]}" title="${k}" role="img" aria-label="${k}"></span>`);
const val=n=>document.querySelector(`input[name=${n}]:checked`).value,photo=$('photo');
const set=(id,x,y,w,h)=>{for(const[k,v]of Object.entries({x,y,width:w,height:h}))$(id).setAttribute(k,v)};
const draw=(w,h)=>{const x=CX-w/2,y=CY-h/2;set('sh',x+1.2,y+2,w,h);set('frame',x,y,w,h);set('ph',x,y,w,h)};
function fit(){
  const s=val('s'),v=val('o')==='v',[a,b]=SIZES[s],to=v?[a,b]:[b,a],dim=to.map(n=>String(n).replace('.',',')).join(' × ')+' см';
  $('cap').textContent=`${s}, ${dim}`;
  $('order').href=tg(`Вітаю! Хочу замовити портрет ${s}, ${v?'вертикальний':'горизонтальний'} (${dim}). Підкажіть, будь ласка, вартість і терміни.`);
  $('room').style.setProperty('--wall',WALLS[val('w')]);
  const src=url||`img/${pick||(v?'mriya':'vyshyvanka')}.webp`;if(photo.getAttribute('href')!==src)photo.setAttribute('href',src);
  photo.setAttribute('preserveAspectRatio',v?'xMidYMid slice':'xMidYMin slice');
  cancelAnimationFrame(raf);const from=now||to;
  if(calm||!now){now=to;draw(...to);return}
  const t0=performance.now(),go=t=>{const p=Math.max(0,Math.min(1,(t-t0)/800)),e=1-(1-p)**4;now=from.map((n,i)=>n+(to[i]-n)*e);draw(...now);if(p<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go);
}
$('panel').addEventListener('change',e=>{if(e.target.type==='radio')fit()});
$('man').onclick=()=>{const on=$('man').getAttribute('aria-pressed')!=='true';$('man').setAttribute('aria-pressed',on);$('person').style.opacity=on?.82:0};
const free=()=>{if(url)URL.revokeObjectURL(url);url=''};
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{free();url=u;$(im.width>im.height?'oh':'ov').checked=true;$('msg').textContent='Ваше фото лишається в браузері й нікуди не надсилається.';fit()};
  im.onerror=()=>{URL.revokeObjectURL(u);$('msg').textContent='Це фото не відкрилося. Спробуйте JPG або PNG.'};im.src=u};
$('try').onclick=()=>{const w=list[at];free();$('file').value='';pick=w.id;$(w.w>w.h?'oh':'ov').checked=true;if(w.size)$$('input[name=s]').forEach(i=>i.checked=i.value===w.size);fit();box.close();$('prymirka').scrollIntoView({behavior:calm?'auto':'smooth'})};
fit();

/* Пір’їни від кліку */
if(!calm&&fine)addEventListener('click',e=>{if(!e.clientX||box.open)return;for(let i=0;i<3;i++){const f=document.createElementNS('http://www.w3.org/2000/svg','svg');f.setAttribute('class','puff');f.innerHTML='<use href="#fe"/>';f.style.left=e.clientX+'px';f.style.top=e.clientY+'px';document.body.append(f);const x=(i-1)*46+Math.random()*24-12;
  f.animate([{transform:'translate(-50%,-50%) rotate(0) scale(.3)',opacity:0},{transform:`translate(${x}px,-34px) rotate(${x}deg) scale(1)`,opacity:1,offset:.3},{transform:`translate(${x*1.7}px,110px) rotate(${-x*1.4}deg) scale(.9)`,opacity:0}],{duration:1500+i*180,easing:'ease-out'}).onfinish=()=>f.remove()}});
}
