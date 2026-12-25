{
const $=i=>document.getElementById(i);
$('pt').innerHTML=['Holberton School Azerbaijan','Xsolla','Coders Azerbaijan','GDG Baku','Binance Academy','IGDA Azerbaijan','İRİA','Digital Azerbaijan','NAIC','AKTA','Azerbaijan Startup Community','MegaSec','RCT','BakuSec','OYU IT Klubu','Luhive'].map(x=>`<li>${x}</li>`).join('');
const P=[['İnkubasiya','İdeyanı qısaca yaz'],['Bootcamp','Bootcampda nə üzərində işləmək istəyirsən?'],['Hakaton komandası','Nə bacarırsan və hansı hakatona baxırsan?'],['Təlim və workshop','Hansı mövzunu öyrənmək istəyirsən?'],['AWS Student Builder Group','Niyə qoşulmaq istəyirsən?'],['Yeni icma','Hansı icmanı qurmaq istəyirsən?'],['Mentor olmaq','Hansı sahədə kömək edə bilərsən?'],['Tərəfdaşlıq','Necə əməkdaşlıq təklif edirsən?'],['Oyun studiyası','Oyunun haqqında qısaca yaz']];
$('ne').innerHTML=P.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('');
const sync=()=>{$('ml').textContent=P[$('ne').value][1]},form=on=>{$('f').hidden=!on;$('done').hidden=on},v=i=>$(i).value.trim();
$('ne').addEventListener('change',sync);sync();
document.querySelectorAll('[data-p]').forEach(a=>a.addEventListener('click',()=>{form(true);$('ne').value=a.dataset.p;sync()}));
const menu=on=>{$('hd').classList.toggle('on',on);$('mb').setAttribute('aria-expanded',on);$('mb').textContent=on?'Bağla':'Menyu'};
$('mb').addEventListener('click',()=>menu(!$('hd').classList.contains('on')));$('nv').addEventListener('click',e=>e.target.closest('a')&&menu(false));
$('f').addEventListener('submit',e=>{e.preventDefault();
  const m=[['ad','ad və soyad'],['elaqe','telefon və ya email'],['metn','son sualın cavabı']].filter(([i])=>!v(i));
  if(m.length){$('err').textContent='Bunlar boş qalıb: '+m.map(x=>x[1]).join(', ')+'.';$(m[0][0]).focus();return}
  $('err').textContent='';const p=P[$('ne').value];
  $('out').value=[`Müraciət: ${p[0]}`,`Ad, soyad: ${v('ad')}`,`Əlaqə: ${v('elaqe')}`,...(v('oxu')?[`Fakültə / iş yeri: ${v('oxu')}`]:[]),'',p[1],v('metn')].join('\n');form(false);$('dh').focus()});
$('back').addEventListener('click',()=>form(true));
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('out').value);$('cs').textContent='Kopyalandı. İndi Instagram-da yapışdırıb göndər.'}catch{$('out').focus();$('out').select();$('cs').textContent='Mətn seçildi, əl ilə kopyala.'}});

/* ---------- bloq, foto lent, yol xətti ---------- */
const POSTS=window.POSTS,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const by=c=>POSTS.findIndex(p=>p.c===c),src=p=>p.w?`img/p/${p.c}.webp`:'img/logo.webp';

/* post pəncərəsi */
const dlg=$('dlg');let cur=-1,list=POSTS.map((_,i)=>i),from=null;
const fill=i=>{cur=i;const p=POSTS[i];
  $('dm').innerHTML=`<img src="${src(p)}" alt="${esc(p.t)}">`;
  $('dt').textContent=p.t;$('di').textContent=`${p.d}, ${p.by}`;
  $('da').innerHTML=(p.w&&(p.v||p.m)?`<button class="b" type="button" id="em">${p.v?'Videoya bax':'Bütün şəkillərə bax'}</button>`:'')+`<a class="b o" href="https://www.instagram.com/${p.v?'reel':'p'}/${p.c}/" target="_blank" rel="noopener">Instagram-da aç</a>`;
  $('db').innerHTML=p.b?esc(p.b).replace(/(^|\s)(#[^\s#]+)/g,'$1<em>$2</em>'):'Bu paylaşımın mətni yoxdur.';
  $('em')?.addEventListener('click',e=>{e.target.remove();$('dm').innerHTML=`<iframe src="https://www.instagram.com/${p.v?'reel':'p'}/${p.c}/embed/" title="Instagram paylaşımı" allow="autoplay;encrypted-media;fullscreen" loading="eager"></iframe>`});
  dlg.querySelector('.tx').scrollTop=0;dlg.scrollTop=0;
  const k=list.indexOf(i);$('dp').disabled=k<=0;$('dn').disabled=k<0||k>=list.length-1;$('dp').style.opacity=$('dp').disabled?.35:1;$('dn').style.opacity=$('dn').disabled?.35:1};
const vt=(f,done)=>{if(!document.startViewTransition||calm){f();done?.();return}const t=document.startViewTransition(f);t.finished.finally(()=>done?.())};
const open=(i,el)=>{const im=el?.querySelector('img');from=el||null;if(im)im.style.viewTransitionName='post';
  vt(()=>{if(im)im.style.viewTransitionName='';fill(i);dlg.showModal();document.documentElement.style.overflow='hidden';const d=$('dm').firstChild;if(im)d.style.viewTransitionName='post'},()=>{const d=$('dm').firstChild;if(d)d.style.viewTransitionName=''});
  history.replaceState(null,'','#p-'+POSTS[i].c)};
const shut=()=>{if(!dlg.open)return;const im=from?.isConnected&&from.querySelector('img'),d=$('dm').querySelector('img');const ok=im&&d&&im.src===d.src;if(ok)d.style.viewTransitionName='post';
  vt(()=>{dlg.close();$('dm').innerHTML='';document.documentElement.style.overflow='';if(ok)im.style.viewTransitionName='post'},()=>{if(im)im.style.viewTransitionName=''});
  history.replaceState(null,'',location.pathname)};
const step=n=>{const k=list.indexOf(cur)+n;if(k>=0&&k<list.length){fill(list[k]);history.replaceState(null,'','#p-'+POSTS[list[k]].c)}};
$('dx').addEventListener('click',shut);$('dp').addEventListener('click',()=>step(-1));$('dn').addEventListener('click',()=>step(1));
dlg.addEventListener('cancel',e=>{e.preventDefault();shut()});dlg.addEventListener('click',e=>e.target===dlg&&shut());
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-post]');if(b&&!moved){list=POSTS.map((_,i)=>i);if(b.closest('#posts'))list=hits;open(by(b.dataset.post),b)}});

/* bloq siyahısı */
const G=[['','Hamısı'],['h','Hakatonlar'],['t','Təlimlər'],['u','Tələbə uğurları'],['x','Xəbərlər']];let g='',shown=12,hits=[];const page=12;
$('chips').innerHTML=G.map(([k,n])=>`<button type="button" data-g="${k}" aria-pressed="${k===''}">${n} <span>${k?POSTS.filter(p=>p.g===k).length:POSTS.length}</span></button>`).join('');
const card=(p,n)=>`<li class="new" style="--n:${n}"><button type="button" data-post="${p.c}"><span class="pic${p.w?'':' no'}"><img src="${src(p)}" alt="" loading="lazy"${p.w?` width="${p.w}" height="${p.h}"`:''}></span><b>${esc(p.t)}</b><time>${p.d}</time></button></li>`;
const low=t=>t.toLocaleLowerCase('az');
const draw=add=>{const q=low($('q').value.trim());hits=POSTS.map((_,i)=>i).filter(i=>{const p=POSTS[i];return(!g||p.g===g)&&(!q||low(p.t+' '+p.b+' '+p.d).includes(q))});
  const el=$('posts'),part=hits.slice(add?shown-page:0,shown).map((i,n)=>card(POSTS[i],n)).join('');add?el.insertAdjacentHTML('beforeend',part):el.innerHTML=part;
  $('none').hidden=!!hits.length;$('none').textContent=hits.length?'':`“${$('q').value.trim()}” üzrə paylaşım tapılmadı. Başqa söz yaz, ya da bölməni dəyiş.`;
  $('more').hidden=shown>=hits.length;$('cnt').textContent=hits.length?`${Math.min(shown,hits.length)} / ${hits.length} paylaşım`:''};
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g=b.dataset.g;shown=page;$('chips').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
let tq;$('q').addEventListener('input',()=>{clearTimeout(tq);tq=setTimeout(()=>{shown=page;draw()},180)});
$('more').addEventListener('click',()=>{shown+=page;draw(true)});draw();

/* foto lent: özü axır, barmaqla və ya siçanla çəkilir */

const R=[['stage:Df6mip5EQ9N:900:599','DhPZRqJIv9n','merkez:DeHB1HCCAOh:625:415','DbtYGIIgBAf','gamedev:DYwISVYiNHv:628:413','De9UG5CoRJo','DhSrCnHIoXw','DW81iCUiFu7','DUkpcmSCIS_','qrup:DfK1q0ugIqI:628:470','DaXfNeRCNDl','cheque:Df_3mCBob1V:1059:705','workshop-ai:DezevhOCATN:628:485','DXvp1saCOAr','DdEsJI3IU9Y','workshop:DgsFlJECEsy:820:543','DQpi6BBiJ7C','Ddy8Rk8IxpG']];
const reel=$('reel'),rows=[...reel.querySelectorAll('.row')];
const pic=x=>{const [a,c,w,h]=x.split(':');const p=POSTS[by(c||a)];return`<button type="button" data-post="${p.c}" aria-label="${esc(p.t)}"><img src="${c?`img/${a}.webp`:src(p)}" width="${w||p.w}" height="${h||p.h}" alt="" draggable="false"></button>`};
rows.forEach((r,i)=>{const t=R[i].map(pic).join('');r.innerHTML=t+t+t;[...r.children].slice(R[i].length).forEach(b=>{b.tabIndex=-1;b.setAttribute('aria-hidden','true')})});
var moved=false;let run=!calm,over=false,pos=[0,0],vel=0,last=0,hold=null;const seen={v:true};
const icon=()=>{$('pause').innerHTML=run?'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>':'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2v12l10-6z"/></svg>';$('pause').setAttribute('aria-label',run?'Fotoların hərəkətini dayandır':'Fotoları hərəkət etdir')};icon();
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

/* oyun konsolu */
const itch='https://okaniyev.itch.io/',mi='https://mahammad-maharramli.itch.io/';
const ST=[{n:'DevOra',d:'Azərbaycandan üç nəfərlik oyun studiyası. Dörd oyunu var, üçü game jam-lərdə yaranıb.',w:'Mərkəzin game jam-ində 5-ci yer',l:[['Studiyanın saytı','https://devora-games.github.io/']],g:[['g-soccer','Soccer Packs','Futbol paketlərini açırsan, albomu doldurursan və dağınıq masanı əsl kluba çevirirsən.','Hazırlanır',itch],['g-pm','pm','Yağışlı gecədə bir evin içində keçən macəra oyunu.','GamePons Jam-də 10-cu yer',itch+'pm'],['g-gamble','GambleOrDie','İki nəfərlik strateji kart oyunu: nə vaxt hücum, nə vaxt müdafiə edəcəyini seçirsən.','GameJam+ 2026-da 19 komanda arasında 6-cı yer',itch+'gambleordie'],['g-ghost','Ghost Mirror','Tələlərlə dolu qaladasan. Ruha çevrilib divardan keçirsən, amma cəmi bir anlığa.','OU Game Jam 2026-da 5-ci yer',itch+'ghost-mirror']]},
{n:'MegaMorph',d:'Bakıda 2025-ci ildə qurulan müstəqil studiya. Qurucusu tələbəmiz Məhəmməd Məhərrəmlidir.',w:'Mərkəzin game jam-ində 4-cü yer',l:[['Studiyanın saytı','https://megamorph.games'],['E-poçt','mailto:contact@megamorph.games']],g:[['g-echo','Echo Frame','Heç nə görmürsən, yalnız səsə qulaq asırsan. O da səni eşidir.','NeecroLearn Demo Day-də birinci yer',mi+'echo-frame'],['g-wilt','Wilt','Dağılan dünyada parkur. Nə qədər sürətli qaçsan, dünya o qədər tez dağılır.','GameJam+ 2026 üçün hazırlanıb',mi+'wilt'],['g-tether','Tetherival','Qaranlıq fantaziya dünyasında döyüş oyunu: düşmən dalğalarına tab gətir, dövranı qır.','GameSummit 2026-da nümayiş olunub',mi+'tetherival'],['g-bazar','Midnight Bazar','Lənətlənmiş gecə bazarından qaçmağa çalışırsan. Oyunun 18 fərqli sonu var.','Hazırlanır',mi+'midnight-bazar']]}];
const con=$('con'),cv=$('scr'),cx=cv.getContext('2d'),pics={};let si=0,gi=0,pt=0;const tiny=document.createElement('canvas'),tc=tiny.getContext('2d');
const pict=k=>pics[k]??=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=`img/${k}.webp`});
const paint=(i,n)=>{const W=cv.width,H=cv.height,s=Math.max(W/i.width,H/i.height),w=i.width*s,h=i.height*s;if(n>=W){cx.imageSmoothingEnabled=true;cx.drawImage(i,(W-w)/2,(H-h)/2,w,h);return}tiny.width=n;tiny.height=Math.round(n*.75);const k=n/W;tc.drawImage(i,(W-w)/2*k,(H-h)/2*k,w*k,h*k);cx.imageSmoothingEnabled=false;cx.drawImage(tiny,0,0,W,H)};
const show=async()=>{const s=ST[si],g=s.g[gi],my=++pt;con.classList.toggle('s1',si===1);[...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===si));
  $('sd').textContent=s.d;$('sw').textContent=s.w;$('gl').innerHTML=s.g.map((x,i)=>`<li><button type="button" data-i="${i}" aria-pressed="${i===gi}">${x[1]}</button></li>`).join('');
  $('gn').textContent=g[1];$('gt').textContent=g[2];$('gw').textContent=g[3];cv.setAttribute('aria-label',`${g[1]} oyunundan görüntü`);
  $('ga').innerHTML=`<a class="b" href="${g[4]}" target="_blank" rel="noopener">itch.io-da aç</a>`+s.l.map(([t,u])=>`<a class="b o" href="${u}"${u.startsWith('mailto')?'':' target="_blank" rel="noopener"'}>${t}</a>`).join('');
  const im=await pict(g[0]);if(my!==pt)return;if(calm){paint(im,cv.width);return}
  const st=[10,16,24,40,64,110,cv.width];let k=0;const f=()=>{if(my!==pt)return;paint(im,st[k++]);if(k<st.length)setTimeout(f,55)};f()};
const key=k=>{const n=ST[si].g.length;if(k==='l')gi=(gi+n-1)%n;else if(k==='r')gi=(gi+1)%n;else if(k==='u'||k==='d'){si=1-si;gi=0}else if(k==='b'){const o=si*4+gi;let r;do r=Math.floor(Math.random()*8);while(r===o);si=r>>2;gi=r%4}else if(k==='a'){window.open(ST[si].g[gi][4],'_blank','noopener');return}show()};
con.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)key(b.dataset.k);else if(b.dataset.i){gi=+b.dataset.i;show();$('gl').children[gi].firstChild.focus({preventScroll:true})}else{si=[...$('tabs').children].indexOf(b);gi=0;show()}});
con.addEventListener('keydown',e=>{const k={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'}[e.key];if(k){e.preventDefault();key(k)}});
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();show();ST.forEach(s=>s.g.forEach(g=>pict(g[0])))}},{rootMargin:'600px'}).observe(con);
document.querySelectorAll('[data-st]').forEach(a=>a.addEventListener('click',()=>{si=+a.dataset.st;gi=0;show()}));
document.querySelectorAll('a[data-g]').forEach(a=>a.addEventListener('click',()=>$('chips').querySelector(`[data-g=${a.dataset.g}]`).click()));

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

/* giriş: loqolar düşür, tutub atmaq olur */
const play=$('play');play.addEventListener('dragstart',e=>e.preventDefault());
if(!calm&&window.Matter){const{Engine,Bodies,Body,Composite,Sleeping}=Matter,ts=[...play.children];let E,W,H,B=[],grab=null,vis=true,prev=0,acc=0,far=false;
  const make=()=>{play.classList.remove('on');const sz=ts.map(t=>(t.style.transform='',[t.offsetWidth,t.offsetHeight]));play.classList.add('on');W=play.clientWidth;H=play.clientHeight;
    E=Engine.create({gravity:{y:1.15},enableSleeping:true});const o={isStatic:true,friction:.2};Composite.add(E.world,[Bodies.rectangle(W/2,H+40,W+400,100,o),Bodies.rectangle(-38,H/2-1500,100,H+4000,o),Bodies.rectangle(W+38,H/2-1500,100,H+4000,o)]);
    const ord=[3,1,7,2,0,8,5,4,6,10,9,11];B=ts.map((t,i)=>{const[w,h]=sz[i],k=ord.indexOf(i),x=Math.max(w/2+4,Math.min(W-w/2-4,W*(((k*.381966)+.16)%1))),p={inertia:Infinity,friction:.04,frictionAir:.012,restitution:.28,density:.001,sleepThreshold:25},y=-90-k*95;const b=i===0?Bodies.circle(x,y,w/2,p):Bodies.rectangle(x,y,w,h,{...p,chamfer:{radius:Math.min(20,h/4)}});b.w=w;b.h=h;Composite.add(E.world,b);return b})};
  const draw=()=>B.forEach((b,i)=>{const v=`translate(${(b.position.x-b.w/2).toFixed(1)}px,${(b.position.y-b.h/2).toFixed(1)}px)`;if(b.v!==v)ts[i].style.transform=b.v=v});
  const loop=t=>{if(!vis){prev=0;return}acc=Math.min(60,acc+(prev?t-prev:16));prev=t;while(acc>=16.6){if(grab){wake();const b=grab.b,c=v=>Math.max(-38,Math.min(38,v));Body.setVelocity(b,{x:c((grab.x-b.position.x)*.3),y:c((grab.y-b.position.y)*.3)})}Engine.update(E,16.6);acc-=16.6}draw();requestAnimationFrame(loop)};
  const wake=()=>B.forEach(b=>Sleeping.set(b,false));
  const loc=e=>{const r=play.getBoundingClientRect();return[e.clientX-r.left,Math.min(H-10,e.clientY-r.top)]};
  play.addEventListener('pointerdown',e=>{far=false;const i=ts.indexOf(e.target.closest('.t'));if(i<0)return;const[x,y]=loc(e);grab={b:B[i],x,y,sx:e.clientX,sy:e.clientY,id:e.pointerId,t:ts[i]};ts[i].classList.add('hold')});
  addEventListener('pointermove',e=>{if(!grab||e.pointerId!==grab.id)return;[grab.x,grab.y]=loc(e);if(Math.hypot(e.clientX-grab.sx,e.clientY-grab.sy)>7)far=true});
  const off=()=>{if(grab){grab.t.classList.remove('hold');grab=null}};addEventListener('pointerup',off);addEventListener('pointercancel',off);
  play.addEventListener('click',e=>{const t=e.target.closest('.t');if(t){if(far){e.preventDefault();e.stopPropagation()}return}const[x]=loc(e);wake();B.forEach(b=>Body.setVelocity(b,{x:(b.position.x-x)/W*10+(Math.random()-.5)*8,y:-9-Math.random()*9}))},true);
  make();draw();requestAnimationFrame(loop);
  new IntersectionObserver(([e])=>{const w=vis;vis=e.isIntersecting;if(vis&&!w)requestAnimationFrame(loop)}).observe(play);
  let ow=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ow){ow=innerWidth;make()}});
  document.fonts?.ready.then(()=>{if(performance.now()<3500)make()})}

/* rəqəmlər, menyu işarəsi, geri sayım */
const cnt=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cnt.unobserve(e.target);if(calm)return;const n=+e.target.dataset.n,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100);e.target.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});document.querySelectorAll('[data-n]').forEach(x=>cnt.observe(x));
const nav=[...document.querySelectorAll('#nv a:not(.b)')],spy=new IntersectionObserver(es=>es.forEach(e=>{const a=nav.find(x=>x.hash==='#'+e.target.id);if(a)a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-45% 0px -54% 0px'});nav.forEach(a=>spy.observe(document.querySelector(a.hash)));
const now=new Date(),d0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),left=Math.round((new Date(2027,0,30)-d0)/864e5);
if(left<-1)$('nx').hidden=true;else $('left').textContent=left>0?`${left} gün qalıb`:'Bu gün';

/* birbaşa paylaşım linki */
const m0=location.hash.match(/^#p-(.+)$/);if(m0&&by(m0[1])>=0)open(by(m0[1]));
}
