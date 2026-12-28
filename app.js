(()=>{
const $=i=>document.getElementById(i);
/* dil: /en səhifəsində mətnlər ingiliscədir */
const EN=document.documentElement.lang==='en';
const L=EN?{menu:'Menu',close:'Close',vid:'Watch the video',pics:'See all photos',open:'Open on Instagram',openT:'Open on Instagram: ',openP:'Open the post on Instagram',nobody:'This post has no text.',orig:'The original text is in Azerbaijani.',all:'All',h:'Hackathons',t:'Training',u:'Student success',x:'News',none:q=>`No posts found for “${q}”. Try another word or section.`,cnt:(a,b)=>`${a} of ${b} posts`,frame:'Instagram post',stop:'Pause the cards',play:'Move the cards'}
:{menu:'Menyu',close:'Bağlayın',vid:'Videoya baxın',pics:'Bütün şəkillərə baxın',open:'Instagram-da açın',openT:'Instagram-da açın: ',openP:'Paylaşımı Instagram-da açın',nobody:'Bu paylaşımın mətni yoxdur.',all:'Hamısı',h:'Hakatonlar',t:'Təlimlər',u:'Tələbə uğurları',x:'Xəbərlər',none:q=>`“${q}” üzrə paylaşım tapılmadı. Başqa söz yazın və ya bölməni dəyişin.`,cnt:(a,b)=>`${a} / ${b} paylaşım`,frame:'Instagram paylaşımı',stop:'Kartların hərəkətini dayandırın',play:'Kartları hərəkətə gətirin'};
if(EN){const M={yanvar:'January',fevral:'February',mart:'March',aprel:'April',may:'May',iyun:'June',iyul:'July',avqust:'August',sentyabr:'September',oktyabr:'October',noyabr:'November',dekabr:'December'},BY={'Odlar Yurdu Universiteti (Tələbə Elmi Cəmiyyəti)':'Odlar Yurdu University (Student Scientific Society)','Odlar Yurdu Universiteti':'Odlar Yurdu University','İnnovasiyalar Mərkəzi':'Innovation Center','OYU Tələbə Həmkarlar İttifaqı Komitəsi':'OYU Student Trade Union Committee','OYU İnkubasiya Mərkəzi':'OYU Incubation Center','OYU THİK İT Klubu':'OYU THİK IT Club','Odlar Yurdu Universiteti (Magistratura)':'Odlar Yurdu University (Master’s)'};
  window.POSTS.forEach(p=>{const e=window.POSTS_EN[p.c];p.t=e.t;p.d=p.d.replace(/[a-z]+/,m=>M[m]||m);p.by=BY[p.by]||p.by;if(e.b)p.b=e.b;else p.o=p.b?1:0})}
const menu=on=>{$('hd').classList.toggle('on',on);$('mb').setAttribute('aria-expanded',on);$('mb').textContent=on?L.close:L.menu};
$('mb').addEventListener('click',()=>menu(!$('hd').classList.contains('on')));$('nv').addEventListener('click',e=>e.target.closest('a')&&menu(false));

/* ---------- bloq, foto lent, yol xətti ---------- */
const POSTS=window.POSTS,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const by=c=>POSTS.findIndex(p=>p.c===c),src=p=>p.w?`/img/p/${p.c}.webp${p.v?"?v=2":""}`:'/img/logo.webp',ig=p=>`https://www.instagram.com/${p.v?'reel':'p'}/${p.c}/`;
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
• OYU GameDev Bootcamp: 8th place`},
abdulla:{t:'Abdulla Abdullazadə',s:'Cybersecurity and software engineering',u:'https://www.linkedin.com/in/abdullaxows/',l:'LinkedIn profile',b:`Abdulla is the founder of CanYouHack, a CTF platform where people learn cybersecurity by solving practical challenges. The international NovruzCTF 2026 competition was held on it.

He has been a DevSecOps intern at Expressbank since October 2026. Before that he worked as a software engineer at Neurotime.

Results:
• JOSEPHCUP 2025, Azerbaijan VEX V5 robotics championship: 3rd place in robot skills
• SAF 2024, CubeSAT: 2nd place, as a team mentor
• SAF 2024, VEX V5: Amaze Award
• SAF 2023: Attractive Team award
• National Subject Olympiad, informatics: finalist
• İDDA CUP: finalist
• International Cyber Security Olympiad (NUS, Singapore): participant`},
okan:{t:'Okan Əliyev',s:'Game developer, 2nd-year student',p:'DfVBg1xiCjc',l:'DevOra at GameJam+',b:`Okan develops games. He is one of the founders of the game studio DevOra.

He is working on four game projects. One is being prepared for release, and the other three are at the demo stage.

He is taking part in a game incubation program organized by the Ministry of Culture with the support of the Creative Center.

Results:
• OYU Game Jam: 5th place out of 13 teams, 2,200 AZN prize
• GameJam+ 2026: 6th place out of 19 teams
• Global Game Jam: participant
• Sumqayıt Cup 2026: represented the university in the programming contest`},
leyla:{t:'Leyla Qurbanova',s:'Game designer, 2nd-year student',p:'DbtYGIIgBAf',l:'Pocket Gamer Connects post',b:`Leyla designs games and studies data science. She led the DevOra team at GameJam+ 2026.

In July 2026 she represented the university at Pocket Gamer Connects, an international summit in Shanghai, with the support of Xsolla and the Innovation and Digital Development Agency.

She is studying data science at Div Academy on a 60% scholarship under the “Gələcəyi Yazanlar” program. She has also volunteered at the DOST Agency, helping citizens with social services.

Results:
• OYU GameDev Bootcamp: completed the program
• OYU Game Jam: 5th place out of 13 teams, 2,200 AZN prize
• GameJam+ 2026: 6th place out of 19 teams
• FireLand Hackathon: 4th place, training voucher worth 500 AZN
• Industry 4.0: Hackathon 2025: certificate
• ICPC Azerbaijan 2025, qualification round: 94th place out of 173 teams`},
tahir:{t:'Tahir Qubadov',s:'Game designer, DevOra',p:'DfVBg1xiCjc',l:'DevOra at GameJam+',b:`Tahir is a game designer at the game studio DevOra.

Results:
• GameJam+ 2026: 6th place out of 19 teams
• Gameponsjam Vol. 5: 10th place`}}:{amin:{t:'Amin Rəhimov',s:'Kompüter mühəndisliyi, ingilis bölməsi, 2-ci kurs',p:'DfVBg1xiCjc',l:'DevOra-nın GameJam+ nəticəsi',b:`Oyunlar üçün 2D qrafika çəkir, 3D modelləşdirmə öyrənir. Python və veb proqramlaşdırma ilə də məşğul olur.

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
• OYU GameDev Bootcamp: 8-ci yer`},
abdulla:{t:'Abdulla Abdullazadə',s:'Kibertəhlükəsizlik və proqram mühəndisliyi',u:'https://www.linkedin.com/in/abdullaxows/',l:'LinkedIn profili',b:`CanYouHack platformasının qurucusudur. Bu CTF platformasında kibertəhlükəsizlik praktiki tapşırıqlarla öyrənilir, beynəlxalq NovruzCTF 2026 yarışı da burada keçirilib.

2026-cı ilin oktyabrından Expressbank-da DevSecOps təcrübəçisidir. Əvvəl Neurotime-da proqram mühəndisi işləyib.

Nəticələri:
• JOSEPHCUP 2025, VEX V5 robototexnika üzrə Azərbaycan çempionatı: robot bacarıqları üzrə 3-cü yer
• SAF 2024, CubeSAT: komandanın mentoru kimi 2-ci yer
• SAF 2024, VEX V5: “Amaze Award” mükafatı
• SAF 2023: “Attractive Team” mükafatı
• Respublika Fənn Olimpiadası, informatika: finalist
• İDDA CUP: finalist
• Beynəlxalq Kibertəhlükəsizlik Olimpiadası (NUS, Sinqapur): iştirakçı`},
okan:{t:'Okan Əliyev',s:'Game developer, 2-ci kurs tələbəsi',p:'DfVBg1xiCjc',l:'DevOra-nın GameJam+ nəticəsi',b:`Oyun hazırlayır. DevOra oyun studiyasının qurucularındandır.

Dörd oyun layihəsi üzərində işləyir. Biri satışa hazırlanır, qalan üçü demo mərhələsindədir.

Mədəniyyət Nazirliyinin təşkilatçılığı və Yaradıcı Mərkəzin dəstəyi ilə keçirilən oyun inkubasiya proqramının iştirakçısıdır.

Nəticələri:
• OYU Game Jam: 13 komanda arasında 5-ci yer, 2200 AZN mükafat
• GameJam+ 2026: 19 komanda arasında 6-cı yer
• Global Game Jam: iştirakçı
• Sumqayıt Cup 2026: proqramlaşdırma müsabiqəsində universiteti təmsil edib`},
leyla:{t:'Leyla Qurbanova',s:'Game dizayner, 2-ci kurs tələbəsi',p:'DbtYGIIgBAf',l:'Pocket Gamer Connects paylaşımı',b:`Oyun dizaynı ilə məşğul olur, Data Science öyrənir. GameJam+ 2026-da DevOra komandasına rəhbərlik edib.

2026-cı ilin iyulunda Xsolla və İRİA-nın dəstəyi ilə Şanxayda keçirilən beynəlxalq Pocket Gamer Connects sammitində universiteti təmsil edib.

Div Academy-nin “Gələcəyi Yazanlar” proqramında 60% təqaüdlə Data Science üzrə təhsil alır. DOST Agentliyində könüllü kimi vətəndaşlara sosial xidmətlərdə dəstək olub.

Nəticələri:
• OYU GameDev Bootcamp: proqramı bitirib
• OYU Game Jam: 13 komanda arasında 5-ci yer, 2200 AZN mükafat
• GameJam+ 2026: 19 komanda arasında 6-cı yer
• FireLand Hackathon: 4-cü yer, 500 AZN dəyərində təlim kuponu
• “Sənaye 4.0: Hakaton 2025”: sertifikat
• ICPC Azerbaijan 2025, seçim mərhələsi: 173 komanda arasında 94-cü yer`},
tahir:{t:'Tahir Qubadov',s:'Game dizayner, DevOra',p:'DfVBg1xiCjc',l:'DevOra-nın GameJam+ nəticəsi',b:`DevOra oyun studiyasında game dizaynerdir.

Nəticələri:
• GameJam+ 2026: 19 komanda arasında 6-cı yer
• Gameponsjam Vol. 5: 10-cu yer`}};
const fillWho=(w,im)=>{cur=-1;list=[];$('dm').innerHTML=`<img src="${im.getAttribute('src').replace('-genis','')}" alt="${esc(w.t)}">`;$('dt').textContent=w.t;$('di').textContent=w.s;
  if(w.u)$('da').innerHTML=`<a class="b o" href="${w.u}" target="_blank" rel="noopener">${w.l}</a>`;else{$('da').innerHTML=`<button class="b o" type="button">${w.l}</button>`;$('da').firstChild.addEventListener('click',()=>{list=POSTS.map((_,i)=>i);fill(by(w.p));history.replaceState(null,'','#p-'+w.p)});}
  $('db').lang=document.documentElement.lang;$('db').textContent=w.b;dlg.querySelector('.tx').scrollTop=0;dlg.scrollTop=0;['dp','dn'].forEach(x=>{$(x).disabled=true;$(x).style.opacity=.35})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-who]');if(!b)return;const im=b.querySelector('img');from=b;im.style.viewTransitionName='post';
  vt(()=>{im.style.viewTransitionName='';fillWho(WHO[b.dataset.who],im);dlg.showModal();document.documentElement.style.overflow='hidden';$('dm').firstChild.style.viewTransitionName='post'},()=>{const d=$('dm').querySelector('img');if(d)d.style.viewTransitionName=''})});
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
document.addEventListener('click',e=>{const b=e.target.closest('[data-post]');if(b){list=POSTS.map((_,i)=>i);const c=b.closest('#posts li');if(c)list=hits;open(by(b.dataset.post),c||b)}});

/* ekranda böyüdücü */
document.querySelectorAll('.shot').forEach(s=>{const l=s.querySelector('.lens'),im=s.querySelector('img');l.style.backgroundImage=`url(${s.dataset.src})`;
  const at=e=>{const r=s.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,k=1.9;if(x<0||y<0||x>r.width||y>r.height){s.classList.remove('z');return}s.classList.add('z');l.style.translate=`${x}px ${y}px`;l.style.backgroundSize=`${im.offsetWidth*k}px auto`;l.style.backgroundPosition=`${91-x*k}px ${91-y*k}px`};
  s.addEventListener('pointermove',at);s.addEventListener('pointerdown',at);['pointerleave','pointercancel'].forEach(n=>s.addEventListener(n,()=>s.classList.remove('z')))});

/* ayrıca səhifələrdə açılan sətirlər */
document.querySelectorAll('.acc>li>.rr').forEach(b=>b.addEventListener('click',()=>{const l=b.parentElement,on=!l.classList.contains('on'),one=on&&l.closest('.sts');
  if(one){/* startaplarda bir dənəsi açıq qalır: digəri bağlananda toxunulan sətir yerindən tərpənmir, sonra başlığın altına gəlir */const y=b.getBoundingClientRect().top;[...one.children].forEach(x=>{if(x===l||!x.classList.contains('on'))return;x.classList.add('cl');x.classList.remove('on');x.firstElementChild.setAttribute('aria-expanded',false);x.offsetHeight;requestAnimationFrame(()=>x.classList.remove('cl'))});scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'})}
  l.classList.toggle('on',on);b.setAttribute('aria-expanded',on);if(one)scrollTo({top:l.getBoundingClientRect().top+scrollY-$('hd').offsetHeight-14,behavior:calm?'instant':'smooth'})}));
{const l=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(l&&l.matches('.acc>li')&&!l.classList.contains('on'))l.querySelector('.rr').click()}
if(document.body.dataset.page)return; /* ayrıca səhifələrdə yalnız menyu və pəncərə işləyir */

/* bloq siyahısı */
const G=[['',L.all],['h',L.h],['t',L.t],['u',L.u],['x',L.x]];const page=innerWidth<680?6:12;let g='',shown=page,hits=[];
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

/* başlıq: tədbir fotoları zolaqla və ya yana çəkməklə dəyişir */
{const im=[...$('hp').children],bt=[...$('hb').children],hr=$('hero');let k=0,x=null;const set=i=>{k=(i+im.length)%im.length;im.forEach((m,j)=>{m.classList.toggle('on',j===k);j===k?m.removeAttribute('aria-hidden'):m.setAttribute('aria-hidden','true')});bt.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))};
bt.forEach((b,i)=>b.addEventListener('click',()=>set(i)));hr.addEventListener('pointerdown',e=>x=e.pointerType==='mouse'?null:e.clientX);hr.addEventListener('pointerup',e=>{if(x!==null&&Math.abs(e.clientX-x)>45)set(k+(e.clientX<x?1:-1));x=null});hr.addEventListener('pointercancel',()=>x=null)}

/* uğurlu tələbələr: kartlar qövs üzrə özü sabit sürətlə sürüşür; siçan üstündə olanda dayanır */
{const arc=$('arc'),ul=arc.firstElementChild,base=[...ul.children],n=base.length,mod=(v,m)=>((v%m)+m)%m;
if(n>2){const all=[...base];while(all.length<9)base.forEach(l=>{const c=l.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelector('button').tabIndex=-1;ul.append(c);all.push(c)});
const M=all.length,lim=Math.min(4.4,n/2),SPEED=1/4200;let W,w,pos=0,to=null,raf=0,last=0,vel=0,fan=calm?1:.12,open=calm,hold=null,moved=false,now=-1,play=!calm,over=false,seen=false,wait=0;
all.forEach(l=>l.querySelector('img').draggable=false);arc.classList.add('on');$('fi').hidden=false;
const say=i=>{now=i;const b=base[i].querySelector('button'),t=$('fnm');t.innerHTML='<b></b><span></span>';t.firstChild.textContent=b.querySelector('b').textContent;t.lastChild.textContent=b.querySelector('.pic~span').textContent;t.lastChild.className=t.firstChild.className='ch'};
const draw=()=>{const R=w*4.6,st=2*Math.asin(.95/9.2)*fan;all.forEach((l,i)=>{const d=mod(i-pos+M/2,M)-M/2,k=Math.abs(d),al=d*st,vis=Math.max(0,Math.min(1,(lim-k)/.3));l.style.transform=`translate3d(${R*Math.sin(al)}px,${R*(1-Math.cos(al))}px,0) rotate(${al}rad)`;l.style.zIndex=50-Math.round(k*8);l.style.opacity=vis;l.style.visibility=vis?'visible':'hidden'});const c=mod(Math.round(pos),n);if(c!==now)say(c)};
/* to: getmək istədiyi kart; null olanda qövs özü sürüşür */
const run=t=>{raf=0;const dt=Math.min(50,t-last||16);last=t;if(open&&fan<1)fan=Math.min(1,fan+(1.004-fan)*.075);
if(!hold){if(to!==null){pos+=(to-pos)*(1-Math.exp(-dt/110));if(Math.abs(to-pos)<.002){pos=to;to=null}}
else{const go=play&&!over&&fan>=1&&t>wait&&!dlg.open;vel+=((go?SPEED:0)-vel)*Math.min(1,dt/260);if(vel>1e-6)pos+=vel*dt}}
if(Math.abs(pos)>1e4)pos=mod(pos,M);draw();if(seen&&!document.hidden&&(play||hold||to!==null||fan<1||vel>1e-6))raf=requestAnimationFrame(run)};
const go=()=>{if(calm&&!hold&&to!==null){pos=to;to=null;draw();return}if(!raf){last=performance.now();raf=requestAnimationFrame(run)}};
const rest=()=>{vel=0;wait=performance.now()+3200},turn=d=>{to=Math.round(to??pos)+d;rest();go()};
const size=()=>{W=arc.clientWidth;w=W<700?Math.min(300,W*.62):Math.max(240,Math.min(420,W*.25));$('telebeler').style.setProperty('--cw',w+'px');draw()};
new ResizeObserver(size).observe(arc);size();
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(e.intersectionRatio>.35)open=true;go()},{threshold:[0,.36]}).observe(arc);document.addEventListener('visibilitychange',go);
const icon=()=>{$('fz').innerHTML=play?'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>':'<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.5 2v12l9-6z"/></svg>';$('fz').setAttribute('aria-label',play?L.stop:L.play);$('fnm').setAttribute('aria-live',play?'off':'polite')};icon();
$('fz').addEventListener('click',()=>{play=!play;wait=0;if(!play&&to===null){to=Math.round(pos);vel=0}icon();go()});
[arc,$('fi').querySelector('.fb2')].forEach(x=>{x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});x.addEventListener('pointerleave',()=>{over=false;go()})});
$('telebeler').addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;rest();const l=e.target.closest('#arc li');if(l){const d=Math.round(mod(all.indexOf(l)-pos+M/2,M)-M/2);if(d)turn(d);wait=Infinity}});$('telebeler').addEventListener('focusout',()=>{wait=performance.now()+1500;go()});
arc.addEventListener('pointerdown',e=>{if(e.button)return;hold={x:e.clientX,s:e.clientX,v:0,t:e.timeStamp};to=null;moved=false;go()});
addEventListener('pointermove',e=>{if(!hold)return;const dx=e.clientX-hold.x,dt=Math.max(1,e.timeStamp-hold.t);if(!moved&&Math.abs(e.clientX-hold.s)<6)return;if(!moved){moved=true;arc.classList.add('dr')}hold.x=e.clientX;hold.t=e.timeStamp;hold.v=hold.v*.6+dx/dt*.4;pos-=dx/(w*.95);go()});
const drop=e=>{if(!hold)return;const v=e.timeStamp-hold.t>90?0:hold.v;hold=null;arc.classList.remove('dr');if(moved){const g=Math.round(pos-v*230/w);to=Math.abs(v)>.25?(v<0?Math.max(Math.ceil(pos),g):Math.min(Math.floor(pos),g)):Math.round(pos);rest();setTimeout(()=>moved=false,0)}go()};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
arc.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();return}const l=e.target.closest('li');if(l){to=pos+mod(all.indexOf(l)-pos+M/2,M)-M/2;rest();go()}},true);
$('telebeler').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1)});
$('fp').addEventListener('click',()=>turn(-1));$('fn').addEventListener('click',()=>turn(1));$('fo').addEventListener('click',()=>all[mod(Math.round(to??pos),M)].querySelector('button').click());
dlg.addEventListener('close',()=>{wait=performance.now()+1500;go()});}}

/* haqqımızda: sətir oxunduqca sözlər dolur */
if(!calm){const p=$('say');p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');const w=[...p.children],f=()=>{const r=p.getBoundingClientRect(),k=(innerHeight*.86-r.top)/(r.height+innerHeight*.34);w.forEach((x,i)=>x.classList.toggle('f',i/w.length<k))};addEventListener('scroll',f,{passive:true});f()}

/* proqramlar: səhnə yerində qalır, sürüşdürdükcə proqram dəyişir */
{const s=$('proqramlar'),tb=[...s.querySelectorAll('.ptb button')],ar=[...s.querySelectorAll('.pa article')],im=[...s.querySelectorAll('.pi img')],n=ar.length;let cur=0;
const run=()=>s.offsetHeight-s.querySelector('.pk').offsetHeight;
const f=()=>{const m=run();if(m<50)return;const q=Math.min(1,Math.max(0,(73-s.getBoundingClientRect().top)/m))*n,i=Math.min(n-1,Math.floor(q));tb.forEach((b,j)=>b.style.setProperty('--p',Math.min(1,Math.max(0,q-j))));
  if(i===cur)return;cur=i;s.dataset.i=i;[ar,im].forEach(l=>l.forEach((x,j)=>{x.classList.toggle('on',j===i);x.classList.toggle('past',j<i)}));tb.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))};
tb.forEach((b,i)=>b.addEventListener('click',()=>scrollTo({top:s.getBoundingClientRect().top+scrollY-73+run()*(i+.35)/n,behavior:calm?'instant':'smooth'})));
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
/* şəkillər səhnəyə çatmamış yüklənsin */new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){im.forEach(x=>x.loading='eager');o.disconnect()}},{rootMargin:'900px'}).observe(s)}

/* addımlar və pyedestal ekrana çatanda bir dəfə canlanır */
{const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);e.target.id==='st'?e.target.classList.add('go'):e.target.classList.remove('wait')}),{threshold:.45});if(!calm)$('pdm').classList.add('wait');o.observe($('pdm'));o.observe($('st'))}

/* yana sürüşən zolaqların oxları */
document.querySelectorAll('[data-rail]').forEach(r=>{const l=r.querySelector('.rl2'),b=[...r.querySelectorAll('.ra')],f=()=>{const m=l.scrollWidth-l.clientWidth;b[0].disabled=l.scrollLeft<8;b[1].disabled=l.scrollLeft>m-8};
b.forEach(x=>x.addEventListener('click',()=>{const c=l.querySelector('li');l.scrollBy({left:x.dataset.d*(c.offsetWidth+22)*(innerWidth>1100?2:1),behavior:calm?'instant':'smooth'})}));l.addEventListener('scroll',f,{passive:true});new ResizeObserver(f).observe(l);f()});


/* oyun studiyaları: layihə seçiləndə şəkli göstərilir */
document.querySelectorAll('.gs').forEach(s=>{const b=[...s.querySelectorAll('.gt button')],f=[...s.querySelectorAll('figure')];b.forEach((x,i)=>x.addEventListener('click',()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));f.forEach((y,j)=>y.classList.toggle('on',i===j))}))});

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

/* başlıq zolağı girişin üstündə tünd, sonra ağdır */
{const hd=$('hd'),f=()=>hd.classList.toggle('dk',scrollY<$('hero').offsetHeight-hd.offsetHeight);addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}

})();
