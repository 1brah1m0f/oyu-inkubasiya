"""Ayrıca səhifələri (bütün tələbələr, bütün nəticələr) index.html və en/index.html-dən yaradır. en.py özü çağırır."""
import re,pathlib
R=pathlib.Path(__file__).resolve().parent.parent; S='https://oyu-inkubasiya.vercel.app'
BK='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>'
def sec(h,i): a=h.index(f'<section id="{i}"'); return h[a:h.index('</section>',a)]
P=[('startaplar','startups',lambda h:re.search(r'<div class="stk kt">.*</article></div>',sec(h,'startaplar'),re.S)[0].replace('stk kt','stk'),
    {'az':('Startaplarımız','Mərkəzin ətrafında böyüyən komandalar, qurduqları məhsullar və əlaqə məlumatları.'),'en':('Our startups','Teams growing around the center, their products and contact details.')}),
   ('telebeler','students',lambda h:re.search(r'<ul class="st2">.*?</ul>',sec(h,'telebeler'),re.S)[0]+'\n'+re.search(r'<div class="cta">.*?</div>',sec(h,'telebeler'),re.S)[0],
    {'az':('Uğurlu tələbələrimiz','Ətraflı məlumat üçün tələbənin şəklinə basın.'),'en':('Our successful students','Select a student’s photo for details.')}),
   ('nailiyyetler','results',lambda h:re.search(r'<table.*?</table>',sec(h,'nailiyyetler'),re.S)[0].replace('nt kt','nt'),
    {'az':('Tələbələrimizin nailiyyətləri','Hakaton, ideyaton və müsabiqələrdə qazanılan bütün nəticələr. Altından xətt çəkilmiş adlar ətraflı məlumatı açır.'),'en':('Our students’ achievements','All results from hackathons, ideathons and competitions. Underlined names open more details.')})]
for az,en,body,T in P:
    for L,src,home,url,other in (('az','index.html','/',f'/{az}',f'/en/{en}'),('en','en/index.html','/en',f'/en/{en}',f'/{az}')):
        h=(R/src).read_text(encoding='utf8'); t,d=T[L]; site=re.search(r'<title>(.*?)</title>',h)[1]
        main=f'<main id="top" class="w sub"><a class="bk" href="{home}#{az}">{BK}{"Ana səhifə" if L=="az" else "Home page"}</a><h1>{t}</h1><p class="ld">{d}</p>\n{body(h)}\n</main>'
        h=re.sub(r'<main id="top">.*?</main>',lambda m:main,h,flags=re.S)
        h=re.sub(r'href="#(?!top)([^"]+)"',rf'href="{home}#\1"',h).replace('<a class="logo" href="#top">',f'<a class="logo" href="{home}">').replace('<header id="hd" class="dk">','<header id="hd">').replace('<body>',f'<body data-page="{az}">')
        h=re.sub(r'<title>.*?</title>',f'<title>{t} | {site}</title>',h); h=re.sub(r'(<meta property="og:title" content=")[^"]*',rf'\g<1>{t}',h); h=re.sub(r'(<meta (?:name|property)="(?:og:)?description" content=")[^"]*',rf'\g<1>{d}',h)
        h=re.sub(r'<link rel="canonical"[^>]*>',f'<link rel="canonical" href="{S}{url}">',h); h=re.sub(r'<link rel="alternate" hreflang="az"[^>]*>',f'<link rel="alternate" hreflang="az" href="{S}/{az}">',h); h=re.sub(r'<link rel="alternate" hreflang="en"[^>]*>',f'<link rel="alternate" hreflang="en" href="{S}/en/{en}">',h)
        h=re.sub(r'(<div class="lng">.*?<a href=")[^"]*',rf'\g<1>{other}',h,flags=re.S)
        f=R/(url.strip('/')+'.html'); f.parent.mkdir(exist_ok=True); f.write_text(h,encoding='utf8'); print(f.relative_to(R),'hazırdır')
