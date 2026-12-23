{
const $=i=>document.getElementById(i), all=q=>[...document.querySelectorAll(q)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let sayT; const say=t=>{$('say').textContent=t;clearTimeout(sayT);sayT=setTimeout(()=>$('say').textContent='',3500)};

// pages: #home #work #about, with the work picture morphing between list and page
const pages=['home','work','about'], here=()=>pages.includes(location.hash.slice(1))?location.hash.slice(1):'home';
const veil=f=>{const v=$('veil');v.style.visibility='visible';const o={duration:380,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'};v.animate([{transform:'translateY(101%)'},{transform:'none'}],o).finished.then(()=>{f();v.animate([{transform:'none'},{transform:'translateY(-101%)'}],{...o,duration:480}).finished.then(()=>v.style.visibility='')})};
const pos={}; let now='';
function show(){const v=here();if(v===now)return;now=v;
 pages.forEach(p=>$('v-'+p).classList.toggle('on',p===v));
 all('header nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 all('[data-hero]').forEach(i=>i.style.viewTransitionName=i.closest('main').id==='v-'+v?'hero':'none');
 scrollTo(0,v==='home'?pos.home||0:0);draw()}
addEventListener('scroll',()=>{if(now==='home'&&here()==='home')pos.home=scrollY},{passive:true});
addEventListener('hashchange',()=>{const a=now,b=here();if(document.startViewTransition&&!still&&a!==b&&a!=='about'&&b!=='about')document.startViewTransition(show);else if(!still&&a!==b)veil(show);else show()});

// home: line drawing, material, turn, see-through, teardown
const root=document.documentElement,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
const cv=$('cv'),cx=cv.getContext('2d'),lc=$('ln').getContext('2d'),c2=$('cv2').getContext('2d'),LAST=65,F={};let L=null;
const load=k=>F[k]?0:new Promise(r=>{const m=new Image();m.onload=()=>{F[k]=m;wake();r()};m.onerror=r;m.src=`fr/${typeof k==='number'?String(k).padStart(2,'0'):k}.webp`});
const near=i=>{for(let d=0;d<=LAST;d++){if(F[i-d])return F[i-d];if(F[i+d])return F[i+d]}};
fetch('lines.json').then(r=>r.json()).then(d=>{L=d;L.len=L.lines.map(q=>{let s=0;for(let i=2;i<q.length;i+=2)s+=Math.hypot(q[i]-q[i-2],q[i+1]-q[i-1]);return s});wake()}).catch(()=>{});
const P={"deco": [0.7291, 0.5395], "panel": [0.7018, 0.8073], "frame": [0.6052, 0.7767], "elec": [0.5386, 0.4769], "rear": [0.4124, 0.7171], "hinge": [0.2976, 0.544], "stand": [0.1746, 0.4582]};
const tags=[['rear','背蓋與按鍵',0,-70,'middle'],['frame','金屬背板',0,-70,'middle'],['elec','I/O 支架',0,150,'middle'],['deco','前飾條',48,-74,'middle']];
$('lead').innerHTML=tags.map(([k,t,dx,dy,an])=>{const x=P[k][0]*1120,y=(1-P[k][1])*700;return `<g><circle cx="${x}" cy="${y}" r="5"/><polyline pathLength="1" stroke-dasharray="1" points="${x},${y} ${x+dx},${y+dy}"/><text x="${x+dx}" y="${y+dy+(dy>0?22:-10)}" text-anchor="${an}">${t}</text></g>`}).join('');
const gs=all('#lead g'),caps=all('.cap').map(e=>({e,a:+e.dataset.a,b:+e.dataset.b}));
function lines(q,fade){lc.clearRect(0,0,2240,1400);if(!L||fade<=0)return;lc.save();lc.scale(2,2);lc.strokeStyle='#fff';lc.lineWidth=1.6;lc.lineCap=lc.lineJoin='round';lc.globalAlpha=fade;const n=L.lines.length;
 L.lines.forEach((l,k)=>{let s=cl((q*1.25-k/n*.7)/.5)*L.len[k];if(s<=0)return;lc.beginPath();lc.moveTo(l[0],l[1]);for(let i=2;i<l.length&&s>0;i+=2){const dx=l[i]-l[i-2],dy=l[i+1]-l[i-1],d=Math.hypot(dx,dy)||1,t=Math.min(1,s/d);lc.lineTo(l[i-2]+dx*t,l[i-1]+dy*t);s-=d}lc.stroke()});
 const g=cl((q-.72)/.28);if(g>0){lc.lineWidth=1.2;lc.font='500 17px "Spline Sans Mono",monospace';lc.fillStyle='#fff';[['w','720',0,-12,'center'],['h','614',12,0,'left']].forEach(([k,t,ox,oy,al])=>{const [a,b,c,d]=L.dim[k],mx=(c[0]+d[0])/2,my=(c[1]+d[1])/2,m=(u,v)=>{lc.beginPath();lc.moveTo(u[0],u[1]);lc.lineTo(u[0]+(v[0]-u[0])*g,u[1]+(v[1]-u[1])*g);lc.stroke()};m(a,c);m(b,d);m([mx,my],c);m([mx,my],d);lc.globalAlpha=fade*g;lc.textAlign=al;lc.fillText(Math.round(t*g)+' mm',mx+ox,my+oy)})}
 lc.restore()}
function story(p){const wide=innerWidth>760,wipe=still?1:ss(p,.15,.25);
 const i=p<.64?Math.round(29*ss(p,.25,.46)):29+Math.round((LAST-29)*cl((p-.64)/.22));
 const x=ss(p,.48,.53)*(1-ss(p,.6,.64)),q=ss(p,.87,.92),f=near(still?LAST:i);
 cx.clearRect(0,0,1120,700);
 const R=$('rig').getBoundingClientRect(),edge=wipe*innerWidth,ex=(edge-R.left)/R.width*1120;
 $('pale').style.transform=`scaleX(${wipe})`;$('scan').style.cssText=`transform:translateX(${edge}px);opacity:${wipe>0&&wipe<1?1:0}`;document.querySelector('.grid').style.transform=`translateY(${-40*((p*6)%1)}px)`;
 if(f&&wipe>0){cx.save();if(wipe<1){cx.beginPath();cx.rect(0,0,Math.max(0,ex),700);cx.clip()}
  if(x>0&&F.in){cx.drawImage(F.in,0,0,1120,700);cx.globalAlpha=1-.8*x;cx.drawImage(f,0,0,1120,700)}
  else if(q>0&&F.mine&&i===LAST){cx.globalAlpha=1-.8*q;cx.drawImage(f,0,0,1120,700);cx.globalAlpha=q;cx.drawImage(F.mine,0,0,1120,700)}
  else cx.drawImage(f,0,0,1120,700);cx.restore()}
 lines(cl(p/.13),1-ss(p,.17,.25));
 if(wipe>0&&wipe<1){lc.clearRect(0,0,ex*2,1400)}
 const mid=1-ss(p,.62,.74);if(!still)$('rig').style.transform=`translate(calc(-50% + ${wide?15*mid:0}vw),-48%) scale(${wide?.96:1})`;
 caps.forEach(({e,a,b})=>{if(still)return;const o=Math.min(a<=0?1:ss(p,a,a+.025),1-ss(p,b-.02,b));e.style.opacity=o;e.style.visibility=o>.01?'visible':'hidden';e.classList.toggle('in',o>.25);e.style.transform=`translateY(${(1-ss(p,a-.001,a+.03))*(a?28:0)}px)`});
 gs.forEach((g,n)=>{const a=still?1:cl((p-.9-n*.012)/.03);g.style.opacity=a?1:0;g.children[1].style.strokeDashoffset=1-a;g.children[2].style.opacity=a>.8?1:0})}
const prog=(e,o=0)=>{const r=e.getBoundingClientRect();return cl((o-r.top)/(r.height-innerHeight||1))};
let sp=-1,run=0;
function frame(){run=0;if(now!=='home')return;
 const t=still?1:prog($('story'));if(sp<0||still)sp=t;sp+=(t-sp)*.16;if(Math.abs(t-sp)<.0004)sp=t;story(sp);
 const g=still?1:prog($('grow'),innerHeight*.35),k=ss(g,.16,.72);$('gimg').style.clipPath=`inset(${24*(1-k)}% ${30*(1-k)}%)`;$('gimg').style.transform=`scale(${1.28-.28*k})`;$('grow').querySelector('.gt').style.opacity=ss(g,.62,.8);
 const e=still?1:prog($('fin'),innerHeight*.3),ff=near(Math.round(LAST-(LAST-0)*ss(e,.05,.85)));if(ff){c2.clearRect(0,0,1120,700);c2.drawImage(ff,0,0,1120,700)}
 const st=$('story').getBoundingClientRect(),fr=$('fin').getBoundingClientRect();const hr=$('hero').getBoundingClientRect(),hp=still?0:cl(-hr.top/(hr.height-innerHeight));$('hd').classList.toggle('h',hp<.85&&!still);$('hd').classList.toggle('o',!still&&((hp>.55&&st.bottom>60&&sp<.2)||fr.top<30));
 if(sp!==t)wake()}
function wake(){if(!run)run=requestAnimationFrame(frame)}
const draw=()=>{if(now!=='home')$('hd').classList.remove('o','h');sp=-1;wake()};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);
Promise.all([0,29,LAST,'in','mine'].map(load)).then(async()=>{for(const s of[8,4,2,1])await Promise.all([...Array(LAST+1).keys()].filter(i=>!(i%s)).map(load))});
$('toend').onclick=()=>scrollTo({top:document.body.scrollHeight,behavior:still?'auto':'smooth'});

// photo slots: pick a picture, keep a small copy in this browser
const names={me:['放你的照片','去背半身照，PNG 最好'],me2:['另一張照片','工作中的樣子'],w2:['第二件作品的照片','橫式一張'],w3:['第三件作品的照片','橫式一張'],d1:['手繪草圖','點一下放圖'],d2:['打樣照片','點一下放圖'],d3:['失敗的版本','點一下放圖'],l1:['興趣或收藏','點一下放圖'],l2:['興趣或收藏','點一下放圖'],l3:['興趣或收藏','點一下放圖']};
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
all('.slot').forEach((s,i)=>{const k=s.dataset.key,[a,b]=names[k];s.innerHTML=(k==='me'?'<svg viewBox="0 0 360 460" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path fill="#cc3f00" d="M180 18c-52 0-84 37-84 88 0 42 17 78 44 97v33c0 14-8 22-24 28l-62 24C22 301 8 330 4 372l-4 88h360l-4-88c-4-42-18-71-50-84l-62-24c-16-6-24-14-24-28v-33c27-19 44-55 44-97 0-51-32-88-84-88z"/></svg>':'')+`<input type="file" accept="image/*" id="f-${k}-${i}" aria-label="放入${a}"><span><b>${a}</b>${b}</span>`;
 s.querySelector('input').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=await createImageBitmap(f),q=Math.min(1,1200/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*q;c.height=b.height*q;c.getContext('2d').drawImage(b,0,0,c.width,c.height);mem[k]=c.toDataURL('image/webp',.85);paint(k);say(put(k,mem[k])?'照片放好了，只有這台裝置看得到':'照片放好了，重新整理後會消失')}catch{say('這個檔案讀不到，請換成 JPG 或 PNG')}e.target.value=''}});
Object.keys(names).forEach(paint);

// zoom
all('.zoom').forEach(b=>{const m=b.firstElementChild,at=e=>{const r=b.getBoundingClientRect();if(e.clientX||e.clientY)m.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};
 b.onclick=e=>{at(e);b.classList.toggle('z')};b.onpointermove=e=>{if(b.classList.contains('z'))at(e)}});
all('.cv').forEach(b=>b.onclick=()=>say('履歷還沒放進來，等 PDF 到了再接上'));
// structure walk-through
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=+e.target.dataset.i;all('.step').forEach((s,n)=>s.classList.toggle('on',n===i));all('.stack .zoom').forEach((s,n)=>{s.classList.toggle('on',n===i);s.classList.remove('z')})}}),{rootMargin:'-45% 0px -45% 0px'});all('.step').forEach(s=>seen.observe(s));

// first screen: a lens that shows the drawing behind the finished thing
{const hero=$('hero'),bp=$('bp'),ring=$('ring'),gd=document.querySelector('.gd');
gd.setAttribute('viewBox','0 0 5000 1000');gd.innerHTML=[...Array(6)].map((_,i)=>`<line x1="${i*1000}" x2="${i*1000}" y1="-60" y2="1190"/>`).join('')+'<line x1="-120" x2="5120" y1="40" y2="40"/><line x1="-120" x2="5120" y1="960" y2="960"/><line x1="0" x2="5000" y1="1130" y2="1130"/>'+[...Array(5)].map((_,i)=>`<line x1="${i*1000}" y1="960" x2="${i*1000+1000}" y2="40" stroke-dasharray="14 5 3 5"/>`).join('');
const slot=document.querySelector('.who'),copy=()=>{const im=slot.querySelector('img'),s=slot.querySelector('svg');$('who2').innerHTML=im?`<img src="${im.src}" alt="">`:s?s.outerHTML:''};copy();new MutationObserver(copy).observe(slot,{childList:true,subtree:true});
let mx=0,my=0,x=0,y=0,r=0,seen=0,t0=performance.now(),raf=0,hot=0;
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;seen=performance.now();hot=e.target.closest&&e.target.closest('a,button')?1:0;go()},{passive:true});
function tick(n){raf=0;if(now!=='home'||still)return;const b=hero.getBoundingClientRect(),w=innerWidth,h=innerHeight,p=cl(-b.top/(b.height-h));if(p>=1&&b.top<-b.height){return}
 const t=(n-t0)/1000,auto=!seen||n-seen>6000,small=w<=760;let tx=mx,ty=my;if(auto){tx=w*(small?.5+.38*Math.sin(t*.55):.36+.27*Math.sin(t*.5));ty=small?60+h*.015+w*.24+w*.07*Math.sin(t*1.1):h*.3+h*.1*Math.sin(t*.9)}
 const g=ss(p,.12,.72);tx=mix(tx,w*.5,g);ty=mix(ty,h*.5,g);x+=(tx-x)*(g>0?.3:.13);y+=(ty-y)*(g>0?.3:.13);const base=t<2.1?0:(hot?26:(small?w*.2:Math.min(150,w*.115)));r+=(base-r)*.12;const R=mix(r,Math.hypot(w,h)*.62,g*g);
 bp.style.clipPath=`circle(${R.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
 hero.style.setProperty('--s',ss(p,0,.7).toFixed(3));const out=ss(p,.6,.95);$('bpin').style.cssText=`opacity:${1-out};transform:translateY(${-out*90}px)`;$('hpin').style.visibility=p>=1?'hidden':'visible';
 go()}
const mix=(a,b,t)=>a+(b-a)*t;function go(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
addEventListener('scroll',go,{passive:true});addEventListener('hashchange',()=>setTimeout(go,500));document.addEventListener('visibilitychange',go);x=innerWidth*.36;y=innerHeight*.3;go()}

// headings rise, pictures unroll
if(!still){const split=(e,n={v:0})=>{[...e.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();(c.data.match(/[A-Za-z0-9\/.+×]+|\s+|./gu)||[]).forEach(s=>{if(!s.trim()){f.append(s);return}const o=document.createElement('span'),i=document.createElement('i');o.className='ch';i.style.setProperty('--n',n.v++);i.textContent=s;o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType===1&&!c.classList.contains('todo'))split(c,n)})};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
all('main h2,main h1:not(.word)').forEach(e=>{const s=e.textContent;split(e);e.setAttribute('aria-label',s);if(!e.closest('.cap'))io.observe(e)});
all('.pair .slot,figure img,.bio .slot').forEach(e=>{const w=document.createElement('div');w.className='rvw';e.before(w);w.append(e);e.classList.add('rv');new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){e.classList.add('in');o.disconnect()}}),{threshold:.1}).observe(w)});
// cards lean toward the pointer
if(matchMedia('(hover:hover)').matches){all('.pair .slot').forEach(e=>{e.onpointermove=v=>{const b=e.parentNode.getBoundingClientRect(),a=(v.clientX-b.left)/b.width-.5,c=(v.clientY-b.top)/b.height-.5;e.style.transform=`perspective(900px) rotateY(${a*14}deg) rotateX(${-c*14}deg) scale(1.02)`};e.onpointerleave=()=>e.style.transform=''});
 all('.btn').forEach(e=>{e.addEventListener('pointermove',v=>{const b=e.getBoundingClientRect();e.style.translate=`${(v.clientX-b.left-b.width/2)*.18}px ${(v.clientY-b.top-b.height/2)*.28}px`});e.addEventListener('pointerleave',()=>e.style.translate='')});
 const pk=$('peek');all('#rows li').forEach(l=>{l.onpointerenter=()=>{if(l.dataset.img){pk.src=l.dataset.img;pk.classList.add('on')}};l.onpointerleave=()=>pk.classList.remove('on');l.onpointermove=v=>pk.style.transform=`translate(${Math.min(innerWidth-pk.offsetWidth-20,v.clientX+30)}px,${v.clientY-pk.offsetHeight*.55}px) rotate(${(v.clientX/innerWidth-.5)*8}deg)`})}
// skill rows slide in from alternate sides with the scroll
const li=all('#rows li>span'),slide=()=>{if(now!=='home')return;li.forEach((s,i)=>{const b=s.parentNode.getBoundingClientRect(),k=1-ss(1-b.top/innerHeight,0,.42);s.style.transform=`translateX(${(i%2?1:-1)*k*46}vw)`})};addEventListener('scroll',slide,{passive:true});slide()}

show();draw();
}
