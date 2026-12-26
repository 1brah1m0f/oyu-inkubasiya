{
const $=i=>document.getElementById(i);
/* dil: /en səhifəsində mətnlər ingiliscədir */
const EN=document.documentElement.lang==='en';
const L=EN?{menu:'Menu',close:'Close',vid:'Watch the video',pics:'See all photos',open:'Open on Instagram',openT:'Open on Instagram: ',openP:'Open the post on Instagram',nobody:'This post has no text.',orig:'The original text is in Azerbaijani.',all:'All',h:'Hackathons',t:'Training',u:'Student success',x:'News',none:q=>`No posts found for “${q}”. Try another word or section.`,cnt:(a,b)=>`${a} of ${b} posts`,stop:'Pause the photos',play:'Play the photos',frame:'Instagram post',allR:n=>`Show all ${n} results`,few:'Show fewer'}
:{menu:'Menyu',close:'Bağlayın',vid:'Videoya baxın',pics:'Bütün şəkillərə baxın',open:'Instagram-da açın',openT:'Instagram-da açın: ',openP:'Paylaşımı Instagram-da açın',nobody:'Bu paylaşımın mətni yoxdur.',all:'Hamısı',h:'Hakatonlar',t:'Təlimlər',u:'Tələbə uğurları',x:'Xəbərlər',none:q=>`“${q}” üzrə paylaşım tapılmadı. Başqa söz yazın və ya bölməni dəyişin.`,cnt:(a,b)=>`${a} / ${b} paylaşım`,stop:'Fotoların hərəkətini dayandırın',play:'Fotoları hərəkət etdirin',frame:'Instagram paylaşımı',allR:n=>`Bütün nəticələri göstərin (${n})`,few:'Siyahını yığın'};
if(EN){const M={yanvar:'January',fevral:'February',mart:'March',aprel:'April',may:'May',iyun:'June',iyul:'July',avqust:'August',sentyabr:'September',oktyabr:'October',noyabr:'November',dekabr:'December'},BY={'Odlar Yurdu Universiteti (Tələbə Elmi Cəmiyyəti)':'Odlar Yurdu University (Student Scientific Society)','Odlar Yurdu Universiteti':'Odlar Yurdu University','İnnovasiyalar Mərkəzi':'Innovation Center','OYU Tələbə Həmkarlar İttifaqı Komitəsi':'OYU Student Trade Union Committee','OYU İnkubasiya Mərkəzi':'OYU Incubation Center','OYU THİK İT Klubu':'OYU THİK IT Club','Odlar Yurdu Universiteti (Magistratura)':'Odlar Yurdu University (Master’s)'};
  window.POSTS.forEach(p=>{const e=window.POSTS_EN[p.c];p.t=e.t;p.d=p.d.replace(/[a-z]+/,m=>M[m]||m);p.by=BY[p.by]||p.by;if(e.b)p.b=e.b;else p.o=p.b?1:0})}
const menu=on=>{$('hd').classList.toggle('on',on);$('mb').setAttribute('aria-expanded',on);$('mb').textContent=on?L.close:L.menu};
$('mb').addEventListener('click',()=>menu(!$('hd').classList.contains('on')));$('nv').addEventListener('click',e=>e.target.closest('a')&&menu(false));

/* ---------- bloq, foto lent, yol xətti ---------- */
const POSTS=window.POSTS,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const by=c=>POSTS.findIndex(p=>p.c===c),src=p=>p.w?`/img/p/${p.c}.webp`:'/img/logo.webp',ig=p=>`https://www.instagram.com/${p.v?'reel':'p'}/${p.c}/`;
const IG='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2.5" y="2.5" width="15" height="15" rx="4.5"/><circle cx="10" cy="10" r="3.6"/><circle cx="14.3" cy="5.7" r=".6" fill="currentColor"/></svg>';

/* post pəncərəsi */
const dlg=$('dlg');let cur=-1,list=POSTS.map((_,i)=>i),from=null;
const fill=i=>{cur=i;const p=POSTS[i];
  $('dm').innerHTML=`<a href="${ig(p)}" target="_blank" rel="noopener" aria-label="${L.openP}"><img src="${src(p)}" alt="${esc(p.t)}"></a>`;
  $('dt').textContent=p.t;$('di').textContent=`${p.d}, ${p.by}`;
  $('da').innerHTML=(p.w&&(p.v||p.m)?`<button class="b" type="button" id="em">${p.v?L.vid:L.pics}</button>`:'')+`<a class="b o" href="${ig(p)}" target="_blank" rel="noopener">${L.open}</a>`;
  $('db').lang=p.o?'az':document.documentElement.lang;$('db').innerHTML=(p.o?`<small lang="en">${L.orig}</small>`:'')+(p.b?esc(p.b).replace(/(^|\s)(#[^\s#]+)/g,'$1<em>$2</em>'):L.nobody);
  $('em')?.addEventListener('click',e=>{e.target.remove();$('dm').innerHTML=`<iframe src="https://www.instagram.com/${p.v?'reel':'p'}/${p.c}/embed/" title="${L.frame}" allow="autoplay;encrypted-media;fullscreen" loading="eager"></iframe>`});
  dlg.querySelector('.tx').scrollTop=0;dlg.scrollTop=0;
  const k=list.indexOf(i);$('dp').disabled=k<=0;$('dn').disabled=k<0||k>=list.length-1;$('dp').style.opacity=$('dp').disabled?.35:1;$('dn').style.opacity=$('dn').disabled?.35:1};
/* öz hekayəsi olan tələbə (Instagram paylaşımı yoxdur) */
const WHO=EN?{amin:{t:'Amin Rəhimov',s:'Computer engineering, English-taught program, 2nd year',p:'DfVBg1xiCjc',l:'DevOra at GameJam+',b:`Amin draws 2D art for games and is learning 3D modelling. He also works with Python and web programming.

He is the art director of DevOra, the game studio he founded with his groupmates. The team is now making SOCCER PACKS, a football card game.

Events he took part in during 2026:
• OYU Game Jam: 5th place
• GameJam+: 6th place
• GamePons Jam: 10th place
• GəncVİZYON Ideathon: finalist
• Odlar Yurdu GameDev Bootcamp: participant
• Replit AI & Dev Hackathon Baku: participant`},
kenan:{t:'Kənan Əhmədov',s:'Full stack developer. Information technology, 3rd year',p:'DQpeuSgCFrE',l:'ICPC result',b:`Kənan works with TypeScript, React and Node.js.

His latest project is Sərfəli Səbət, a service that compares prices in Azerbaijani supermarkets and works out the total cost of a basket.

He completed the Full Stack Web Development program at Div Academy in December 2026. He holds a first-degree diploma in front-end development.

With his team he took 5th place at Gameponsjam Vol. 5 and was accepted into the Gamepons Compass IV game incubation program. After this success they founded the game studio HamsterGang, which has released the games Donertective and After Zero.

Results:
• ICPC Azerbaijan: qualified for the regional round in 2024, 2025 and 2026
• FireLand Hackathon: 5th place
• Gameponsjam Vol. 5: 5th place
• OYU GameDev Bootcamp: 8th place`}}:{amin:{t:'Amin Rəhimov',s:'Kompüter mühəndisliyi, ingilis bölməsi, 2-ci kurs',p:'DfVBg1xiCjc',l:'DevOra-nın GameJam+ nəticəsi',b:`Oyunlar üçün 2D qrafika çəkir, 3D modelləşdirmə öyrənir. Python və veb proqramlaşdırma ilə də məşğul olur.

Qrup yoldaşları ilə birlikdə qurduğu DevOra oyun studiyasının art direktorudur. Komanda hazırda SOCCER PACKS adlı futbol kart oyununu hazırlayır.

2026-cı ildə iştirak etdiyi tədbirlər:
• OYU Game Jam: 5-ci yer
• GameJam+: 6-cı yer
• GamePons Jam: 10-cu yer
• GəncVİZYON ideyatonu: finalist
• Odlar Yurdu GameDev Bootcamp: iştirakçı
• Replit AI & Dev Hackathon Baku: iştirakçı`},
kenan:{t:'Kənan Əhmədov',s:'Full stack proqramçı. İnformasiya texnologiyaları, 3-cü kurs',p:'DQpeuSgCFrE',l:'ICPC nəticəsi',b:`TypeScript, React və Node.js ilə işləyir.

Son layihəsi Sərfəli Səbətdir: Azərbaycan supermarketlərində qiymətləri müqayisə edən və səbətin ümumi məbləğini hesablayan xidmət.

Div Academy-nin Full Stack Web Development proqramını 2026-cı ilin dekabrında bitirib. Frontend üzrə I dərəcəli diplomu var.

Komandası ilə Gameponsjam Vol. 5-də 5-ci yeri qazanaraq Gamepons Compass IV oyun inkubasiya proqramına qəbul olunub. Bu uğurdan sonra HamsterGang oyun studiyasını qurublar. Studiya Donertective və After Zero oyunlarını buraxıb.

Nəticələri:
• ICPC Azerbaijan: 2024, 2025 və 2026-cı illərdə regional mərhələyə vəsiqə
• FireLand Hackathon: 5-ci yer
• Gameponsjam Vol. 5: 5-ci yer
• OYU GameDev Bootcamp: 8-ci yer`}};
const fillWho=(w,im)=>{cur=-1;list=[];$('dm').innerHTML=`<img src="${im.getAttribute('src')}" alt="${esc(w.t)}">`;$('dt').textContent=w.t;$('di').textContent=w.s;
  $('da').innerHTML=`<button class="b o" type="button">${w.l}</button>`;$('da').firstChild.addEventListener('click',()=>{list=POSTS.map((_,i)=>i);fill(by(w.p));history.replaceState(null,'','#p-'+w.p)});
  $('db').lang=document.documentElement.lang;$('db').textContent=w.b;dlg.querySelector('.tx').scrollTop=0;dlg.scrollTop=0;['dp','dn'].forEach(x=>{$(x).disabled=true;$(x).style.opacity=.35})};
document.querySelectorAll('[data-who]').forEach(b=>b.addEventListener('click',()=>{const im=b.querySelector('img');from=b;im.style.viewTransitionName='post';
  vt(()=>{im.style.viewTransitionName='';fillWho(WHO[b.dataset.who],im);dlg.showModal();document.documentElement.style.overflow='hidden';$('dm').firstChild.style.viewTransitionName='post'},()=>{const d=$('dm').querySelector('img');if(d)d.style.viewTransitionName=''})}));
const vt=(f,done)=>{if(!document.startViewTransition||calm){f();done?.();return}const t=document.startViewTransition(f);t.finished.finally(()=>done?.())};
const open=(i,el)=>{const im=el?.querySelector('img');from=el||null;if(im)im.style.viewTransitionName='post';
  vt(()=>{if(im)im.style.viewTransitionName='';fill(i);dlg.showModal();document.documentElement.style.overflow='hidden';const d=$('dm').querySelector('img');if(im)d.style.viewTransitionName='post'},()=>{const d=$('dm').querySelector('img');if(d)d.style.viewTransitionName=''});
  history.replaceState(null,'','#p-'+POSTS[i].c)};
const shut=()=>{if(!dlg.open)return;const im=from?.isConnected&&from.querySelector('img'),d=$('dm').querySelector('img');const ok=im&&d&&im.src===d.src;if(ok)d.style.viewTransitionName='post';
  vt(()=>{dlg.close();$('dm').innerHTML='';document.documentElement.style.overflow='';if(ok)im.style.viewTransitionName='post'},()=>{if(im)im.style.viewTransitionName=''});
  history.replaceState(null,'',location.pathname)};
const step=n=>{const k=list.indexOf(cur)+n;if(k>=0&&k<list.length){fill(list[k]);history.replaceState(null,'','#p-'+POSTS[list[k]].c)}};
$('dx').addEventListener('click',shut);$('dp').addEventListener('click',()=>step(-1));$('dn').addEventListener('click',()=>step(1));
dlg.addEventListener('cancel',e=>{e.preventDefault();shut()});dlg.addEventListener('click',e=>e.target===dlg&&shut());
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-post]');if(b&&!moved){list=POSTS.map((_,i)=>i);const c=b.closest('#posts li');if(c)list=hits;open(by(b.dataset.post),c||b)}});

/* bloq siyahısı */
const G=[['',L.all],['h',L.h],['t',L.t],['u',L.u],['x',L.x]];let g='',shown=12,hits=[];const page=12;
$('chips').innerHTML=G.map(([k,n])=>`<button type="button" data-g="${k}" aria-pressed="${k===''}">${n} <span>${k?POSTS.filter(p=>p.g===k).length:POSTS.length}</span></button>`).join('');
const card=(p,n)=>`<li class="new" style="--n:${n}"><a class="pic${p.w?'':' no'}" href="${ig(p)}" target="_blank" rel="noopener" aria-label="${L.openT}${esc(p.t)}"><img src="${src(p)}" alt="" loading="lazy"${p.w?` width="${p.w}" height="${p.h}"`:''}><i>${IG}</i></a><button type="button" data-post="${p.c}"><b>${esc(p.t)}</b><time>${p.d}</time></button></li>`;
const low=t=>t.toLocaleLowerCase(EN?'en':'az');
const draw=add=>{const q=low($('q').value.trim());hits=POSTS.map((_,i)=>i).filter(i=>{const p=POSTS[i];return(!g||p.g===g)&&(!q||low(p.t+' '+p.b+' '+p.d).includes(q))});
  const el=$('posts'),part=hits.slice(add?shown-page:0,shown).map((i,n)=>card(POSTS[i],n)).join('');add?el.insertAdjacentHTML('beforeend',part):el.innerHTML=part;
  $('none').hidden=!!hits.length;$('none').textContent=hits.length?'':L.none($('q').value.trim());
  $('more').hidden=shown>=hits.length;$('cnt').textContent=hits.length?L.cnt(Math.min(shown,hits.length),hits.length):''};
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g=b.dataset.g;shown=page;$('chips').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
let tq;$('q').addEventListener('input',()=>{clearTimeout(tq);tq=setTimeout(()=>{shown=page;draw()},180)});
$('more').addEventListener('click',()=>{shown+=page;draw(true)});draw();

/* foto lent: özü axır, barmaqla və ya siçanla çəkilir */

const R=[['stage:Df6mip5EQ9N:900:599','DhPZRqJIv9n','merkez:DeHB1HCCAOh:625:415','DbtYGIIgBAf','gamedev:DYwISVYiNHv:628:413','De9UG5CoRJo','DhSrCnHIoXw','DW81iCUiFu7','DUkpcmSCIS_','qrup:DfK1q0ugIqI:628:470','DaXfNeRCNDl','cheque:Df_3mCBob1V:1059:705','workshop-ai:DezevhOCATN:628:485','DXvp1saCOAr','DdEsJI3IU9Y','workshop:DgsFlJECEsy:820:543','DQpi6BBiJ7C','Ddy8Rk8IxpG']];
const reel=$('reel'),rows=[...reel.querySelectorAll('.row')];
const pic=x=>{const [a,c,w,h]=x.split(':');const p=POSTS[by(c||a)];return`<button type="button" data-post="${p.c}" aria-label="${esc(p.t)}"><img src="${c?`/img/${a}.webp`:src(p)}" width="${w||p.w}" height="${h||p.h}" alt="" draggable="false"></button>`};
rows.forEach((r,i)=>{const t=R[i].map(pic).join('');r.innerHTML=t+t+t;[...r.children].slice(R[i].length).forEach(b=>{b.tabIndex=-1;b.setAttribute('aria-hidden','true')})});
var moved=false;let run=!calm,over=false,pos=[0,0],vel=0,last=0,hold=null;const seen={v:true};
const icon=()=>{$('pause').innerHTML=run?'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>':'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2v12l10-6z"/></svg>';$('pause').setAttribute('aria-label',run?L.stop:L.play)};icon();
$('pause').addEventListener('click',e=>{e.stopPropagation();run=!run;icon()});
const tick=t=>{const dt=Math.min(50,t-last);last=t;if(seen.v&&!document.hidden){const auto=run&&!over&&!hold?dt*.032:0;rows.forEach((r,i)=>{const w=r.scrollWidth/3+4;pos[i]+=(i?-1:1)*auto-(hold?0:vel);pos[i]=((pos[i]%w)+w)%w;r.style.transform=`translate3d(${-pos[i]}px,0,0)`});vel*=.94;if(Math.abs(vel)<.05)vel=0}requestAnimationFrame(tick)};requestAnimationFrame(tick);
new IntersectionObserver(([e])=>seen.v=e.isIntersecting).observe(reel);
reel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});reel.addEventListener('pointerleave',()=>over=false);
reel.addEventListener('focusin',()=>over=true);reel.addEventListener('focusout',()=>over=false);
reel.addEventListener('pointerdown',e=>{if(e.target.closest('.pause'))return;hold={x:e.clientX,s:e.clientX};moved=false;vel=0});
addEventListener('pointermove',e=>{if(!hold)return;const d=e.clientX-hold.x;hold.x=e.clientX;if(Math.abs(e.clientX-hold.s)>6){moved=true;reel.classList.add('drag')}vel=d;pos=pos.map(p=>p-d)});
const drop=()=>{if(!hold)return;hold=null;reel.classList.remove('drag');setTimeout(()=>moved=false,0)};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);

/* proqramlar */
const pl=[...$('pr').children],pi=[...$('stage').children];
pl.forEach((l,i)=>l.querySelector('button').addEventListener('click',()=>{const on=l.classList.contains('on');pl.forEach((x,j)=>{const y=j===i&&!on;x.classList.toggle('on',y);x.querySelector('button').setAttribute('aria-expanded',y)});if(on||pi[i].classList.contains('on'))return;pi.forEach(m=>{m.classList.toggle('was',m.classList.contains('on'));m.classList.remove('on')});pi[i].offsetWidth;pi[i].classList.add('on')}));

/* ekranda böyüdücü */
document.querySelectorAll('.shot').forEach(s=>{const l=s.querySelector('.lens'),im=s.querySelector('img');l.style.backgroundImage=`url(${s.dataset.src})`;
  const at=e=>{const r=s.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,k=1.9;if(x<0||y<0||x>r.width||y>r.height){s.classList.remove('z');return}s.classList.add('z');l.style.translate=`${x}px ${y}px`;l.style.backgroundSize=`${im.offsetWidth*k}px auto`;l.style.backgroundPosition=`${91-x*k}px ${91-y*k}px`};
  s.addEventListener('pointermove',at);s.addEventListener('pointerdown',at);['pointerleave','pointercancel'].forEach(n=>s.addEventListener(n,()=>s.classList.remove('z')))});

/* oyun studiyaları: layihə seçiləndə şəkli göstərilir */
document.querySelectorAll('.gs').forEach(s=>{const li=[...s.querySelectorAll('.gl li')],im=[...s.querySelector('.gp').children];
  li.forEach((l,i)=>l.firstChild.addEventListener('click',()=>{li.forEach((x,j)=>{x.classList.toggle('on',i===j);x.firstChild.setAttribute('aria-pressed',i===j)});im.forEach((x,j)=>x.classList.toggle('on',i===j))}))});

/* yol: loqo sürüşdürdükcə yolu gedir */
const way=$('way'),wl=[...way.querySelectorAll('li')],p0=way.querySelector('.p0'),p1=way.querySelector('.p1');let pts=[],len=0,at=0,goal=0,busy=false;
const lay=()=>{const r=way.getBoundingClientRect();pts=wl.map(l=>{const d=l.querySelector('.dot').getBoundingClientRect();return[d.left-r.left+d.width/2,d.top-r.top+d.height/2]});
  let d=`M${pts[0]}`;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,e]=pts[i],m=(b+e)/2;d+=` C${a},${m} ${c},${m} ${c},${e}`}
  p0.setAttribute('d',d);p1.setAttribute('d',d);len=p1.getTotalLength();p1.style.strokeDasharray=len;track(true)};
const lenAt=y=>{let a=0,b=len;for(let i=0;i<16;i++){const m=(a+b)/2;p1.getPointAtLength(m).y<y?a=m:b=m}return a};
const put=()=>{const p=p1.getPointAtLength(at);p1.style.strokeDashoffset=len-at;$('mk').style.transform=`translate(${p.x}px,${p.y}px)`;wl.forEach((l,i)=>l.classList.toggle('in',pts[i][1]<=p.y+30))};
const move=()=>{at+=(goal-at)*.16;if(Math.abs(goal-at)<.5)at=goal;put();if(at!==goal)requestAnimationFrame(move);else busy=false};
const track=now=>{const y=innerHeight*.52-way.getBoundingClientRect().top;goal=y<=pts[0][1]?0:y>=pts.at(-1)[1]?len:lenAt(y);if(now===true||calm){at=goal;put()}else if(!busy&&at!==goal){busy=true;requestAnimationFrame(move)}};
way.classList.add('on');lay();addEventListener('scroll',track,{passive:true});let wT;new ResizeObserver(()=>{clearTimeout(wT);wT=setTimeout(lay,80)}).observe(way);document.fonts?.ready.then(lay);

/* rəqəmlər, menyu işarəsi, geri sayım */
const cnt=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cnt.unobserve(e.target);if(calm)return;const n=+e.target.dataset.n,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100);e.target.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});document.querySelectorAll('[data-n]').forEach(x=>cnt.observe(x));
const nav=[...document.querySelectorAll('#nv a:not(.b)')],spy=new IntersectionObserver(es=>es.forEach(e=>{const a=nav.find(x=>x.hash==='#'+e.target.id);if(a)a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-45% 0px -54% 0px'});nav.forEach(a=>spy.observe(document.querySelector(a.hash)));
/* dil dəyişəndə eyni bölmədə qalır */
const lg=document.querySelector('.lng a');lg.addEventListener('click',()=>{const a=nav.find(x=>x.classList.contains('on'));lg.hash=a?a.hash:''});
/* birbaşa paylaşım linki */
const m0=location.hash.match(/^#p-(.+)$/);if(m0&&by(m0[1])>=0)open(by(m0[1]));

/* kub motivi: loqodakı kub; sütunlar barmağın və ya siçanın altında qalxır */
document.querySelectorAll('.kub').forEach(cv=>{
  const box=cv.parentElement,top=cv.dataset.k==='top',x=cv.getContext('2d');let W,H,S,cubes=[],on=false,raf=0,t0=0,P={x:-1e4,y:-1e4,f:0,go:0};
  const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),css=v=>`rgb(${v.map(Math.round)})`,BG=[11,42,87],LOW=[[17,53,104],[9,37,78],[13,46,94]],HI=[[125,182,232],[27,78,143],[44,124,196]];
  const rnd=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)},sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
  const size=()=>{W=cv.clientWidth;H=cv.clientHeight;const d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);const slim=W<900;S=slim?25:36;
    const w=S*Math.sqrt(3),old=cubes.length;cubes=[];
    for(let j=-1;j*S*1.5<H+S*4;j++)for(let i=-1;i*w<W+w;i++){const cx=i*w+(j&1?w/2:0),cy=j*S*1.5,u=cx/W,v=cy/H;
      const see=top?(slim?sm(.5,.72,v+u*.12):sm(.5,.85,u+v*.1)*sm(-.12,.2,v)):(slim?sm(.75,.95,v+u*.08):sm(.6,.98,v+u*.16));
      if(see<.02)continue;const n=rnd(i,j),g=see*(n>.86?.16:0);cubes.push({cx,cy,see,g,h:old?g:0,d:(u+(1-v)*.5)*700})}
    if(calm)cubes.forEach(q=>q.h=q.g);draw();wake()};
  const poly=(c,...p)=>{x.fillStyle=c;x.strokeStyle=c;x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill();x.stroke()};
  const draw=()=>{x.clearRect(0,0,W,H);x.lineWidth=.6;const w=S*Math.sqrt(3)/2,s=S/2;
    for(const q of cubes){const l=Math.min(1,q.h*1.15),up=q.h*S*1.25,y=q.cy-up,C=LOW.map((c,i)=>css(mix(BG,mix(c,HI[i],l),Math.min(1,q.see+l*.5))));
      poly(C[1],q.cx-w,y-s,q.cx,y,q.cx,q.cy+S,q.cx-w,q.cy+s);poly(C[2],q.cx+w,y-s,q.cx,y,q.cx,q.cy+S,q.cx+w,q.cy+s);poly(C[0],q.cx,y-S,q.cx+w,y-s,q.cx,y,q.cx-w,y-s)}};
  const loop=t=>{raf=0;if(!on)return;t0||=t;P.f+=(P.go-P.f)*.09;let mv=Math.abs(P.go-P.f)>.004;const R=S*4.6;
    for(const q of cubes){const D=Math.hypot(q.cx-P.x,(q.cy-P.y)*1.25),b=D<R?(1-D/R)**1.4*P.f*Math.min(1,q.see*1.6):0,to=t-t0<q.d?0:Math.min(1.15,q.g+b);if(t-t0<q.d)mv=true;const k=to-q.h;if(Math.abs(k)>.002){q.h+=k*(k>0?.13:.055);mv=true}}
    draw();if(mv)raf=requestAnimationFrame(loop)};
  const wake=()=>{if(on&&!raf&&!calm)raf=requestAnimationFrame(loop)};
  const at=e=>{const r=cv.getBoundingClientRect();P.x=e.clientX-r.left;P.y=e.clientY-r.top;P.go=1;wake()},off=()=>{P.go=0;wake()};let tm;
  box.addEventListener('pointermove',at,{passive:true});box.addEventListener('pointerdown',e=>{at(e);clearTimeout(tm);if(e.pointerType!=='mouse')tm=setTimeout(off,1100)},{passive:true});
  box.addEventListener('touchmove',e=>{at(e.touches[0]);clearTimeout(tm);tm=setTimeout(off,900)},{passive:true});box.addEventListener('pointerleave',off);
  new IntersectionObserver(([e])=>{on=e.isIntersecting;wake()}).observe(cv);new ResizeObserver(size).observe(cv)});
/* başlıq zolağı girişin üstündə tünd, sonra ağdır */
{const hd=$('hd'),f=()=>hd.classList.toggle('dk',scrollY<$('hero').offsetHeight-hd.offsetHeight-reel.offsetHeight/2);addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}

/* nailiyyətlər: ilk 5 sətir, qalanı düymə ilə açılır */
{const tr=[...document.querySelectorAll('#nt tbody tr')],bt=$('nm'),N=5,set=on=>{tr.slice(N).forEach((x,i)=>{x.hidden=!on;x.classList.toggle('new',on);x.style.setProperty('--n',i)});bt.setAttribute('aria-expanded',on);bt.textContent=on?L.few:L.allR(tr.length)};
if(tr.length>N){bt.hidden=false;set(false);bt.addEventListener('click',()=>{const on=bt.getAttribute('aria-expanded')!=='true',y=bt.getBoundingClientRect().top;set(on);if(!on)scrollBy({top:bt.getBoundingClientRect().top-y,behavior:'instant'})})}}
}
