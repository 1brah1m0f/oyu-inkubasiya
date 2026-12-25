{
const $=i=>document.getElementById(i);
$('pt').innerHTML=['Holberton School Azerbaijan','Xsolla','Coders Azerbaijan','GDG Baku','Binance Academy','IGDA Azerbaijan','İRİA','Digital Azerbaijan','NAIC','AKTA','Azerbaijan Startup Community','MegaSec','RCT','BakuSec','OYU IT Klubu','Luhive'].map(x=>`<li>${x}</li>`).join('');
const P=[['İnkubasiya','İdeyanı qısaca yaz'],['Bootcamp','Bootcampda nə üzərində işləmək istəyirsən?'],['Hakaton komandası','Nə bacarırsan və hansı hakatona baxırsan?'],['Təlim və workshop','Hansı mövzunu öyrənmək istəyirsən?'],['AWS Student Builder Group','Niyə qoşulmaq istəyirsən?'],['Yeni icma','Hansı icmanı qurmaq istəyirsən?'],['Mentor olmaq','Hansı sahədə kömək edə bilərsən?'],['Tərəfdaşlıq','Necə əməkdaşlıq təklif edirsən?']];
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

/* yol xətti */
const Y=[['DPWBw45iCgq','oktyabr 2025','Yeni komanda','Mərkəzin komandası yığıldı və ilk dəfə görüşdü.'],['DQpgH4viJlK','noyabr 2025','GDG Baku ilə memorandum','Birgə təlim və hakatonlar üçün razılaşma.'],['DRp094Xl8rW','21–22 noyabr 2025','FireLand Hackathon','20 komanda, 80-dən çox tələbə.'],['DVIzA8kCDcd','fevral–mart 2026','Fireland Startup Bootcamp','6 təlim sessiyası, mentorluq və Demo Day.'],['DVdwR8nCGn7','mart 2026','Xsolla Baku ilə memorandum','Tələbələrin oyun layihələrinə dəstək.'],['DYwISVYiNHv','aprel–may 2026','OYU GameDev Bootcamp','6 həftə, 18 təlim, 16 000 dollar mükafat fondu.'],['DaNb0l9CIoO','iyun 2026','AWS Student Builder Group','Universitetin AWS icması fəaliyyətə başladı.'],['DaXfNeRCNDl','iyul 2026','Mərkəzin açılışı','Universitet rəhbərliyi, müəllimlər və tələbələrlə rəsmi açılış.'],['DehBIw0I7-z','oktyabr 2026','Mini Hackathon','AWS icması ilə birgə.'],['Df6mip5EQ9N','17–18 noyabr 2026','OYU CyberAI Hackathon','Finalda 10 komanda, 6000 AZN mükafat.'],['DgsFlJECEsy','8 dekabr 2026','Binance Academy workshopu','Blokçeyn, demo treydinq və Kahoot yarışı.'],['DhOGa11gKLN','17 dekabr 2026','CyberStart','Red Team və Blue Team. OYU IT Klubu və BakuSec keçirdi.']];
$('road').innerHTML=Y.map(([c,d,t,x])=>`<li><button type="button" data-post="${c}"><span class="pic"><img src="img/p/${c}.webp" alt="" loading="lazy"></span><time>${d}</time><b>${t}</b>${x}</button></li>`).join('');
const road=$('road'),rl=[...road.children];
const prog=()=>{const m=road.scrollWidth-road.clientWidth,end=road.scrollLeft+road.clientWidth*(.35+.65*(m?road.scrollLeft/m:1));rl.forEach(l=>{const a=l.offsetLeft,f=(end-a)/(l.offsetWidth+20);l.style.setProperty('--f',Math.max(0,Math.min(1,f)));l.classList.toggle('in',f>0)});$('rl').disabled=road.scrollLeft<4;$('rr').disabled=road.scrollLeft>m-4};
road.addEventListener('scroll',()=>requestAnimationFrame(prog),{passive:true});addEventListener('resize',prog);prog();
const go=n=>road.scrollBy({left:n*(rl[0].offsetWidth+20)*2,behavior:calm?'auto':'smooth'});$('rl').addEventListener('click',()=>go(-1));$('rr').addEventListener('click',()=>go(1));

/* foto lent: özü axır, barmaqla və ya siçanla çəkilir */
var moved=false;
const R=[['stage:Df6mip5EQ9N:900:599','DhPZRqJIv9n','merkez:DeHB1HCCAOh:625:415','DbtYGIIgBAf','gamedev:DYwISVYiNHv:628:413','De9UG5CoRJo','DhSrCnHIoXw','DW81iCUiFu7','DUkpcmSCIS_'],['qrup:DfK1q0ugIqI:628:470','DaXfNeRCNDl','cheque:Df_3mCBob1V:1059:705','workshop-ai:DezevhOCATN:628:485','DXvp1saCOAr','DdEsJI3IU9Y','workshop:DgsFlJECEsy:820:543','DQpi6BBiJ7C','Ddy8Rk8IxpG']];
const reel=$('reel'),rows=[...reel.querySelectorAll('.row')];
const pic=x=>{const [a,c,w,h]=x.split(':');const p=POSTS[by(c||a)];return`<button type="button" data-post="${p.c}" aria-label="${esc(p.t)}"><img src="${c?`img/${a}.webp`:src(p)}" width="${w||p.w}" height="${h||p.h}" alt="" draggable="false"></button>`};
rows.forEach((r,i)=>{const t=R[i].map(pic).join('');r.innerHTML=t+t+t;[...r.children].slice(R[i].length).forEach(b=>{b.tabIndex=-1;b.setAttribute('aria-hidden','true')})});
let run=!calm,over=false,pos=[0,0],vel=0,last=0,hold=null;const seen={v:true};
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

/* startap kartları siçana baxır */
if(!calm&&matchMedia('(hover:hover)').matches)[...$('sg').children].forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*4+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*4+'deg')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});

/* rəqəmlər, menyu işarəsi, geri sayım */
const cnt=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cnt.unobserve(e.target);if(calm)return;const n=+e.target.dataset.n,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100);e.target.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});document.querySelectorAll('[data-n]').forEach(x=>cnt.observe(x));
const nav=[...document.querySelectorAll('#nv a:not(.b)')],spy=new IntersectionObserver(es=>es.forEach(e=>{const a=nav.find(x=>x.hash==='#'+e.target.id);if(a)a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-45% 0px -54% 0px'});nav.forEach(a=>spy.observe(document.querySelector(a.hash)));
const now=new Date(),d0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),left=Math.round((new Date(2027,0,30)-d0)/864e5);
if(left<-1)$('nx').hidden=true;else $('left').textContent=left>0?`${left} gün qalıb`:'Bu gün';

/* birbaşa paylaşım linki */
const m0=location.hash.match(/^#p-(.+)$/);if(m0&&by(m0[1])>=0)open(by(m0[1]));
}
