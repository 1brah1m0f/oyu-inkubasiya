"""index.html (AZ) faylından en/index.html yaradır. İşlətmək: python3 tools/en.py
Tərcüməsi olmayan mətn qalsa, xəta verir və faylı yazmır."""
import re,sys,pathlib
R=pathlib.Path(__file__).resolve().parent.parent
T={
'OYU Startap və İnkubasiya Mərkəzi':'OYU Startup and Incubation Center',
'Odlar Yurdu Universitetinin Startap və İnkubasiya Mərkəzi: proqramlar, hakatonlar, təlimlər və tələbələrimizin uğurları.':'The Startup and Incubation Center of Odlar Yurdu University in Baku: programs, hackathons, training and what our students have achieved.',
'Tələbə ideyaları üçün startap mərkəzi. Proqramlar, startaplar və tələbələrimizin uğurları.':'A startup center for student ideas. Programs, startups and what our students have achieved.',
'OYU Startap və':'OYU Startup and','İnkubasiya Mərkəzi':'Incubation Center','Menyu':'Menu','Bölmələr':'Sections','Səhifənin bölmələri':'Page sections','Tədbir fotoları':'Event photos','Şanxay səfəri':'Trip to Shanghai','CyberAI Hackathon':'CyberAI Hackathon','GameDev Bootcamp':'GameDev Bootcamp','Rəsmi açılış':'Official opening','CyberAI Hackathon iştirakçıları sertifikatlarla səhnədə':'CyberAI Hackathon participants on stage with certificates','Tələbələrimiz Şanxayda':'Our students in Shanghai','GameDev Bootcamp qalibləri səhnədə':'GameDev Bootcamp winners on stage','Əlaqə':'Contact','Xəritədə baxın':'View on the map','Yuxarı qayıdın':'Back to top','© 2026 Odlar Yurdu Universiteti':'© 2026 Odlar Yurdu University','Əsas menyu':'Main menu',
'Proqramlar':'Programs','Startaplar':'Startups','Studiyalar':'Studios','Tələbələr':'Students','Yolumuz':'Milestones','Bloq':'Blog','Haqqımızda':'About','Qeydiyyat':'Register',
'Mərkəz Odlar Yurdu Universitetində hakatonlar, bootcamplar və təlimlər təşkil edir, tələbələrə komandanın formalaşdırılmasında və ideyanın prototip mərhələsinə çatdırılmasında dəstək göstərir.':'The center organizes hackathons, bootcamps and training programs at Odlar Yurdu University, and supports students in forming teams and developing their ideas into prototypes.',
'Proqramlara baxın':'See the programs','Tədbirlərdən fotolar':'Photos from our events','Fotoların hərəkətini dayandırın':'Pause the photos',
'İnkubasiya':'Incubation',
'İdeyası olan, lakin haradan başlayacağını bilməyənlər üçün. Mentorla birlikdə problem və istifadəçi dəqiqləşdirilir, komanda qurulur, ilk versiya hazırlanır.':'For students who have an idea but are not sure where to begin. With a mentor they define the problem and the user, build a team and make a first version.',
'Mentor Saatı: bir komanda, bir ideya, bir mentor.':'Mentor Hour: one team, one idea, one mentor.',
'Bootcamplar':'Bootcamps',
'Bir neçə həftəlik proqramlar keçirmişik. Fireland Startup Bootcamp-da iştirakçılar öz startapları, GameDev Bootcamp-da öz oyunları üzərində işləyib.':'We have run programs lasting several weeks. In the Fireland Startup Bootcamp students worked on their own startups, and in the GameDev Bootcamp on their own games.',
'GameDev 2026: 6 həftə, 18 təlim, 16 000 dollar mükafat fondu.':'GameDev 2026: 6 weeks, 18 sessions, a prize fund of $16,000.',
'Hakaton komandaları':'Hackathon teams',
'Hakatonda iştirak etmək istəyən, lakin komandası olmayanlar üçün. Onları uyğun tələbələrlə tanış edirik, komandaya mentor kömək edir.':'For students who want to enter a hackathon but have no team. We introduce them to students with matching skills, and a mentor supports the team.',
'Keçirdiyimiz hakatonlar: FireLand, Mini Hackathon, Xsolla Game Jam, CyberAI.':'Hackathons we have held: FireLand, Mini Hackathon, Xsolla Game Jam, CyberAI.',
'Təlim və seminarlar':'Training and seminars',
'Süni intellekt, bulud, kibertəhlükəsizlik, blokçeyn, oyun hazırlama. FireTalk görüşlərində isə qurucular keçdikləri yoldan danışır.':'Artificial intelligence, cloud, cybersecurity, blockchain and game development. At FireTalk meetings, founders tell their own story.',
'Öyrənmək istədiyiniz mövzunu təklif edə bilərsiniz.':'Students can suggest the topics they want to learn.',
'Mərkəzin rəhbəri tələbələrlə söhbət edir':'The head of the center talking with students',
'GameDev Bootcamp qalibləri çeklərlə səhnədə':'GameDev Bootcamp winners on stage with their cheques',
'CyberAI Hackathon qalibi ZeroTrace komandası səhnədə':'ZeroTrace, winners of the CyberAI Hackathon, on stage',
'Süni intellektlə məhsul qurmaq workshopu':'Workshop on building a product with AI',
'Startaplarımız':'Our startups','Mərkəzin ətrafında böyüyən komandalar və qurduqları məhsullar.':'Teams growing around the center, and the products they have built.','Bütün startapları görün':'See all startups','AWS Student Community Day tədbirinin örtüyü':'Cover of the AWS Student Community Day event',
'Tədbir keçirən icmalar üçün platforma. Tədbir səhifəsi, bilet, girişdə qeydiyyat və üzvlərlə ünsiyyət bir yerdədir.':'A platform for communities that run events. Event pages, tickets, check-in and contact with members are all in one place.',
'Mərkəzin tədbirləri də burada keçir':'The center runs its own events on it','Bizim səhifə':'Our page','Komanda ilə əlaqə':'Contact the team','E-poçt':'Email',
'luhive.com saytının əsas səhifəsi':'Home page of luhive.com',
'Peyk görüntüləri və süni intellektlə dənizdə neft sızmasını aşkarlayır, təmizlənməsini planlaşdırmağa kömək edir.':'Detects oil spills at sea with satellite images and AI, and helps plan the clean-up.',
'NETTY 2026-da ilin süni intellekt həlli':'AI Solution of the Year at NETTY 2026','Mükafat haqqında':'About the award',
'SeaSentry paneli: Xəzərin peyk xəritəsi və mümkün sızmalar':'SeaSentry dashboard: satellite map of the Caspian Sea with possible spills',
'Gənclər üçün könüllülük, mübadilə və təlim proqramlarını bir siyahıda toplayır, son müraciət tarixlərini xatırladır.':'Collects volunteering, exchange and training programs for young people in one list and reminds them of deadlines.',
'Pulsuzdur':'Free to use','Openly: Azərbaycandan Avropaya könüllülük xəritəsi':'Openly: map of volunteering from Azerbaijan to Europe',
'Oyun studiyaları':'Game studios','Mərkəzin GameDev Bootcamp proqramında iştirak etmiş iki studiya, onların nəticələri və layihələri.':'Two studios that took part in the center’s GameDev Bootcamp, with their results and projects.',
'Odlar Yurdu Universitetinin tələbələri tərəfindən yaradılmış oyun studiyası. Komanda strategiya, tapmaca və macəra janrlarında oyunlar hazırlayır, oyun yaratma yarışlarında iştirak edir.':'A game studio created by students of Odlar Yurdu University. The team develops strategy, puzzle and adventure games and takes part in game development contests.',
'Oyunların sayı':'Number of games','5-ci yer':'5th place','4-cü yer':'4th place','1-ci yer':'1st place','19 komanda arasında 6-cı yer':'6th place among 19 teams','Rəsmi sayt':'Official website','Şıxı İbrahimov Holberton School məzun günündə':'Şıxı İbrahimov at the Holberton School graduation','Oyunun səhifəsi':'Game page','openlyapply.com saytının əsas səhifəsi':'Home page of openlyapply.com','Tahir Qubadov Gameponsjam tədbirində':'Tahir Qubadov at Gameponsjam','DevOra oyun studiyasında game dizayner. GameJam+ 2026-da 6-cı, Gameponsjam Vol. 5-də 10-cu yeri tutub.':'Game designer at the game studio DevOra. Took 6th place at GameJam+ 2026 and 10th at Gameponsjam Vol. 5.','Leyla Qurbanova Pocket Gamer Connects sammitində':'Leyla Qurbanova at the Pocket Gamer Connects summit','Game dizayner. DevOra ilə OYU Game Jam-də 5-ci, GameJam+ 2026-da 6-cı yeri tutub, Şanxayda Pocket Gamer Connects sammitində iştirak edib.':'Game designer. With DevOra she took 5th place at OYU Game Jam and 6th at GameJam+ 2026, and attended the Pocket Gamer Connects summit in Shanghai.','DevOra oyun studiyasında game developer. Komandası GameJam+ 2026-da 6-cı yeri tutub, ilk oyununu satışa hazırlayır.':'Game developer at the game studio DevOra. His team took 6th place at GameJam+ 2026 and is preparing its first game for release.','Layihələr':'Projects','Səhifəsi':'Game page',
'İki nəfərlik strateji kart oyunu':'Two-player strategy card game','Tapmaca və macəra oyunu':'Puzzle adventure game','Macəra oyunu':'Adventure game','Futbol kolleksiya oyunu, hazırlanır':'Football collecting game, in development',
'Odlar Yurdu Universitetində qurulmuş oyun studiyası. Komanda müxtəlif janrlarda kompüter oyunları hazırlayır, oyun dizaynı, qrafika, proqramlaşdırma və səs işlərini özü həyata keçirir.':'A game studio founded at Odlar Yurdu University. The team develops computer games in different genres and handles game design, art, programming and sound itself.',
'Təsisçi':'Founder','Parkur oyunu, GameJam+ 2026 layihəsi':'Parkour game, a GameJam+ 2026 project','Səs əsaslı tapmaca, yarış qalibi':'Sound-based puzzle, competition winner','Fantaziya janrında döyüş oyunu':'Fantasy combat game','18 fərqli sonluğu olan oyun':'Game with 18 different endings',
'Görüntülər: devora-games.github.io (© DevOra Game Studio), MegaMorph Games.':'Screenshots: devora-games.github.io (© DevOra Game Studio), MegaMorph Games.',
'Uğurlu tələbələrimiz':'Our successful students','Ətraflı məlumat üçün tələbənin şəklinə basın.':'Select a student’s photo for details.','Daha ətraflı':'More details','Bütün tələbələri görün':'See all students','Bütün nəticələri görün':'See all results','Kibertəhlükəsizliyi praktikada öyrədən CTF platforması. Tapşırıqlar təcrid olunmuş mühitdə həll edilir, canlı yarışlar keçirilir.':'A CTF platform that teaches cybersecurity through practice. Challenges run in isolated environments, and live competitions are held.','NovruzCTF 2026 yarışı bu platformada keçirilib':'NovruzCTF 2026 was held on this platform','CanYouHack platformasının əsas səhifəsi':'Home page of the CanYouHack platform','CanYouHack platformasının qurucusu, Expressbank-da DevSecOps təcrübəçisi.':'Founder of the CanYouHack platform and DevSecOps intern at Expressbank.','JOSEPHCUP 2025, VEX V5 robototexnika çempionatı':'JOSEPHCUP 2025, VEX V5 robotics championship','robot bacarıqları üzrə':'in robot skills','komandanın mentoru kimi':'as a team mentor','CanYouHack':'CanYouHack','canyouhack.org':'canyouhack.org','Telegram':'Telegram','Abdulla Abdullazadə':'Abdulla Abdullazadə','SAF 2024, CubeSAT':'SAF 2024, CubeSAT','2025':'2025','2024':'2024','Əvvəlki tələbə':'Previous student','Növbəti tələbə':'Next student',
'Şıxı İbrahimov NETTY 2026 mükafatı ilə':'Şıxı İbrahimov with the NETTY 2026 award',
'SeaSentry startapının qurucusu, NETTY 2026 qalibi. AWS Student Builder Group OYU-ya rəhbərlik edir.':'Founder of the startup SeaSentry, a NETTY 2026 winner. Leads the AWS Student Builder Group at OYU.',
'Replit-in Azərbaycandakı icma səfiri, Replit Baku icmasının rəhbəri.':'Replit’s community ambassador in Azerbaijan and head of the Replit Baku community.',
'PAŞA Bank və Div Academy-nin “AI for Good” proqramına seçildi.':'Selected for the “AI for Good” program by PAŞA Bank and Div Academy.',
'DevOra oyun studiyasının art direktoru. OYU Game Jam-də 5-ci, GameJam+ 2026-da 6-cı yer.':'Art director of the game studio DevOra. 5th place at OYU Game Jam, 6th at GameJam+ 2026.',
'MegaMorph studiyası. “Echo Frame” oyunu ilə NeecroLearn Demo Day-də birinci yer.':'MegaMorph studio. First place at NeecroLearn Demo Day with the game “Echo Frame”.',
'Replit AI &amp; Dev Hackathon Baku-da birinci yer.':'First place at the Replit AI &amp; Dev Hackathon Baku.',
'DevOra komandası. GameJam+ 2026-da 19 komanda arasında 6-cı yer.':'Team DevOra. 6th place among 19 teams at GameJam+ 2026.',
'ICPC proqramlaşdırma olimpiadasında növbəti tura keçdilər.':'Advanced to the next round of the ICPC programming contest.',
'Hexra komandası. GəncVİZYON Ideathonunda üçüncü yer.':'Team Hexra. Third place at the GəncVİZYON Ideathon.',
'Sənaye 4.0 hakatonunu bitirib sertifikat aldılar.':'Completed the Industry 4.0 hackathon and earned certificates.',
'Bu siyahıda sizin də adınız ola bilər.':'Your name could be on this list too.','Qeydiyyatdan keçin':'Register',
'Keçdiyimiz yol':'Our milestones','Yolun davamını görmək üçün səhifəni aşağı sürüşdürün.':'Scroll down to follow the road we have travelled.',
'FireLand Hackathon-da kod yazan iştirakçılar':'Participants coding at the FireLand Hackathon','İlk hakatonumuzu keçirdik':'We held our first hackathon','FireLand Hackathon. 20 komanda, 80-dən çox tələbə, iki gün.':'FireLand Hackathon. 20 teams, more than 80 students, two days.',
'Game jam qalibləri səhnədə çeklərlə':'Game jam winners on stage with their cheques','İlk game jam-imizi keçirdik':'We held our first game jam','6 həftə təlimdən sonra üç günlük yarış, 16 000 dollar mükafat fondu. DevOra və MegaMorph da iştirak edib.':'A three-day contest after 6 weeks of training, with a prize fund of $16,000. DevOra and MegaMorph both took part.',
'Şıxı İbrahimov mərkəzin loqosu qarşısında':'Şıxı İbrahimov in front of the center’s logo','AWS qrupumuz quruldu':'Our AWS group was founded','AWS Student Builder Group OYU universitetdə fəaliyyətə başladı.':'The AWS Student Builder Group OYU began its work at the university.',
'Mərkəzin açılış mərasimi':'Opening ceremony of the center','Startap və İnkubasiya Mərkəzi açıldı':'The Startup and Incubation Center opened','Rəsmi açılış universitet rəhbərliyinin, müəllim və tələbələrin iştirakı ilə keçirildi.':'The university’s leadership, teachers and students took part in the official opening.',
'AWS Compute sessiyasında spiker və iştirakçılar':'Speaker and participants at the AWS Compute session','Planlaşdırılır':'Planned','Rəsmi sayt':'Official website','Qeydiyyat tezliklə açılır':'Registration opens soon','Ən böyük tədbirimiz: AWS Student Community Day':'Our biggest event: AWS Student Community Day','Odlar Yurdu Universitetində 200-dən çox iştirakçı gözlənilir.':'More than 200 participants are expected at Odlar Yurdu University.',
'Tələbələrimiz Şanxayda, Pocket Gamer Connects stendinin qarşısında':'Our students in Shanghai, in front of the Pocket Gamer Connects stand','Game jam-dən Şanxaya':'From the game jam to Shanghai','Tələbələrimiz Pocket Gamer Connects sammitində universiteti təmsil etdi.':'Our students represented the university at the Pocket Gamer Connects summit.',
'ZeroTrace komandası 3000 AZN-lik çeklə səhnədə':'Team ZeroTrace on stage with a cheque for 3,000 AZN','CyberAI Hackathon keçirdik':'We held the CyberAI Hackathon','Finalda 10 komanda, 6000 AZN mükafat. Qalib: ZeroTrace.':'10 teams in the final, 6,000 AZN in prizes. Winner: ZeroTrace.',
'SeaSentry NETTY mükafatı ilə':'SeaSentry with the NETTY award','Startapımız ölkə mükafatı aldı':'Our startup won a national award','SeaSentry NETTY 2026-da ilin süni intellekt həlli seçildi.':'SeaSentry was named AI Solution of the Year at NETTY 2026.',
'-dan çox':'+','təlim, seminar və görüş bu yol boyu keçirdik.':'training sessions, seminars and meetings held along the way.',
'Tədbirlərimizin tərəfdaş və sponsorları':'Partners and sponsors of our events','İnnovasiya və Rəqəmsal İnkişaf Agentliyi':'Innovation and Digital Development Agency','Azərbaycan Kibertəhlükəsizlik Təşkilatları Assosiasiyası':'Association of Cybersecurity Organizations of Azerbaijan',
'Mərkəzdən xəbərlər və tədbir paylaşımları.':'News and event posts from the center.',
'Bölmələr':'Sections','Bloqda axtarış':'Search the blog','Daha çox paylaşım':'Show more',
'Mərkəz ideyası olan tələbəni mentor, komanda və tərəfdaşla bir araya gətirir. Hakaton və bootcamp təşkil edir, erkən mərhələdə olan layihələrə məsləhət veririk.':'The center brings students with ideas together with mentors, teammates and partners. We organise hackathons and bootcamps and advise early-stage projects.',
'Mərkəzin rəhbəri':'Head of the center','Menecer':'Manager','Mərkəzin açılışı':'Opened','Mərkəzdə, loqonun qarşısında tələbələrin birgə şəkli':'Group photo of students at the center, in front of its logo',
'Tədbirlərə və proqramlara qeydiyyat Luhive səhifəmizdədir. Mentor və ya tərəfdaş olmaq istəyirsinizsə, Instagram-da bizə yazın.':'Registration for events and programs is on our Luhive page. If you would like to become a mentor or a partner, write to us on Instagram.',
'Instagram-da yazın':'Write on Instagram','Odlar Yurdu Universiteti':'Odlar Yurdu University','Startap və İnkubasiya Mərkəzi':'Startup and Incubation Center','Koroğlu Rəhimov küçəsi 13':'13 Koroğlu Rəhimov Street','Bakı, AZ1072':'Baku AZ1072, Azerbaijan','Tədbirlər Luhive-da':'Events on Luhive',
'Nailiyyətlər':'Achievements','Tələbələrimizin hakaton, ideyaton və müsabiqələrdə qazandığı nəticələr.':'Results our students earned in hackathons, ideathons and contests.','Tarix':'Date','Yarış':'Contest','Nəticə':'Result','Tələbələrimiz':'Our students',
'NETTY 2026, Milli İnternet Mükafatı':'NETTY 2026, National Internet Award','İlin süni intellekt həlli':'AI Solution of the Year','487 müraciətdən seçilmiş 14 layihə arasında':'among 14 projects chosen from 487 applications','GameJam+ 2026, Azərbaycan mərhələsi':'GameJam+ 2026, Azerbaijan stage','6-cı yer':'6th place','3-cü yer':'3rd place','2-ci yer':'2nd place','Kənan Əhmədov Div Academy diplomu ilə':'Kənan Əhmədov with his Div Academy diploma','Full stack proqramçı. Div Academy-nin Full Stack proqramını bitirib, ICPC Azerbaijan-ın regional mərhələsinə üç il ardıcıl vəsiqə qazanıb.':'Full stack developer. Completed the Full Stack program at Div Academy and qualified for the regional round of ICPC Azerbaijan three years in a row.',
'RC Code proqramlaşdırma müsabiqəsi':'RC Code programming contest','“HealthTech &amp; Future of Healthcare” Bakı İdeatonu':'“HealthTech &amp; Future of Healthcare” Baku Ideathon','İnsanyönümlü Şəhərlər Hakatonu':'Human-Centered Cities Hackathon','19 komanda arasında':'among 19 teams','40 komanda arasında':'among 40 teams','800 AZN mükafat':'prize of 800 AZN','GəncVİZYON Ideathonu':'GəncVİZYON Ideathon','Ai4Cyber hakatonu':'Ai4Cyber hackathon','Növbəti tura keçid':'Advanced to the next round',
'Əvvəlki paylaşım':'Previous post','Növbəti paylaşım':'Next post','Bağlayın':'Close',
}
# olduğu kimi qalanlar: adlar, markalar, rəqəmlər
KEEP=set('''1|3|Tahir Qubadov|Leyla Qurbanova|Okan Əliyev|Kənan Əhmədov|Abdulla Abdullazadə|Farm2Tour Hackathon|OYU Game Jam|Məhəmməd Məhərrəmli, Əşrəf Quliyev, Maysa Dəryayeva|Leyla Qurbanova, Okan Əliyev, Tahir Qubadov, Hacı Məmmədzadə, Amin Rəhimov|Şıxı İbrahimov, Ayan Əliyeva|Replit AI &amp; Dev Hackathon Baku|AZCON Future Tech|Hexra|CyberVision|ICPC Azerbaijan Qualification|Aladdin Vəlimətov, Hamza Qurbanov, Şamil Allahverənov|Kənan Əhmədov, Murad Rakhmanov, Qurban Yusubov|Luhive|luhive.com|Instagram|LinkedIn|SeaSentry|seasentry.space|Openly|openlyapply.com|DevOra|4|GameDev Bootcamp 2026|GameJam+ 2026|GambleOrDie|Ghost Mirror|pm|Soccer Packs|MegaMorph|Məhəmməd Məhərrəmli|NeecroLearn Demo Day|Wilt|Echo Frame|Tetherival|Midnight Bazar|Şıxı İbrahimov|Nihad Ağazadə|Ayxan Mahmudzadə|Amin Rəhimov|30|Digital Azerbaijan|NAIC, National Artificial Intelligence Center|Holberton School Azerbaijan|Xsolla|Binance Academy|GDG Baku, Google Developer Groups|IGDA Azerbaijan|Coders Azerbaijan|Azerbaijan Startup Community|MegaSec|RCT|BakuSec|Rəvanə Göyüşlü|oyu.edu.az|website|summary_large_image|#ffffff|width=device-width,initial-scale=1|EN|AZ|English version'''.split('|'))
M=dict(zip('yanvar fevral mart aprel may iyun iyul avqust sentyabr oktyabr noyabr dekabr'.split(),'January February March April May June July August September October November December'.split()))
miss=[]
def tr(t):
    s=t.strip()
    if not s: return t
    if s in T: e=T[s]
    elif s.replace('&nbsp;',' ') in KEEP or s.startswith('https://') : return t
    elif (m:=re.fullmatch(r'(\w+) (\d{4})',s)) and m[1] in M: e=f'{M[m[1]]} {m[2]}'
    elif m:=re.fullmatch(r'Komanda: (.+)',s): e='Team: '+m[1]; NAMES.add(m[1])
    elif m:=re.fullmatch(r'(.+) oyunundan görüntü',s): e='Screenshot of '+m[1]
    elif m:=re.fullmatch(r'(.+): oyunun səhifəsi',s): e=m[1]+': game page'
    elif s in NAMES: return t
    else: miss.append(s); return t
    return t.replace(s,e)
NAMES=set()
h=(R/'index.html').read_text(encoding='utf8')
def one(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a); h=h.replace(a,b)
one('<html lang="az">','<html lang="en">')
h,n=re.subn(r'<h1 .*?</h1>','<h1 aria-label="A startup center for student ideas">'+' '.join(f'<span><i style="--n:{i}">{w}</i></span>' for i,w in enumerate('A startup center for student ideas'.split()))+'</h1>',h,flags=re.S); assert n==1
one('<div class="lng"><b aria-current="true">AZ</b><a href="/en" hreflang="en" lang="en" aria-label="English version">EN</a></div>','<div class="lng"><a href="/" hreflang="az" lang="az" aria-label="AZ versiya">AZ</a><b aria-current="true">EN</b></div>')
one('<script src="/posts.js"></script>','<script src="/posts.js"></script>\n<script src="/posts-en.js"></script>')
one('<link rel="canonical" href="https://oyu-inkubasiya.vercel.app/">','<link rel="canonical" href="https://oyu-inkubasiya.vercel.app/en">')
H1=re.search(r'<h1 .*?</h1>',h,re.S)[0]; LG=re.search(r'<div class="lng">.*?</div>',h)[0]
h=h.replace(H1,'\x01').replace(LG,'\x02')
parts=re.split(r'(<svg.*?</svg>|<script.*?</script>|<[^>]+>)',h,flags=re.S); out=[]
for p in parts:
    if p.startswith('<svg') or p.startswith('<script'): out.append(p)
    elif p.startswith('<'):
        out.append(re.sub(r'(\b(?:alt|aria-label|placeholder|content)=")([^"]+)(")',lambda m:m[1]+tr(m[2])+m[3],p))
    else: out.append(p if '\x01' in p or '\x02' in p else tr(p))
h=''.join(out).replace('href="/telebeler"','href="/en/students"').replace('href="/nailiyyetler"','href="/en/results"').replace('href="/startaplar"','href="/en/startups"').replace('\x01',H1).replace('\x02',LG)
if miss: sys.exit('Tərcüməsi yoxdur:\n'+'\n'.join(dict.fromkeys(miss)))
(R/'en').mkdir(exist_ok=True); (R/'en/index.html').write_text(h,encoding='utf8'); print('en/index.html hazırdır')
import runpy; runpy.run_path(str(R/'tools/pages.py'))
