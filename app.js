{
const $=i=>document.getElementById(i), all=q=>[...document.querySelectorAll(q)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let sayT; const say=t=>{$('say').textContent=t;clearTimeout(sayT);sayT=setTimeout(()=>$('say').textContent='',3500)};

// pages: #home #work #about, with the work picture morphing between list and page
const pages=['home','work','about'], here=()=>pages.includes(location.hash.slice(1))?location.hash.slice(1):'home';
const pos={}; let now='';
function show(){const v=here();if(v===now)return;now=v;
 pages.forEach(p=>$('v-'+p).classList.toggle('on',p===v));
 all('header nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 all('[data-hero]').forEach(i=>i.style.viewTransitionName=i.closest('main').id==='v-'+v?'hero':'none');
 scrollTo(0,v==='home'?pos.home||0:0);draw()}
addEventListener('scroll',()=>{if(now==='home'&&here()==='home')pos.home=scrollY},{passive:true});
addEventListener('hashchange',()=>{const a=now,b=here();if(document.startViewTransition&&!still&&a!==b&&a!=='about'&&b!=='about')document.startViewTransition(show);else show()});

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
 const g=cl((q-.72)/.28);if(g>0){lc.lineWidth=1.2;lc.font='500 17px "Spline Sans Mono",monospace';lc.fillStyle='#fff';[['w','720',0,-12,'center'],['h','614',12,0,'left']].forEach(([k,t,ox,oy,al])=>{const [a,b,c,d]=L.dim[k],mx=(c[0]+d[0])/2,my=(c[1]+d[1])/2,m=(u,v)=>{lc.beginPath();lc.moveTo(u[0],u[1]);lc.lineTo(u[0]+(v[0]-u[0])*g,u[1]+(v[1]-u[1])*g);lc.stroke()};m(a,c);m(b,d);m([mx,my],c);m([mx,my],d);lc.globalAlpha=fade*g;lc.textAlign=al;lc.fillText(t+' mm',mx+ox,my+oy)})}
 lc.restore()}
function story(p){const wide=innerWidth>760,wipe=still?1:ss(p,.15,.25);
 const i=p<.64?Math.round(29*ss(p,.25,.46)):29+Math.round((LAST-29)*cl((p-.64)/.22));
 const x=ss(p,.48,.53)*(1-ss(p,.6,.64)),q=ss(p,.87,.92),f=near(still?LAST:i);
 cx.clearRect(0,0,1120,700);
 const R=$('rig').getBoundingClientRect(),edge=wipe*innerWidth,ex=(edge-R.left)/R.width*1120;
 $('pale').style.transform=`scaleX(${wipe})`;if(!still){const d=ss(p,.47,.52),w=ss(p,.62,.68),m=(a,b,t)=>a.map((v,n)=>v+(b[n]-v)*t),k=m(m([223,227,226],[20,24,27],d),[204,63,0],w);$('pale').style.background=`rgb(${k.map(Math.round)})`;document.querySelector('.grid').style.transform=`translate(${-p*160}px,${-p*64}px)`;caps.forEach(({e},n)=>{if(n)e.style.color=n===1?'':'#fff'})}
 if(f&&wipe>0){cx.save();if(wipe<1){cx.beginPath();cx.rect(0,0,Math.max(0,ex),700);cx.clip()}
  if(x>0&&F.in){cx.drawImage(F.in,0,0,1120,700);cx.globalAlpha=1-.8*x;cx.drawImage(f,0,0,1120,700)}
  else if(q>0&&F.mine&&i===LAST){cx.globalAlpha=1-.8*q;cx.drawImage(f,0,0,1120,700);cx.globalAlpha=q;cx.drawImage(F.mine,0,0,1120,700)}
  else cx.drawImage(f,0,0,1120,700);cx.restore()}
 lines(cl(p/.13),1-ss(p,.17,.25));
 if(wipe>0&&wipe<1){lc.clearRect(0,0,ex*2,1400)}
 const mid=1-ss(p,.62,.74);if(!still)$('rig').style.transform=`translate(calc(-50% + ${wide?15*mid:0}vw),-48%) scale(${wide?.96:1})`;
 caps.forEach(({e,a,b})=>{if(still)return;const o=Math.min(a<=0?1:ss(p,a,a+.025),1-ss(p,b-.02,b));e.style.opacity=o;e.style.visibility=o>.01?'visible':'hidden';e.style.transform=`translateY(${(1-ss(p,a-.001,a+.03))*(a?28:0)}px)`});
 gs.forEach((g,n)=>{const a=still?1:cl((p-.9-n*.012)/.03);g.style.opacity=a?1:0;g.children[1].style.strokeDashoffset=1-a;g.children[2].style.opacity=a>.8?1:0})}
const prog=(e,o=0)=>{const r=e.getBoundingClientRect();return cl((o-r.top)/(r.height-innerHeight||1))};
let sp=-1,run=0;
function frame(){run=0;if(now!=='home')return;
 const t=still?1:prog($('story'));if(sp<0||still)sp=t;sp+=(t-sp)*.16;if(Math.abs(t-sp)<.0004)sp=t;story(sp);
 const g=still?1:prog($('grow'),innerHeight*.35),k=ss(g,.16,.72);$('gimg').style.clipPath=`inset(${24*(1-k)}% ${30*(1-k)}%)`;$('grow').querySelector('.gt').style.opacity=ss(g,.62,.8);
 const e=still?1:prog($('fin'),innerHeight*.3),ff=near(Math.round(LAST-(LAST-0)*ss(e,.05,.85)));if(ff){c2.clearRect(0,0,1120,700);c2.drawImage(ff,0,0,1120,700)}
 const st=$('story').getBoundingClientRect(),fr=$('fin').getBoundingClientRect();{const v=still?1:1-ss(prog($('hero')),.16,.36);all('.hi,.iam,.who').forEach(e=>{e.style.opacity=v;e.style.visibility=v>.01?'visible':'hidden'})}const inS=st.top<30&&st.bottom>60,ph=innerHeight>0&&still?'':fr.top<30?'o':st.top>=30&&$('hero').getBoundingClientRect().bottom>60?'k':inS?(sp<.2||(sp>.475&&sp<.63)?'k':sp>=.63?'o':''):'';$('hd').className=ph+($('hero').getBoundingClientRect().top>-($('hero').offsetHeight-innerHeight)*.3&&!still?' h':'');
 if(sp!==t)wake()}
function wake(){if(!run)run=requestAnimationFrame(frame)}
const draw=()=>{if(now!=='home')$('hd').className='';sp=-1;wake()};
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
show();draw();
}
