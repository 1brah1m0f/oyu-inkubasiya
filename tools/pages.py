"""Ayrıca səhifələri (tələbələr, nailiyyətlər, startaplar) index.html və en/index.html-dən yaradır. en.py özü çağırır.
Nailiyyətlərin ətraflı məlumatı tools/results.py-dədir."""
import re,sys,pathlib
R=pathlib.Path(__file__).resolve().parent.parent; S='https://oyu-inkubasiya.vercel.app'; sys.path.insert(0,str(R/'tools'))
from results import X
svg=lambda p:f'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{p}"/></svg>'
BK=svg('M10 3 5 8l5 5'); PL='<i class="pm" aria-hidden="true"></i>'
def sec(h,i): a=h.index(f'<section id="{i}"'); return h[a:h.index('</section>',a)]
TX=lambda s:re.sub(r'<[^>]+>','',s).strip()
SRC={'az':(R/'index.html').read_text(encoding='utf8'),'en':(R/'en/index.html').read_text(encoding='utf8')}
bk=lambda L,home,i:f'<a class="bk" href="{home}#{i}">{BK}{"Ana səhifə" if L=="az" else "Home page"}</a>'

# --- tələbələr: 10 nəfərə qədər hamı böyük portret (say təkdirsə, birinci kart enli), çox olanda ilk 6 böyük, qalanı açılan siyahı ---
def students(L,home,t,d):
    h=SRC[L]; li=re.findall(r'<li class="so">(<button .*?</button>)</li>',sec(h,'telebeler'),re.S); cta=re.search(r'<div class="cta">.*?</div>',sec(h,'telebeler'),re.S)[0]
    big='';small='';big_n=len(li) if len(li)<=10 else 6
    for n,b in enumerate(li):
        at=re.search(r'data-(?:post|who)="[^"]+"',b)[0]; im=re.search(r'<img [^>]+>',b)[0]; nm=re.search(r'<b>(.*?)</b>',b)[1]; ds=re.search(r'</b><span>(.*?)</span>',b,re.S)[1]
        if n<big_n: im=im.replace('/img/s-amin.webp','/img/s-amin-genis.webp')  # iri kartda yazı üzün altında qalsın
        w=n==0 and big_n%2==1
        if w: im=f'<picture><source media="(min-width:680px)" srcset="/img/s-sixi-genis.webp">{im}</picture>'
        if n<big_n: big+=f'<li{" class=\"wd\"" if w else ""}><button type="button" {at}>{im.replace(" loading=\"lazy\"","") if n<2 else im}<span class="nm"><b>{nm}</b><span>{ds}</span></span></button></li>'
        else: small+=f'<li><button class="rr" type="button" aria-expanded="false">{im}<b>{nm}</b>{PL}</button><div class="fold"><div><p>{ds}</p><button class="b" type="button" {at}>{"Daha ətraflı" if L=="az" else "More details"}<img src="{re.search(chr(34)+"(/img/[^"+chr(34)+"]+)",im)[1]}" alt="" hidden></button></div></div></li>'
    return f'<div class="w sub">{bk(L,home,"telebeler")}<h1>{t}</h1><p class="ld">{d}</p><ul class="bp">{big}</ul>'+(f'<ul class="acc sl">{small}</ul>' if small else '')+cta+'</div>'

# --- nailiyyətlər: ən yeni nəticə yuxarıda, qalanları illər üzrə açılan sətirlər ---
def rows(L):
    o=[]
    for m in re.findall(r'<tr\b.*?</tr>',re.search(r'<tbody>.*?</tbody>',sec(SRC[L],'nailiyyetler'),re.S)[0],re.S):
        rs=re.search(r'<td class="rs">(.*?)</td>',m,re.S)[1]; p=re.search(r'data-post="([^"]+)"',m)
        o.append(dict(dt=TX(re.search(r'<td class="dt">(.*?)</td>',m)[1]),ct=TX(re.search(r'<th scope="row">(.*?)</th>',m,re.S)[1]),r=TX(re.search(r'<b>(.*?)</b>',rs)[1]),s=TX((re.search(r'<span>(.*?)</span>',rs) or [0,''])[1]),nm=re.search(r'<td class="tm">(.*?)</td>',m,re.S)[1],p=p and p[1]))
    return o
def info(L,x,k):
    p,f=x[L]; e=f'<p>{p}</p>'
    if f: e+='<dl class="pp">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in f)+'</dl>'
    if k: e+=f'<a class="b o" href="https://www.instagram.com/p/{k}/" target="_blank" rel="noopener">{"Instagram paylaşımı" if L=="az" else "Instagram post"}</a>'
    if x.get('ln'): e+=f'<a class="b o" href="{x["ln"]}" target="_blank" rel="noopener">{"LinkedIn profili" if L=="az" else "LinkedIn profile"}</a>'
    return e
def results(L,home,t,d):
    A=rows('az'); B=rows(L); out='';yr=None
    key=lambda a:a['p'] or a['ct'].replace('&amp;','&')
    f=B[0]; x=X[key(A[0])]
    top=f'<section class="rt"><div class="w">{bk(L,home,"nailiyyetler")}<h1>{t}</h1><div class="rg"><div><p class="rd">{f["dt"]}</p><h2>{f["r"]}</h2><p class="rc">{f["ct"]}</p><p class="rn">{f["nm"]}</p>{info(L,x,f["p"])}</div><img src="/img/{x["im"]}.webp" width="1200" height="899" alt="{TX(f["nm"])}"></div></div></section>'
    for a,b in list(zip(A,B))[1:]:
        x=X.get(key(a)); assert x,('results.py-də məlumat yoxdur',key(a))
        y=re.search(r'\d{4}',a['dt'])[0]
        if y!=yr: out+=('</ul>' if yr else '')+f'<h2 class="yr">{y}</h2><ul class="acc rl">'; yr=y
        n=re.match(r'\d+',b['r']); num=f'<span class="no{" n1" if n and n[0]=="1" else ""}"><b>{n[0]}</b><small>{b["r"][len(n[0]):]}</small></span>' if n else f'<span class="no">{svg("M4.5 11.5l7-7M5.5 4.5h6v6")}</span>'
        note=b['s'] if n else (b['r']+(', '+b['s'] if b['s'] else ''))
        img=f'<img src="/img/{x["im"]}.webp" alt="{TX(b["nm"])}, {b["ct"]}" loading="lazy">' if x.get('im') else ''
        mon=b['dt'].replace(y,'').strip()
        out+=f'<li><button class="rr" type="button" aria-expanded="false">{num}<span class="ti"><b>{b["ct"]}</b><span>{b["nm"]}</span></span><span class="nt2">{note}</span><span class="mo">{mon}</span>{PL}</button><div class="fold"><div><div class="fg{"" if img else " fx1"}">{img}<div>{info(L,x,a["p"])}</div></div></div></div></li>'
    return top+f'<div class="w rb">{out}</ul></div>'

# --- startaplar: dördü də eyni quruluşda, açıq ---
TAG={'c-lu':('Tədbir keçirən icmalar üçün platforma','Platform for communities that run events'),'c-ss':('Dənizdə neft sızmasının aşkarlanması','Oil spill detection at sea'),'c-op':('Könüllülük və mübadilə proqramları','Volunteering and exchange programs'),'c-cy':('Kibertəhlükəsizlik üzrə praktiki təlim','Hands-on cybersecurity training')}
def startups(L,home,t,d):
    nav='';out=''
    for c,b in re.findall(r'<article class="sp (c-\w+)">(.*?)</article>',sec(SRC[L],'startaplar'),re.S):
        tx=re.search(r'<div class="tx">(.*)</div><div class="shot"',b,re.S)[1]; shot=b[b.index('<div class="shot"'):]
        h3=re.search(r'<h3.*?</h3>',tx)[0]; lg=re.search(r'<img class="lgo[^>]*>',tx)[0]; nm=TX(h3); rest=tx.replace(lg,'').replace(h3,'')
        tg=TAG[c][L=='en']; rest=rest.replace(f'<p>{tg}. ','<p>').replace(f'<p>A {tg[0].lower()+tg[1:]}. ','<p>')  # başlıqla eyni cümlə təkrarlanmasın
        lg=re.sub(r'class="[^"]*" ','',lg); word=nm if c=='c-ss' else ''; site=re.search(r'<a class="b" href="https://([^"]+)"',rest)[1]
        if not word: lg=lg.replace('alt=""',f'alt="{nm}"')
        nav+=f'<a class="{c}" href="#{nm.lower()}">{lg}{word}</a>'
        out+=f'<section class="su {c}" id="{nm.lower()}"><div class="tx"><div class="hl">{lg}{word}</div><h2>{TAG[c][L=="en"]}</h2>{rest}</div><div class="br"><i>{site}</i>{shot}</div></section>'
    return f'<div class="w sub">{bk(L,home,"startaplar")}<h1>{t}</h1><p class="ld">{d}</p><div class="sx">{nav}</div>{out}</div>'

# --- tərəfdaşlar: birgə işlər (faktlar mərkəzin Instagram paylaşımlarındandır), loqolar, əməkdaşlıq formaları ---
C=[('yol-jam','DYwISVYiNHv',
 ('Xsolla, İRİA, IGDA Azerbaijan','OYU GameDev Program','Altı həftəlik ödənişsiz proqram üç günlük oyun hakatonu ilə bitdi. Yerli oyun studiyası Nomadman Studio da təşkilatçılardan idi. Xsolla Baku ilə universitet arasında əməkdaşlıq memorandumu var.',[('6','həftə'),('18','təlim'),('16 000 $','mükafat')]),
 ('Xsolla, IDDA, IGDA Azerbaijan','OYU GameDev Program','A free six-week program that ended with a three-day game hackathon. The local studio Nomadman Studio was also among the organizers. Xsolla Baku and the university have signed a memorandum of cooperation.',[('6','weeks'),('18','sessions'),('$16,000','in prizes')])),
('yol-fireland','DRp094Xl8rW',
 ('Coders Azerbaijan, İRİA, GDG Baku','FireLand Hackathon','Coders Azerbaijan sponsor, İRİA və GDG Baku tərəfdaş oldu. Tərəfdaşların mütəxəssisləri komandalara mentorluq etdi.',[('20','komanda'),('80+','tələbə'),('2','gün')]),
 ('Coders Azerbaijan, IDDA, GDG Baku','FireLand Hackathon','Coders Azerbaijan was the sponsor, IDDA and GDG Baku were partners. Specialists from the partners mentored the teams.',[('20','teams'),('80+','students'),('2','days')])),
('cheque','DgIG4l-DVIJ',
 ('Holberton School Azerbaijan','CyberAI Hackathon','Holberton School ilk beşliyə düşən komandaların hər birinə süni intellekt və kibertəhlükəsizlik üzrə kurs hədiyyə etdi.',[('10','finalçı komanda'),('6000 AZN','mükafat')]),
 ('Holberton School Azerbaijan','CyberAI Hackathon','Holberton School gave courses in artificial intelligence and cybersecurity to each of the top five teams.',[('10','finalist teams'),('6,000 AZN','in prizes')])),
('tr-binance','DgsFlJECEsy',
 ('Binance Academy','Blokçeyn workshopu','Binance Academy-nin spikerləri tələbələrə blokçeyn, virtual aktivlər və investisiya riskləri barədə danışdı.',[]),
 ('Binance Academy','Blockchain workshop','Speakers from Binance Academy talked to students about blockchain, virtual assets and investment risks.',[]))]
def partners(L,home,t,d):
    e=L=='en'; out=''
    for im,post,az,en in C:
        who,nm,p,f=en if e else az
        dl='<dl>'+''.join(f'<div><dd>{a}</dd><dt>{b}</dt></div>' for a,b in f)+'</dl>' if f else ''
        out+=f'<article><img src="/img/{im}.webp" alt="{nm}" loading="lazy"><div><p class="tb">{who}</p><h2>{nm}</h2><p>{p}</p>{dl}<button class="b o" type="button" data-post="{post}">{"Read more" if e else "Ətraflı"}</button></div></article>'
    lg=re.search(r'<ul class="lg">.*?</ul>',sec(SRC[L],'terefdaslar'),re.S)[0]
    W=(['Sponsor a hackathon or bootcamp prize','Run a training session or workshop','Send mentors and judges','Give the winners courses'] if e else ['Hakaton və ya bootcamp mükafatına sponsor olmaq','Təlim və ya workshop keçirmək','Mentor və münsif göndərmək','Qaliblərə kurs hədiyyə etmək'])
    T3=('Become a partner','These are the ways our partners have worked with us so far. If you have another idea, write to us.','Write on Instagram') if e else ('Tərəfdaş olun','İndiyədək tərəfdaşlarla belə işləmişik. Başqa təklifiniz varsa, bizə yazın.','Instagram-da yazın')
    return f'<div class="w sub">{bk(L,home,"terefdaslar")}<h1>{t}</h1><p class="tq">{d}</p><div class="tk">{out}</div><section class="tl2"><h2>{"Everyone who has supported us" if e else "Bizə dəstək olanlar"}</h2>{lg}</section><section class="tj"><div><h2>{T3[0]}</h2><p>{T3[1]}</p><div class="acts"><a class="b" href="https://ig.me/m/oyu.incubation" target="_blank" rel="noopener">{T3[2]}</a></div></div><ul>{"".join(f"<li>{x}</li>" for x in W)}</ul></section></div>'

P=[('terefdaslar','partners',partners,{'az':('Tərəfdaşlarımız','Hakaton, bootcamp və təlimlərimizi dövlət qurumları, şirkətlər və icmalarla birlikdə keçiririk.'),'en':('Our partners','We run our hackathons, bootcamps and training together with public institutions, companies and communities.')}),
   ('startaplar','startups',startups,{'az':('Startaplarımız','Mərkəzin ətrafında böyüyən komandalar, qurduqları məhsullar və əlaqə məlumatları.'),'en':('Our startups','Teams growing around the center, their products and contact details.')}),
   ('telebeler','students',students,{'az':('Uğurlu tələbələrimiz','Layihə və müsabiqələrdə uğur qazanmış tələbələrimiz.'),'en':('Our successful students','Students who have succeeded in projects and competitions.')}),
   ('nailiyyetler','results',results,{'az':('Tələbələrimizin nailiyyətləri','Hakaton, ideyaton və müsabiqələrdə qazanılan bütün nəticələr.'),'en':('Our students’ achievements','All results from hackathons, ideathons and competitions.')})]
for az,en,body,T in P:
    for L,home,url,other in (('az','/',f'/{az}',f'/en/{en}'),('en','/en',f'/en/{en}',f'/{az}')):
        h=SRC[L]; t,d=T[L]; site=re.search(r'<title>(.*?)</title>',h)[1]
        main=f'<main id="top" class="pg-{en}">{body(L,home,t,d)}\n</main>'
        h=re.sub(r'<main id="top">.*?</main>',lambda m:main,h,flags=re.S)
        h=re.sub(r'href="#(?!top)([^"]+)"',rf'href="{home}#\1"',h).replace('<a class="logo" href="#top">',f'<a class="logo" href="{home}">').replace('<header id="hd" class="dk">','<header id="hd">').replace('<body>',f'<body data-page="{az}">')
        h=re.sub(r'<title>.*?</title>',f'<title>{t} | {site}</title>',h); h=re.sub(r'(<meta property="og:title" content=")[^"]*',rf'\g<1>{t}',h); h=re.sub(r'(<meta (?:name|property)="(?:og:)?description" content=")[^"]*',rf'\g<1>{d}',h)
        h=re.sub(r'<link rel="canonical"[^>]*>',f'<link rel="canonical" href="{S}{url}">',h); h=re.sub(r'<link rel="alternate" hreflang="az"[^>]*>',f'<link rel="alternate" hreflang="az" href="{S}/{az}">',h); h=re.sub(r'<link rel="alternate" hreflang="en"[^>]*>',f'<link rel="alternate" hreflang="en" href="{S}/en/{en}">',h)
        h=re.sub(r'(<div class="lng">.*?<a href=")[^"]*',rf'\g<1>{other}',h,flags=re.S)
        f=R/(url.strip('/')+'.html'); f.parent.mkdir(exist_ok=True); f.write_text(h,encoding='utf8'); print(f.relative_to(R),'hazırdır')
