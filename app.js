{
const $=i=>document.getElementById(i), all=q=>[...document.querySelectorAll(q)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let sayT; const say=t=>{$('say').textContent=t;clearTimeout(sayT);sayT=setTimeout(()=>$('say').textContent='',3500)};

// pages: #home #work #about, with the work picture morphing between list and page
const pages=['home','work','about'],views=[...pages,'monitor'], here=()=>views.includes(location.hash.slice(1))?location.hash.slice(1):'home';
const pos={}; let now='';
function show(){const v=here(),was=now;if(v===now)return;now=v;
 views.forEach(p=>$('v-'+p).classList.toggle('on',p===v));
 all('header nav a').forEach(a=>a.hash==='#'+(v==='monitor'?'work':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 scrollTo(0,v==='home'||v==='work'&&was==='monitor'?pos[v]||0:0);draw()}
addEventListener('scroll',()=>{if(now===here())pos[now]=scrollY},{passive:true});
addEventListener('hashchange',()=>{const a=now,b=here();if(document.startViewTransition&&!still&&a!==b)document.startViewTransition(show);else show()});

const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),wide=()=>innerWidth>760;

// home: five pages, each sliding over the one before
const pgs=all('#v-home>.pg'),tops=()=>{let y=0;return pgs.map(p=>{const t=y;y+=p.offsetHeight;return t})},end=()=>document.documentElement.scrollHeight-innerHeight;
let at=-1,run=0;
$('dots').innerHTML=pgs.map(p=>`<button aria-label="${p.dataset.n}" title="${p.dataset.n}"></button>`).join('');
const fit=()=>pgs.every(p=>p.offsetHeight<=innerHeight+2);
function size(){pgs.forEach(p=>p.style.top=still?'':Math.min(0,innerHeight-p.offsetHeight)+'px')}
function frame(){run=0;const hd=$('hd').classList;
 if(now!=='home'){const t=document.querySelector('#v-'+now+'>.top').getBoundingClientRect();const dk=now!=='work';hd.toggle('d',dk&&t.bottom>50);hd.toggle('k',dk&&t.top<-24);hd.remove('h');return}
 const y=scrollY,T=tops(),H=innerHeight;
 pgs.forEach((p,i)=>{const n=T[i+1];if(n!==undefined&&!still)p.style.setProperty('--c',(cl((y+H-n)/H)*.62).toFixed(3));p.style.visibility=!still&&n!==undefined&&y>=n+1?'hidden':'visible'});
 const under=T.findLastIndex(t=>t<=y+30),p=pgs[Math.max(0,under)],dk=p.classList.contains('dk'),tall=p.offsetHeight>H+2;
 hd.toggle('h',y<H*.6);hd.toggle('d',dk);hd.toggle('k',dk&&tall&&y>T[Math.max(0,under)]+4);
 const k=T.findLastIndex(t=>t<=y+H*.5);$('dots').classList.toggle('d',pgs[k].classList.contains('dk'));
 if(k!==at){at=k;all('#dots button').forEach((b,i)=>i===k?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}}
function wake(){if(!run)run=requestAnimationFrame(frame)}
const draw=()=>{size();at=-1;wake()};
addEventListener('scroll',wake,{passive:true});

// the monitor turns round and comes apart by itself, once, when its page arrives
const cx=$('cv').getContext('2d'),LAST=65,F={};
const load=k=>F[k]?0:new Promise(r=>{const m=new Image();m.onload=()=>{F[k]=m;paintAt();r()};m.onerror=r;m.src=`fr/${typeof k==='number'?String(k).padStart(2,'0'):k}.webp`});
const near=i=>{for(let d=0;d<=LAST;d++){if(F[i-d])return F[i-d];if(F[i+d])return F[i+d]}};
const P={"deco": [0.7291, 0.5395], "panel": [0.7018, 0.8073], "frame": [0.6052, 0.7767], "elec": [0.5386, 0.4769], "rear": [0.4124, 0.7171], "hinge": [0.2976, 0.544], "stand": [0.1746, 0.4582]};
const tags=[['rear','背蓋與按鍵',0,-70,'middle'],['frame','金屬背板',0,-70,'middle'],['elec','接頭支架',0,150,'middle'],['deco','前飾條',48,-74,'middle']];
$('lead').innerHTML=tags.map(([k,t,dx,dy,an])=>{const x=P[k][0]*1120,y=(1-P[k][1])*700;return `<g><circle cx="${x}" cy="${y}" r="5"/><polyline pathLength="1" stroke-dasharray="1" points="${x},${y} ${x+dx},${y+dy}"/><text x="${x+dx}" y="${y+dy+(dy>0?22:-10)}" text-anchor="${an}">${t}</text></g>`}).join('');
let fr=still?LAST:0,mine=still?1:0,raf=0,goalF=-1;
function paintAt(){const i=Math.round(fr),f=near(i);if(!f)return;cx.globalAlpha=1;cx.clearRect(0,0,1120,700);if(mine>0&&F.mine&&i===LAST){cx.globalAlpha=1-.8*mine;cx.drawImage(f,0,0,1120,700);cx.globalAlpha=mine;cx.drawImage(F.mine,0,0,1120,700)}else cx.drawImage(f,0,0,1120,700);$('lead').classList.toggle('on',i===LAST&&mine>.6)}
function play(to){if(goalF===to)return;goalF=to;$('tog').textContent=to===LAST?'合起來':'拆開';if(still){fr=to;mine=to===LAST?1:0;paintAt();return}
 cancelAnimationFrame(raf);const a=fr,m0=mine,T=600+Math.abs(to-a)*36,t0=performance.now()+(a===0?350:0);const f=n=>{const t=cl((n-t0)/T),k=t*t*(3-2*t);fr=a+(to-a)*k;mine=to===LAST?cl((n-t0-T)/450):Math.max(0,m0-t*6);paintAt();if(n<t0+T+500)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();play(LAST)}},{threshold:.55}).observe($('show'));
$('tog').onclick=()=>play(goalF===LAST?29:LAST);
let got=0;const fetchAll=()=>{if(got||now!=='monitor')return;got=1;Promise.all([0,29,LAST,'mine'].map(load)).then(async()=>{for(const s of[8,4,2,1])await Promise.all([...Array(LAST+1).keys()].filter(i=>!(i%s)).map(load))})};addEventListener('hashchange',()=>setTimeout(fetchAll,50));setTimeout(fetchAll,0);

// character: each line shows the part it comes from
all('#tr button').forEach((b,i)=>{const on=()=>{all('#tr li').forEach((l,n)=>l.classList.toggle('on',n===i));all('#tp img').forEach((m,n)=>m.classList.toggle('on',n===i))};b.onclick=b.onfocus=on;b.onpointerenter=e=>{if(e.pointerType==='mouse')on()}});

// photo slots: pick a picture, keep a small copy in this browser
const names={w2:['第二件作品','點一下放照片'],w3:['第三件作品','點一下放照片'],d1:['手繪草圖','點一下放圖'],d2:['打樣照片','點一下放圖'],d3:['失敗的版本','點一下放圖'],l1:['興趣或收藏','點一下放圖'],l2:['興趣或收藏','點一下放圖'],l3:['興趣或收藏','點一下放圖']};
const get=k=>{try{return localStorage.getItem('photo-'+k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem('photo-'+k,v);return true}catch{return false}};
const mem={};

// desk: draggable things
const desk=$('desk');
const pic=(f,a)=>`<img src="img/${f}.webp" width="1400" height="875" alt="${a}"><small>${a}</small>`;
const things=[['',3,6,40,-2,pic('io','背蓋下緣的接頭開口')],['',62,5,30,3,slot('d1')],['',6,54,27,2.5,slot('d2')],['',42,30,30,1.5,pic('plate','金屬背板')],['',66,52,28,-3,slot('d3')]];
function slot(k){return `<label class="slot" data-key="${k}"></label><small>${names[k][0]}</small>`}
desk.innerHTML=things.map(([c,x,y,w,r,h],i)=>`<div class="card ${c}" tabindex="0" role="group" aria-label="可拖曳，也可用方向鍵移動" data-r="${r}" style="left:${x}%;top:${y}%;width:max(${w}%,${c?300:168}px);transform:rotate(${r}deg);z-index:${i+1}">${h}</div>`).join('');
let z=10;all('.card').forEach(c=>{let x=0,y=0,d=null;const r=c.dataset.r;
 const move=(a,b)=>{const w=desk.clientWidth,h=desk.clientHeight;x=Math.min(w-c.offsetLeft-60,Math.max(60-c.offsetLeft-c.offsetWidth,a));y=Math.min(h-c.offsetTop-60,Math.max(-c.offsetTop,b));c.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`};
 c.onpointerdown=e=>{d={a:e.clientX-x,b:e.clientY-y,X:e.clientX,Y:e.clientY,m:false};c.style.zIndex=++z};
 c.onpointermove=e=>{if(!d)return;if(!d.m&&Math.hypot(e.clientX-d.X,e.clientY-d.Y)>6){d.m=true;c.setPointerCapture(e.pointerId)}if(d.m)move(e.clientX-d.a,e.clientY-d.b)};
 c.onpointerup=c.onpointercancel=()=>{c.moved=d?.m;d=null;setTimeout(()=>c.moved=false)};
 c.addEventListener('click',e=>{if(c.moved){e.preventDefault();e.stopPropagation()}},true);
 c.onkeydown=e=>{const k={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];if(k&&e.target===c){e.preventDefault();move(x+k[0],y+k[1])}}});

const paint=k=>all(`.slot[data-key="${k}"]`).forEach(s=>{let m=s.querySelector('img');const v=mem[k]||get(k);if(!v)return;if(!m){m=new Image();s.append(m)}s.classList.add('has');m.alt=names[k][0];m.src=v;m.draggable=false});
all('.slot').forEach((s,i)=>{const k=s.dataset.key,[a,b]=names[k];s.innerHTML=`<input type="file" accept="image/*" id="f-${k}-${i}" aria-label="放入${a}"><span><b>${a}</b>${b}</span>`;
 s.querySelector('input').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=await createImageBitmap(f),q=Math.min(1,1200/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*q;c.height=b.height*q;c.getContext('2d').drawImage(b,0,0,c.width,c.height);mem[k]=c.toDataURL('image/webp',.85);paint(k);say(put(k,mem[k])?'照片放好了，只有這台裝置看得到':'照片放好了，重新整理後會消失')}catch{say('這個檔案讀不到，請換成 JPG 或 PNG')}e.target.value=''}});
Object.keys(names).forEach(paint);

// zoom
all('.zoom').forEach(b=>{const m=b.firstElementChild,at=e=>{const r=b.getBoundingClientRect();if(e.clientX||e.clientY)m.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};
 b.onclick=e=>{at(e);b.classList.toggle('z')};b.onpointermove=e=>{if(b.classList.contains('z'))at(e)}});
all('.cv').forEach(b=>b.onclick=()=>say('履歷還沒放進來，等 PDF 到了再接上'));
// structure walk-through
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=+e.target.dataset.i;all('.step').forEach((s,n)=>s.classList.toggle('on',n===i));all('.stack .zoom').forEach((s,n)=>{s.classList.toggle('on',n===i);s.classList.remove('z')})}}),{rootMargin:'-45% 0px -45% 0px'});all('.step').forEach(s=>seen.observe(s));

// first screen: a small lens that shows the drawing behind the title and the portrait
{const bp=$('bp'),lay=$('lay').cloneNode(true),ph=$('who').cloneNode();
[lay,...lay.querySelectorAll('[id]'),ph].forEach(e=>e.removeAttribute('id'));lay.querySelector('.w1').setAttribute('class','w2');
lay.querySelector('.word').insertAdjacentHTML('beforeend','<svg class="gd" viewBox="0 0 5000 1000">'+[...Array(6)].map((_,i)=>`<line x1="${i*1000}" x2="${i*1000}" y1="-60" y2="1060"/>`).join('')+'<line x1="-120" x2="5120" y1="40" y2="40"/><line x1="-120" x2="5120" y1="960" y2="960"/></svg>');$('bpin').append(lay,ph);
let mx=0,my=0,x=innerWidth*.2,y=innerHeight*.4,r=0,seen=0,over=0,t0=performance.now(),raf=0;
const zones=[document.querySelector('h1.word')],inside=(e,a,b,m)=>{const q=e.getBoundingClientRect();return a>q.left-m&&a<q.right+m&&b>q.top-m&&b<q.bottom+m};
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;seen=1;over=inside(zones[0],mx,my,10)&&!(e.target.closest&&e.target.closest('a,button'));go()},{passive:true});
document.addEventListener('pointerleave',()=>{over=0;go()});
const mix=(a,b,t)=>a+(b-a)*t;
function tick(n){raf=0;if(now!=='home'||still)return;const w=innerWidth;if(scrollY>innerHeight)return;
 const t=(n-t0)/1000,small=w<=760,z=zones[0].getBoundingClientRect();let tx=mx,ty=my,base=over?Math.min(84,w*.05):0;
 // pass over the title once so the lens gets noticed, then wait for the mouse
 const k=cl((t-1.8)/3.2);if(!seen){tx=mix(z.left+z.width*.08,z.right-z.width*.08,k);ty=z.top+z.height/2;base=t>1.8&&t<5?(small?w*.11:Math.min(84,w*.05)):0}
 x+=(tx-x)*.16;y+=(ty-y)*.16;r+=(base-r)*.14;bp.style.clipPath=`circle(${Math.max(0,r).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
 if((!seen&&t<7)||Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(base-r)>.3)go()}
function go(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('hashchange',()=>setTimeout(go,300));document.addEventListener('visibilitychange',go);go()}

// headings and pictures come in once
if(!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
all('main section:not(.pg)>h2,.pair article,figure,.jobs,.skill').forEach(e=>{e.classList.add('up');io.observe(e)})}

// one notch, swipe or key press moves one whole page on the home view; long pages scroll normally
{let id=0,goal=0,lock=0,last=0,prev=0;const stop=()=>{cancelAnimationFrame(id);id=0};
const glide=(y,T)=>{stop();y=cl(Math.round(y),0,end());if(still){scrollTo(0,y);return}const a=scrollY,d=y-a,t0=performance.now();goal=y;T=T||Math.min(1100,560+Math.abs(d)*.28);const f=n=>{const t=cl((n-t0)/T),k=t<.5?4*t*t*t:1-(-2*t+2)**3/2;scrollTo(0,a+d*k);if(t<1)id=requestAnimationFrame(f);else{id=0;lock=performance.now()+120}};id=requestAnimationFrame(f)};
const turn=s=>{const y=id?goal:scrollY,l=tops(),n=s>0?l.find(v=>v>y+8):l.findLast(v=>v<y-8);if(n===undefined)return;glide(n)};
['touchstart','pointerdown'].forEach(e=>addEventListener(e,stop,{passive:true}));
addEventListener('wheel',e=>{if(now!=='home'||still||e.ctrlKey||!wide()||!fit()){stop();return}if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();
 // a trackpad keeps sending fading events after the fingers lift; those must not turn another page
 const n=performance.now(),d=Math.abs(e.deltaY)*(e.deltaMode?33:1),fresh=n-last>160||(d>=prev&&d>=50);last=n;prev=d;if(id||n<lock||d<4||!fresh)return;turn(Math.sign(e.deltaY))},{passive:false});
all('#dots button').forEach((b,i)=>b.onclick=()=>glide(tops()[i]));$('toend').onclick=()=>glide(end());
document.addEventListener('focusin',e=>{const p=e.target.closest('.pg');if(!p||still||!e.target.matches(':focus-visible'))return;const i=pgs.indexOf(p);if(fit()&&Math.abs((id?goal:scrollY)-tops()[i])>8)glide(tops()[i])});
let rs;addEventListener('resize',()=>{const i=at;size();wake();clearTimeout(rs);rs=setTimeout(()=>{if(now==='home'&&wide()&&!still&&fit()&&i>=0)scrollTo(0,tops()[i])},120)});
// arrow keys: up and down move, left and right change view
const long=s=>{const y=id?goal:scrollY,l=all('#v-'+now+'>section').map(e=>cl(Math.round(e.getBoundingClientRect().top+scrollY-60),0,end())).concat(end()),n=s>0?l.find(v=>v>y+innerHeight*.3):l.findLast(v=>v<y-innerHeight*.3);glide(n===undefined?(s>0?end():0):Math.abs(n-y)>innerHeight*.95?y+s*innerHeight*.8:n)};
addEventListener('keydown',e=>{const el=e.target.closest?e.target:document.body;if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||el.closest('input:not([type=file]),textarea,select,[contenteditable]'))return;const K=e.key;
 if((K==='ArrowLeft'||K==='ArrowRight')&&!e.shiftKey){const n=now==='monitor'?(K==='ArrowRight'?2:1):pages.indexOf(now)+(K==='ArrowRight'?1:-1);if(!pages[n])return;e.preventDefault();if(e.repeat)return;stop();location.hash=pages[n];return}
 const book=now==='home'&&fit(),space=K===' '&&!el.closest('button,a,label,[tabindex]');const s=K==='ArrowDown'&&!e.shiftKey||book&&(K==='PageDown'||space&&!e.shiftKey)?1:K==='ArrowUp'&&!e.shiftKey||book&&(K==='PageUp'||space&&e.shiftKey)?-1:0;if(!s)return;
 e.preventDefault();if(e.repeat&&id)return;book?turn(s):long(s)})}

show();draw();
}
