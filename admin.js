/* Admin area. Loaded before the student app; only defines functions. */
const ADM={
en:{admin:'Admin',login:'Admin login',claim:'Create the admin account',claimHint:'No admin account exists yet. Create the first one for this site.',name:'Name',email:'Email',password:'Password (8+ characters)',enter:'Enter',bad:'Wrong email or password.',err:'Something went wrong.',logout:'Log out',needLogin:'Sign in to the admin area.',
over:'Overview',courses:'Courses',teachers:'Teachers',students:'Students',requests:'Requests',subjects:'Subjects',settings:'Settings',teacher:'Teacher',newTeacher:'New teacher',editTeacher:'Edit teacher',tName:'Teacher name',tBio:'Short bio',tSubject:'Subject',noTeachersYet:'No teachers yet. Use the New teacher button above to add the first one.',chooseTeacher:'Teacher',ageLbl:'Age',nidLbl:'National ID',nidHidden:'Only the last digits are shown.',
students_n:'Students',courses_n:'Courses',published:'Published courses',lessons:'Lessons',questions:'Questions',enrollments:'Enrollments',attempts:'Quiz attempts',avg:'Average quiz score',pending:'Pending requests',
newCourse:'New course',editCourse:'Edit course',title:'Title',subject:'Subject',stage:'School year',level:'Level',desc:'Description',trial:'Free trial video (YouTube link)',pub:'Published',save:'Save',saved:'Saved',del:'Delete',delConfirm:'Delete this? It cannot be undone.',add:'Add',back:'Back to courses',
lessonTitle:'Lesson title',video:'Video link (YouTube)',body:'Lesson text',addLesson:'Add lesson',addQ:'Add question',question:'Question',options:'Options, one per line',correct:'Correct option number',explain:'Explanation',
student:'Student',joined:'Joined',coursesOf:'Courses',reqOf:'Requests',status:'Status',approve:'Approve',decline:'Decline',pendingS:'Pending',approved:'Approved',rejected:'Declined',all:'All',
school:'School',phone:'Phone',note:'Note',course:'Course',
subjectName:'Subject name (English)',subjectNameAr:'Subject name (Arabic)',addSubject:'Add subject',inUse:'Cannot delete: courses use this subject.',
wa:'WhatsApp number (country code, no +)',heroEnT:'Hero title (English)',heroEnS:'Hero subtitle (English)',heroArT:'Hero title (Arabic)',heroArS:'Hero subtitle (Arabic)',siteContent:'Site content',
changePw:'Change password',current:'Current password',newPw:'New password (8+ characters)',pwChanged:'Password changed.',pwBad:'Current password is wrong.',analytics:'Analytics',learners:'Learners',completions:'Completions',perLesson:'Completions per lesson',enrolledStudents:'Enrolled students',none:'Nothing here yet.',noData:'No data yet.',openSite:'Open the site'},
ar:{admin:'الإدارة',login:'دخول الإدارة',claim:'إنشاء حساب الإدارة',claimHint:'لا يوجد حساب إدارة بعد. أنشئ أول حساب إدارة للمنصة.',name:'الاسم',email:'البريد الإلكتروني',password:'كلمة المرور (٨ أحرف أو أكثر)',enter:'دخول',bad:'البريد أو كلمة المرور غير صحيحة.',err:'حدث خطأ.',logout:'خروج',needLogin:'سجّل الدخول للوحة الإدارة.',
over:'نظرة عامة',courses:'الدورات',teachers:'المدرسون',students:'الطلاب',requests:'طلبات الاشتراك',subjects:'المواد',settings:'إعدادات الموقع',teacher:'المدرس',newTeacher:'مدرس جديد',editTeacher:'تعديل المدرس',tName:'اسم المدرس',tBio:'نبذة قصيرة',tSubject:'المادة',noTeachersYet:'لا يوجد مدرسون بعد. اضغط زر «مدرس جديد» فوق لإضافة أول مدرس.',chooseTeacher:'المدرس',ageLbl:'السن',nidLbl:'الرقم القومي',nidHidden:'يظهر آخر أرقام فقط.',
students_n:'الطلاب',courses_n:'الدورات',published:'دورات منشورة',lessons:'الدروس',questions:'الأسئلة',enrollments:'اشتراكات',attempts:'محاولات الاختبار',avg:'متوسط النتيجة',pending:'طلبات قيد المراجعة',
newCourse:'دورة جديدة',editCourse:'تعديل الدورة',title:'العنوان',subject:'المادة',stage:'الصف الدراسي',level:'المستوى',desc:'الوصف',trial:'فيديو تجريبي مجاني (رابط يوتيوب)',pub:'منشورة',save:'حفظ',saved:'تم الحفظ',del:'حذف',delConfirm:'تأكيد الحذف؟ لا يمكن الرجوع.',add:'إضافة',back:'رجوع للدورات',
lessonTitle:'عنوان الدرس',video:'رابط الفيديو (يوتيوب)',body:'نص الدرس',addLesson:'إضافة درس',addQ:'إضافة سؤال',question:'السؤال',options:'الاختيارات، كل اختيار في سطر',correct:'رقم الاختيار الصحيح',explain:'الشرح',
student:'الطالب',joined:'تاريخ التسجيل',coursesOf:'الدورات',reqOf:'الطلبات',status:'الحالة',approve:'قبول',decline:'رفض',pendingS:'قيد المراجعة',approved:'مقبول',rejected:'مرفوض',all:'الكل',
school:'المدرسة',phone:'الموبايل',note:'ملاحظة',course:'الدورة',
subjectName:'اسم المادة بالإنجليزي',subjectNameAr:'اسم المادة بالعربي',addSubject:'إضافة مادة',inUse:'لا يمكن الحذف: توجد دورات تستخدم هذه المادة.',
wa:'رقم واتساب (بكود الدولة بدون +)',heroEnT:'عنوان الصفحة الرئيسية (إنجليزي)',heroEnS:'الوصف (إنجليزي)',heroArT:'عنوان الصفحة الرئيسية (عربي)',heroArS:'الوصف (عربي)',siteContent:'محتوى الموقع',
changePw:'تغيير كلمة المرور',current:'كلمة المرور الحالية',newPw:'كلمة المرور الجديدة (٨ أحرف أو أكثر)',pwChanged:'تم تغيير كلمة المرور.',pwBad:'كلمة المرور الحالية غير صحيحة.',analytics:'التحليلات',learners:'الطلاب',completions:'مرات الإكمال',perLesson:'مرات الإكمال لكل درس',enrolledStudents:'الطلاب المشتركون',none:'لا يوجد شيء بعد.',noData:'لا توجد بيانات بعد.',openSite:'افتح الموقع'}
};
let atok=localStorage.atok||'';
let A={tab:'teachers',cid:null,tpage:null,sid:null,qfilter:'',thread:null};
const ADMX={
en:{open:'Open',sRequests:'Subscription requests',sCourses:'Subscribed courses',watched:'watched',watchedL:'watched',notWatched:'not watched',views:'views',noCourses:'Not subscribed to any course yet.'},
ar:{open:'فتح',sRequests:'طلبات الاشتراك',sCourses:'الدورات المشترك فيها',watched:'تمت مشاهدتها',watchedL:'اتشاهد',notWatched:'لم تُشاهد',views:'مشاهدة',noCourses:'مش مشترك في أي دورة لحد الآن.'},
fr:{open:'Ouvrir',sRequests:'Demandes d abonnement',sCourses:'Cours suivis',watched:'vus',watchedL:'vu',notWatched:'non vu',views:'vues',noCourses:'Aucun cours suivi pour le moment.'},
es:{open:'Abrir',sRequests:'Solicitudes de suscripción',sCourses:'Cursos suscritos',watched:'vistos',watchedL:'visto',notWatched:'no visto',views:'vistas',noCourses:'Todavía no está suscrito a ningún curso.'}};
for(const k in ADMX)Object.assign(ADM[k]=ADM[k]||{},ADMX[k]);
const ADMX2={en:{track:'Track',trackSci:'Scientific',trackLit:'Literary',branch:'Branch',branchSci:'Science',branchMath:'Mathematics'},
ar:{track:'المسار',trackSci:'علمي',trackLit:'أدبي',branch:'الفرع',branchSci:'علمي علوم',branchMath:'علمي رياضة'},
fr:{track:'Filière',trackSci:'Scientifique',trackLit:'Littéraire',branch:'Branche',branchSci:'Sciences',branchMath:'Mathématiques'},
es:{track:'Rama',trackSci:'Científico',trackLit:'Literario',branch:'Rama',branchSci:'Ciencias',branchMath:'Matemáticas'}};
for(const k in ADMX2)Object.assign(ADM[k]=ADM[k]||{},ADMX2[k]);
const aesc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ta=k=>{const d=ADM[L]||ADM.en;return d[k]??ADM.en[k]??k};
const ADM2={
en:{emptyCoursesT:'No courses yet',emptyCoursesH:'Use the New course button above to create the first one.',emptyStudentsT:'No students yet',emptyStudentsH:'Students register on the site and appear here.',emptyRequestsT:'No subscription requests yet',emptyRequestsH:'A request appears here as soon as a student sends one from a course page.'},
ar:{emptyCoursesT:'لا توجد دورات بعد',emptyCoursesH:'اضغط زر «دورة جديدة» فوق لإنشاء أول دورة.',emptyStudentsT:'لا يوجد طلاب بعد',emptyStudentsH:'الطلاب بيسجلوا من الموقع وبيظهروا هنا.',emptyRequestsT:'لا توجد طلبات اشتراك بعد',emptyRequestsH:'الطلب بيوصل هنا أول ما طالب يبعته من صفحة الدورة.'},
fr:{emptyCoursesT:'Pas encore de cours',emptyCoursesH:'Utilisez le bouton Nouveau cours ci-dessus pour créer le premier.',emptyStudentsT:'Pas encore d élèves',emptyStudentsH:'Les élèves s inscrivent sur le site et apparaissent ici.',emptyRequestsT:'Pas encore de demandes',emptyRequestsH:'Une demande apparaît ici dès qu un élève en envoie une depuis un cours.'},
es:{emptyCoursesT:'Aún no hay cursos',emptyCoursesH:'Usa el botón Nuevo curso de arriba para crear el primero.',emptyStudentsT:'Aún no hay estudiantes',emptyStudentsH:'Los estudiantes se registran en el sitio y aparecen aquí.',emptyRequestsT:'Aún no hay solicitudes',emptyRequestsH:'Una solicitud aparece aquí en cuanto un estudiante envía una desde un curso.'}};Object.keys(ADM2).forEach(k=>{if(ADM[k])Object.assign(ADM[k],ADM2[k])});
const ADM3={
en:{edit:'Edit',addVideo:'Add video',videos:'Videos',noVideos:'No videos in this course yet.',noVideo:'No video link yet',noCoursesT:'No courses for this teacher yet',noCoursesH:'Add a course first, then add videos inside it.',noBio:'No bio yet',freeBadge:'Free',open:'Open'},
ar:{edit:'تعديل',addVideo:'إضافة فيديو',videos:'الفيديوهات',noVideos:'مفيش فيديوهات في الدورة دي لسه.',noVideo:'مفيش رابط فيديو لسه',noCoursesT:'لسه مفيش دورات للمدرس ده',noCoursesH:'أضف دورة الأول، وبعدها ضيف فيها الفيديوهات.',noBio:'مفيش نبذة لسه',freeBadge:'مجاني',open:'افتح'},
fr:{edit:'Modifier',addVideo:'Ajouter une vidéo',videos:'Vidéos',noVideos:'Pas encore de vidéos dans ce cours.',noVideo:'Pas encore de lien',noCoursesT:'Pas encore de cours pour ce professeur',noCoursesH:'Ajoutez un cours, puis ses vidéos.',noBio:'Pas encore de présentation',freeBadge:'Gratuit',open:'Ouvrir'},
es:{edit:'Editar',addVideo:'Añadir vídeo',videos:'Vídeos',noVideos:'Aún no hay vídeos en este curso.',noVideo:'Aún sin enlace de vídeo',noCoursesT:'Aún no hay cursos de este profesor',noCoursesH:'Añade un curso y luego sus vídeos.',noBio:'Aún sin presentación',freeBadge:'Gratis',open:'Abrir'}};Object.keys(ADM3).forEach(k=>{if(ADM[k])Object.assign(ADM[k],ADM3[k])});
const ADM4={
en:{qaTab:'Questions',msgsTab:'Messages',answered:'Answered',unanswered:'Waiting',answerLbl:'Your answer',sendAnswer:'Send answer',noQA:'No questions yet',noQAH:'Student questions on lessons appear here.',noMsgs:'No messages yet',noMsgsH:'Messages students send from their Messages page appear here.',send:'Send',answer:'Answer',threadFor:'Conversation with'},
ar:{qaTab:'أسئلة الطلاب',msgsTab:'الرسائل',answered:'تم الرد',unanswered:'بدون رد',answerLbl:'ردك',sendAnswer:'ابعت الرد',noQA:'لا توجد أسئلة بعد',noQAH:'أسئلة الطلاب على الدروس بتظهر هنا.',noMsgs:'لا توجد رسائل بعد',noMsgsH:'رسائل الطلاب من صفحة الرسائل بتظهر هنا.',send:'إرسال',answer:'الرد',threadFor:'محادثة مع'}};Object.keys(ADM4).forEach(k=>{if(ADM[k])Object.assign(ADM[k],ADM4[k])});
const aemp=(t1,h)=>`<div class="card emp"><b dir="auto">${aesc(t1)}</b><p class="mut" dir="auto">${aesc(h)}</p></div>`;
const aapi=async(p,o={})=>{const r=await fetch('/api/'+p,{method:o.body?'POST':'GET',headers:{'content-type':'application/json',...(atok?{authorization:'Bearer '+atok}:{})},body:o.body?JSON.stringify(o.body):undefined});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'err'),{code:j.error});return j};
const subjLbl=s=>{const x=SUBJ.find(y=>y.slug===s);return x?(L==='ar'&&x.name_ar?x.name_ar:x.name):s};
const aLOC=()=>L==='ar'?'ar-EG-u-nu-latn':L;
const adate=d=>new Date(d).toLocaleDateString(aLOC(),{day:'numeric',month:'short',year:'numeric',timeZone:'Africa/Cairo'});
const adtfmt=d=>new Date(d).toLocaleString(aLOC(),{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Africa/Cairo'});
const aopts=(list,sel)=>list.map(x=>`<option value="${aesc(x[0])}" ${sel===x[0]?'selected':''}>${aesc(x[1])}</option>`).join('');
async function adminBoot(){
 document.documentElement.dir=t('dir');
 const hdr=document.getElementById('hdr');if(hdr)hdr.style.display='none';
 const ft=document.getElementById('foot');if(ft)ft.style.display='none';
 try{SET=await aapi('settings');SUBJ=await aapi('subjects')}catch(e){SUBJ=SUBJ||[]}
 if(!atok)return adminLogin();
 try{await adminHome()}catch(e){atok='';localStorage.atok='';return adminLogin()}
}
async function adminLogin(msg){
 let st={hasAdmin:true};
 try{const r=await fetch('/api/admin/state');st=await r.json()}catch(e){}
 const claim=!st.hasAdmin;
 document.getElementById('app').innerHTML=`<div class="card" style="max-width:440px;margin:40px auto"><div class="logo" style="margin-bottom:16px"><i></i><span>Lumina · ${ta('admin')}</span></div>
 <h2 style="margin-top:0">${claim?ta('claim'):ta('login')}</h2>${claim?`<p class="mut" style="margin-top:0">${ta('claimHint')}</p>`:''}
 ${claim?`<label>${ta('name')}</label><input id="an">`:''}<label>${ta('email')}</label><input id="ae" type="email" autocomplete="username"><label>${ta('password')}</label><input id="ap" type="password" autocomplete="current-password"><div class="err" id="aerr">${msg?aesc(msg):''}</div><button class="btn p" id="ago" style="width:100%">${claim?ta('claim'):ta('enter')}</button><p style="margin-bottom:0"><a class="mut" href="/">← ${ta('openSite')}</a></p></div>`;
 document.getElementById('ago').onclick=async()=>{
  try{
   const r=claim?await aapi('admin/claim',{body:{name:document.getElementById('an').value,email:document.getElementById('ae').value,password:document.getElementById('ap').value}})
                 :await aapi('login',{body:{email:document.getElementById('ae').value,password:document.getElementById('ap').value}});
   if(r.user.role!=='admin')return document.getElementById('aerr').textContent=ta('bad');
   atok=r.token;localStorage.atok=atok;await adminHome();
  }catch(e){document.getElementById('aerr').textContent=e.code==='bad'?ta('bad'):ta('err')}
 };
}
async function adminHome(){
 const [sum,sbs]=await Promise.all([aapi('admin/summary'),aapi('admin/subjects')]);
 SUBJ=sbs||[];
 const tabs=[['teachers',ta('teachers')],['qa',ta('qaTab')],['msgs',ta('msgsTab')],['courses',ta('courses')],['over',ta('over')],['students',ta('students')],['requests',ta('requests')],['subjects',ta('subjects')],['settings',ta('settings')]];
 document.getElementById('app').innerHTML=`<div class="admhead"><div class="bar"><div class="logo"><i></i><span>Lumina · ${ta('admin')}</span></div><nav>${tabs.map(([k,l])=>`<a href="#" data-tab="${k}" class="${A.tab===k?'on':''}">${l}</a>`).join('')}</nav><select id="alang" class="btn">${Object.keys(I18N).map(k=>`<option value="${k}" ${L===k?'selected':''}>${I18N[k].name}</option>`).join('')}</select><button class="btn sm" id="aout">${ta('logout')}</button></div></div><div id="panel"></div>`;
 document.getElementById('alang').onchange=e=>{localStorage.lang=e.target.value;L=e.target.value;adminHome()};
 document.getElementById('aout').onclick=async()=>{try{await aapi('logout',{body:{}})}catch(e){}atok='';localStorage.atok='';adminLogin()};
 document.querySelectorAll('[data-tab]').forEach(a=>a.onclick=e=>{e.preventDefault();A.tab=a.dataset.tab;A.cid=null;A.tpage=null;A.sid=null;A.thread=null;adminHome()});
 const p=document.getElementById('panel');
 if(A.tab==='over')p.innerHTML=admOverview(sum);
 else if(A.tab==='courses')p.innerHTML=A.cid?await admCourse(A.cid):await admCourses();
 else if(A.tab==='teachers')p.innerHTML=A.tpage?await admTeacherPage(A.tpage):await admTeachers();
 else if(A.tab==='qa')p.innerHTML=await admQA();
 else if(A.tab==='msgs')p.innerHTML=A.thread?await admThread(A.thread):await admThreads();
 else if(A.tab==='students')p.innerHTML=A.sid?await admStudent(A.sid):await admStudents();
 else if(A.tab==='requests')p.innerHTML=await admRequests();
 else if(A.tab==='subjects')p.innerHTML=admSubjects();
 else p.innerHTML=await admSettings();
 wirePanel();
}
function admOverview(sum){
 const T=sum.totals||{};
 const kp=[['students_n',T.students],['courses_n',T.courses],['published',T.published],['lessons',T.lessons],['enrollments',T.enrollments],['attempts',T.attempts],['avg',T.avg_score!=null?T.avg_score+'%':'–'],['pending',T.pending]];
 const reqs=(sum.recent||[]).map(r=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(r.name)}</b> <span class="mut" dir="ltr">${aesc(r.email)}</span></div><span class="tag ${r.status==='approved'?'ok':r.status==='rejected'?'no':'d'}">${r.status==='pending'?ta('pendingS'):r.status==='approved'?ta('approved'):ta('rejected')}</span></div><div class="mut" style="margin-top:4px">${aesc(r.course||'')} · ${aesc((t('stage')||{})[r.stage]||r.stage)}${r.school?' · '+aesc(r.school):''}${r.phone?' · '+aesc(r.phone):''} · ${adate(r.created_at)}</div>${r.status==='pending'?`<div class="row" style="margin-top:8px"><button class="btn p sm" data-ok="${r.id}">${ta('approve')}</button><button class="btn sm" data-no="${r.id}">${ta('decline')}</button></div>`:''}</div>`).join('');
 return `<div class="stats kpi">${kp.map(([k,v])=>`<div class="stat"><b>${v??0}</b><span class="mut">${ta(k)}</span></div>`).join('')}</div><h2>${ta('requests')}</h2><div class="card">${reqs||`<p class="mut">${ta('none')}</p>`}</div>`;
}
async function admCourses(){
 const cs=await aapi('admin/courses');
 const rows=cs.map(c=>`<div class="trow" data-cedit="${c.id}"><div><b dir="auto">${aesc(c.title)}</b><div class="mut">${aesc((t('stage')||{})[c.stage]||'')} · ${c.published?`<span class="tag">${ta('pub')}</span>`:`<span class="tag d">${t('draft')}</span>`}</div></div><div data-l="${ta('lessons')}">${c.lessons}</div><div data-l="${ta('questions')}">${c.questions}</div><div data-l="${ta('learners')}">${c.learners}</div><div class="mut" data-l="${ta('subject')}">${aesc(c.subject)}</div></div>`).join('');
 return `<div class="row" style="justify-content:space-between"><h2 style="margin-top:6px">${ta('courses')}</h2><button class="btn p" id="cnew">+ ${ta('newCourse')}</button></div>
 <div class="card"><div class="trow th"><span>${ta('title')}</span><span>${ta('lessons')}</span><span>${ta('questions')}</span><span>${ta('learners')}</span><span>${ta('subject')}</span></div>${rows||aemp(ta('emptyCoursesT'),ta('emptyCoursesH'))}</div>
 <div id="cform"></div>`;
}
async function admCourse(id){
 const d=await aapi('admin/courses/'+id),c=d.course;
 const TL=await aapi('admin/teachers').catch(()=>[]);
 const bars=(d.bars||[]).map(b=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span dir="auto">${aesc(b.title)}</span><span class="mut">${b.done}</span></div><div class="prog"><i style="width:${Math.min(100,b.done*20)}%"></i></div></div>`).join('');
 const ls=(d.lessons||[]).map(l=>`<div class="card" data-lid="${l.id}" style="margin-bottom:10px"><label>${ta('lessonTitle')}</label><input class="lt" value="${aesc(l.title)}"><label>${ta('video')}</label><input class="lv" value="${aesc(l.video_url)}"><label>${ta('body')}</label><textarea class="lb">${aesc(l.body)}</textarea><div class="row"><button class="btn p sm" data-lsave="${l.id}">${ta('save')}</button><button class="btn d sm" data-ldel="${l.id}">${ta('del')}</button><span class="mut"></span></div></div>`).join('');
 const qs=(d.questions||[]).map(q=>`<div class="card" style="margin-bottom:10px"><b dir="auto">${aesc(q.q)}</b><div class="mut" style="margin-top:4px">${q.options.map((o,j)=>`${j+1}. ${aesc(o)}`).join(' · ')}</div><div class="mut">${ta('correct')}: ${q.correct+1}${q.explain?' · '+aesc(q.explain):''}</div><button class="btn d sm" style="margin-top:8px" data-qdel="${q.id}">${ta('del')}</button></div>`).join('');
 const st=d.stat||{};
 return `<a href="#" data-tab="courses">← ${ta('back')}</a>
 <div class="card" style="margin-top:10px"><h2 style="margin-top:0">${ta('editCourse')}</h2>
 <label>${ta('title')}</label><input id="ct" value="${aesc(c.title)}">
 <label>${ta('chooseTeacher')}</label><select id="cth"><option value="0">—</option>${TL.map(t=>`<option value="${t.id}" ${c.teacher===t.id?'selected':''}>${aesc(t.name)} — ${aesc(subjLbl(t.subject))}</option>`).join('')}</select>
 <div class="row"><div style="flex:1;min-width:140px"><label>${ta('subject')}</label><select id="cs">${aopts(SUBJ.map(x=>[x.slug,(L==='ar'&&x.name_ar?x.name_ar:x.name)]),c.subject)}</select></div>
 <div style="flex:1;min-width:140px"><label>${ta('stage')}</label><select id="cst">${aopts(STAGES.map(s=>[s,t('stage')[s]]),c.stage)}</select></div>
 <div style="flex:1;min-width:140px"><label>${ta('level')}</label><select id="cl">${aopts(LEVELS.map(s=>[s,t('lv')[s]]),c.level)}</select></div></div>
 <label>${ta('desc')}</label><textarea id="cd">${aesc(c.description)}</textarea>
 <label>${ta('trial')}</label><input id="cv" value="${aesc(c.trial_video)}" placeholder="https://www.youtube.com/watch?v=...">
 <label style="display:block;margin-top:8px"><input type="checkbox" id="cp" ${c.published?'checked':''} style="width:auto;margin-inline-end:6px">${ta('pub')}</label>
 <div class="row" style="margin-top:12px"><button class="btn p" id="csave">${ta('save')}</button><button class="btn d" id="cdel">${ta('del')}</button><span class="mut" id="cok"></span></div></div>
 <h2>${ta('analytics')}</h2><div class="card"><div class="stats"><div class="stat"><b>${st.learners||0}</b><span class="mut">${ta('learners')}</span></div><div class="stat"><b>${st.completions||0}</b><span class="mut">${ta('completions')}</span></div><div class="stat"><b>${st.attempts||0}</b><span class="mut">${ta('attempts')}</span></div><div class="stat"><b>${st.avg_score!=null?st.avg_score+'%':'–'}</b><span class="mut">${ta('avg')}</span></div></div>${bars?`<h3 class="sub">${ta('perLesson')}</h3>${bars}`:''}${(d.learners||[]).length?`<h3 class="sub">${ta('enrolledStudents')}</h3>${d.learners.map(x=>`<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding:8px 0"><span dir="auto">${aesc(x.name)}</span><span class="mut" dir="ltr">${aesc(x.email)}</span></div>`).join('')}`:''}</div>
 <h2>${ta('lessons')} (${(d.lessons||[]).length})</h2>${ls||`<p class="mut">${ta('none')}</p>`}
 <div class="card" id="newlesson"><b>${ta('addLesson')}</b><label>${ta('lessonTitle')}</label><input id="nl_t"><label>${ta('video')}</label><input id="nl_v"><label>${ta('body')}</label><textarea id="nl_b"></textarea><div class="err" id="nl_e"></div><button class="btn p" id="nl_add">${ta('add')}</button></div>
 <h2>${ta('questions')} (${(d.questions||[]).length})</h2>${qs||`<p class="mut">${ta('none')}</p>`}
 <div class="card"><b>${ta('addQ')}</b><label>${ta('question')}</label><input id="nq_q"><label>${ta('options')}</label><textarea id="nq_o"></textarea><label>${ta('correct')}</label><input id="nq_c" type="number" min="1"><label>${ta('explain')}</label><input id="nq_e"><div class="err" id="nq_err"></div><button class="btn p" id="nq_add">${ta('add')}</button></div>`;
}
async function admTeachers(){
 const xs=await aapi('admin/teachers');window.__T=xs;
 const rows=xs.map(t=>`<div class="trow" data-topen="${t.id}"><div><b dir="auto">${aesc(t.name)}</b> <div class="mut" dir="auto">${aesc(t.bio||'')}</div></div><div class="mut" dir="auto" data-l="${ta('subject')}">${aesc(subjLbl(t.subject))}</div><div data-l="${ta('courses_n')}">${t.courses}</div><div data-l="${ta('lessons')}"><b>${t.lessons||0}</b></div><div class="mut" style="text-align:end">${ta('open')} ›</div></div>`).join('');
 return `<div class="row" style="justify-content:space-between"><h2 style="margin-top:6px">${ta('teachers')} (${xs.length})</h2><button class="btn p" id="tnew">+ ${ta('newTeacher')}</button></div>
 <div class="card"><div class="trow th"><span>${ta('tName')}</span><span>${ta('tSubject')}</span><span>${ta('courses_n')}</span><span>${ta('videos')}</span><span></span></div>${rows||`<p class="mut">${ta('noTeachersYet')}</p>`}</div>
 <div id="tform"></div>`;
}
async function admTeacherPage(id){
 const d=await aapi('admin/teacher/'+id);window.__T=[d.teacher];
 const tc=d.teacher;const by={};(d.lessons||[]).forEach(l=>{(by[l.course_id]=by[l.course_id]||[]).push(l)});
 const cs=(d.courses||[]).map(c=>{
  const ls=(by[c.id]||[]).map(l=>`<div class="lrow" data-lid="${l.id}"><div style="flex:1;min-width:200px"><b dir="auto">${aesc(l.title)}</b> ${l.free?`<span class="tag d">${ta('freeBadge')}</span>`:''}<div class="mut" dir="ltr" style="word-break:break-all">${l.video_url?aesc(l.video_url):ta('noVideo')}</div>
   <div class="ledit" hidden><label>${ta('lessonTitle')}</label><input class="lt" value="${aesc(l.title)}"><label>${ta('video')}</label><input class="lv" dir="ltr" value="${aesc(l.video_url)}"><label>${ta('body')}</label><textarea class="lb">${aesc(l.body)}</textarea><label style="display:block;margin-top:8px"><input type="checkbox" class="lf" ${l.free?'checked':''} style="width:auto;margin-inline-end:6px">${ta('freeBadge')}</label><div class="row" style="margin-top:8px"><button class="btn p sm" data-lsave2="${l.id}">${ta('save')}</button><span class="mut"></span></div></div></div>
   <div class="row" style="gap:6px"><button class="btn sm" data-ltoggle="${l.id}">${ta('edit')}</button><button class="btn d sm" data-ldel="${l.id}">${ta('del')}</button></div></div>`).join('');
  return `<div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between;gap:8px"><div><b dir="auto" style="font-size:16px">${aesc(c.title)}</b> <span class="tag">${aesc((t('stage')||{})[c.stage]||'')}</span> <span class="tag">${aesc((t('lv')||{})[c.level]||'')}</span> ${c.published?`<span class="tag ok">${ta('pub')}</span>`:`<span class="tag d">${t('draft')}</span>`}</div><button class="btn sm" data-cedit="${c.id}">${ta('editCourse')}</button></div>
   <div class="mut" style="margin:6px 0 10px">${ta('videos')}: ${c.lessons}${c.questions?' · '+ta('questions')+': '+c.questions:''}${c.learners?' · '+ta('learners')+': '+c.learners:''}</div>
   ${ls?`<div>${ls}</div>`:`<p class="mut">${ta('noVideos')}</p>`}
   <div class="addv"><b>${ta('addVideo')}</b><div class="row"><div style="flex:1;min-width:160px"><label>${ta('lessonTitle')}</label><input class="nv_t"></div><div style="flex:2;min-width:220px"><label>${ta('video')}</label><input class="nv_v" dir="ltr" placeholder="https://..."></div></div><label style="display:block;margin-top:8px"><input type="checkbox" class="nv_f" style="width:auto;margin-inline-end:6px">${ta('freeBadge')}</label><div class="err" id="nv_e"></div><button class="btn p sm" data-vadd="${c.id}" style="margin-top:8px">${ta('addVideo')}</button></div></div>`;
 }).join('');
 return `<a href="#" data-tback="1">← ${ta('teachers')}</a>
 <div class="card" style="margin-top:10px"><div class="row" style="justify-content:space-between;gap:10px"><div class="row" style="gap:12px"><div class="av" style="background:linear-gradient(135deg,var(--p),var(--p2))">${aesc(String(tc.name||'').replace(/^أ\.\s*/,'').trim().slice(0,1))}</div><div><h1 style="margin:0;font-size:22px" dir="auto">${aesc(tc.name)}</h1><div class="mut">${aesc(subjLbl(tc.subject))}</div></div></div><button class="btn sm" data-tedit="${tc.id}">${ta('editTeacher')}</button></div>
  <p class="mut" dir="auto" style="margin:10px 0 0">${aesc(tc.bio||ta('noBio'))}</p></div>
 <div class="row" style="justify-content:space-between;margin-top:16px"><h2 style="margin:0">${ta('courses')} (${(d.courses||[]).length})</h2><button class="btn p" data-cnew2="1">+ ${ta('newCourse')}</button></div>
 ${cs||aemp(ta('noCoursesT'),ta('noCoursesH'))}
 <div id="cform"></div><div id="tform"></div>`;
}
async function admQA(){
 const open=(A.qfilter||'')!=='all';
 const xs=await aapi('admin/qa'+(open?'?filter=open':''));
 const rows=xs.map(q=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(q.name)}</b> <span class="mut" dir="ltr">${aesc(q.email)}</span></div><span class="tag ${q.answer?'ok':'d'}">${q.answer?ta('answered'):ta('unanswered')}</span></div><div class="mut" style="margin-top:4px">${aesc(q.lesson||'')} · ${adate(q.created_at)}</div><div style="margin-top:6px" dir="auto">${aesc(q.body)}</div>${q.answer?`<div class="qans" dir="auto" style="margin-top:8px"><b class="mut">${ta('answerLbl')}:</b> ${aesc(q.answer)}</div>`:`<div style="margin-top:8px"><textarea data-qat="${q.id}" rows="2"></textarea><div class="row" style="margin-top:6px"><button class="btn p sm" data-qans="${q.id}">${ta('sendAnswer')}</button><span class="mut"></span></div></div>`}</div>`).join('');
 return `<h2 style="margin-top:6px">${ta('qaTab')} (${xs.length})</h2><div class="chips"><span class="chip ${(A.qfilter||'')!=='all'?'on':''}" data-qf="">${ta('unanswered')}</span><span class="chip ${A.qfilter==='all'?'on':''}" data-qf="all">${ta('all')}</span></div><div class="card">${rows||aemp(ta('noQA'),ta('noQAH'))}</div>`;
}
async function admThreads(){
 const xs=await aapi('admin/threads');window.__TH=xs;
 const rows=xs.map(t=>`<div class="trow" data-tmsg="${t.id}" style="grid-template-columns:1.5fr 1.7fr .5fr .7fr"><div><b dir="auto">${aesc(t.name)}</b><div class="mut" dir="ltr">${aesc(t.email)}</div></div><div class="mut" dir="auto">${aesc(String(t.last||'').slice(0,80))}</div><div>${t.unread?`<span class="tag d">${t.unread}</span>`:''}</div><div class="mut">${t.last_at?adate(t.last_at):''}</div></div>`).join('');
 return `<h2 style="margin-top:6px">${ta('msgsTab')} (${xs.length})</h2><div class="card">${rows||aemp(ta('noMsgs'),ta('noMsgsH'))}</div>`;
}
async function admThread(uid){
 const xs=await aapi('admin/thread/'+uid);
 const u=(window.__TH||[]).find(x=>x.id===uid)||{};
 const rows=xs.map(m=>`<div class="bub ${m.from_admin?'s':'a'}"><div dir="auto">${aesc(m.body)}</div><div class="mut" style="font-size:11px">${adtfmt(m.created_at)}</div></div>`).join('');
 return `<a href="#" data-tback2="1">← ${ta('msgsTab')}</a><h2 style="margin-top:10px">${aesc(u.name||'')} <span class="mut" dir="ltr">${aesc(u.email||'')}</span></h2><div class="card">${rows||`<p class="mut">${ta('none')}</p>`}</div><div class="card" style="margin-top:12px"><textarea id="mt2" rows="3"></textarea><div class="err" id="mte"></div><button class="btn p" id="msend2">${ta('send')}</button></div>`;
}
async function admStudents(){
 const xs=await aapi('admin/students');
 const rows=xs.map(s=>`<div class="trow" data-sdet="${s.id}" style="cursor:pointer"><div><b dir="auto">${aesc(s.name)}</b><div class="mut" dir="ltr">${aesc(s.email)}</div></div><div class="mut" dir="auto" data-l="${ta('sCourses')}">${s.course_titles?aesc(s.course_titles):'–'}</div><div data-l="${ta('sRequests')}">${s.pending||0}</div><div class="mut">${adate(s.created_at)}</div><div><button class="btn sm" data-sopen="${s.id}">${ta('open')}</button> <button class="btn d sm" data-sdel="${s.id}">${ta('del')}</button></div></div>`).join('');
 return `<h2 style="margin-top:6px">${ta('students')} (${xs.length})</h2><div class="card"><div class="trow th"><span>${ta('student')}</span><span>${ta('coursesOf')}</span><span>${ta('pending')}</span><span>${ta('joined')}</span><span></span></div>${rows||aemp(ta('emptyStudentsT'),ta('emptyStudentsH'))}</div>`;
}
async function admStudent(id){
 const d=await aapi('admin/students/'+id);const s=d.student;
 const subs=(d.subs||[]).map(r=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(r.course||'–')}</b> <span class="tag ${r.status==='approved'?'ok':r.status==='rejected'?'no':'d'}">${r.status==='pending'?ta('pendingS'):r.status==='approved'?ta('approved'):ta('rejected')}</span></div><div class="mut">${adate(r.created_at)}</div></div><div class="mut" style="margin-top:4px">${ta('stage')}: ${aesc((t('stage')||{})[r.stage]||r.stage||'–')}${r.school?' · '+ta('school')+': '+aesc(r.school):''}${r.phone?' · '+ta('phone')+': '+aesc(r.phone):''}${r.age?' · '+ta('ageLbl')+': '+r.age:''}${r.nid?' · '+ta('nidLbl')+': '+aesc(r.nid):''}</div></div>`).join('');
 const courses=(d.courses||[]).map(c=>`<div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between"><b dir="auto">${aesc(c.title)}</b><span class="mut">${c.watched}/${c.total} ${ta('watched')}</span></div><div style="margin-top:8px">${c.lessons.length?c.lessons.map(l=>`<div class="trow" style="grid-template-columns:1fr auto"><div dir="auto">${aesc(l.title)}</div><div><span class="tag ${l.watched?'ok':'d'}">${l.watched?ta('watchedL'):ta('notWatched')}</span>${l.views?`<span class="mut" style="margin-inline-start:8px">${l.views} ${ta('views')}</span>`:''}</div></div>`).join(''):`<p class="mut">${ta('none')}</p>`}</div></div>`).join('');
 return `<a href="#" data-sback="1">← ${ta('students')}</a>
 <h2 style="margin-top:10px" dir="auto">${aesc(s.name)}</h2>
 <div class="card"><div class="mut">${ta('email')}</div><div dir="ltr">${aesc(s.email)}</div><div class="mut" style="margin-top:8px">${ta('joined')}</div><div>${adate(s.created_at)}</div></div>
 <h2 style="margin-top:14px">${ta('sRequests')}</h2><div class="card">${subs||`<p class="mut">${ta('none')}</p>`}</div>
 <h2 style="margin-top:14px">${ta('sCourses')}</h2>${courses||`<div class="card"><p class="mut">${ta('noCourses')}</p></div>`}`;
}
async function admRequests(){
 const xs=await aapi('admin/subs'+(A.rfilter?'?status='+A.rfilter:''));
 const rows=xs.map(r=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(r.name)}</b> <span class="mut" dir="ltr">${aesc(r.email)}</span></div><span class="tag ${r.status==='approved'?'ok':r.status==='rejected'?'no':'d'}">${r.status==='pending'?ta('pendingS'):r.status==='approved'?ta('approved'):ta('rejected')}</span></div><div class="mut" style="margin-top:4px">${aesc(r.course||'')} · ${aesc((t('stage')||{})[r.stage]||r.stage)}${r.school?' · '+aesc(r.school):''}${r.phone?' · '+aesc(r.phone):''}${r.age?' · '+ta('ageLbl')+': '+r.age:''}${r.nid?' · '+ta('nidLbl')+': '+aesc(r.nid):''}${r.note?' · '+aesc(r.note):''} · ${adate(r.created_at)}</div>${r.status==='pending'?`<div class="row" style="margin-top:8px"><button class="btn p sm" data-ok="${r.id}">${ta('approve')}</button><button class="btn sm" data-no="${r.id}">${ta('decline')}</button></div>`:''}</div>`).join('');
 const f=[['',ta('all')],['pending',ta('pendingS')],['approved',ta('approved')],['rejected',ta('rejected')]];
 return `<h2 style="margin-top:6px">${ta('requests')}</h2><div class="chips">${f.map(([k,l])=>`<span class="chip ${(A.rfilter||'')===k?'on':''}" data-rf="${k}">${l}</span>`).join('')}</div><div class="card">${rows||aemp(ta('emptyRequestsT'),ta('emptyRequestsH'))}</div>`;
}
function admSubjects(){
 const trk=s=>(s.track||'sci')==='lit'?ta('trackLit'):ta('trackSci')+' · '+((s.branch||'sci_sci')==='sci_math'?ta('branchMath'):ta('branchSci'));
 const rows=SUBJ.map(s=>`<div class="trow sj"><div><b dir="auto">${aesc(s.name)}</b> <span class="mut" dir="auto">${aesc(s.name_ar||'')}</span><div class="mut" dir="ltr">${aesc(s.slug)} · ${s.courses} ${ta('courses_n')}</div></div><div data-l="${ta('track')}"><select data-strk="${s.id}"><option value="sci"${(s.track||'sci')==='sci'?' selected':''}>${ta('trackSci')}</option><option value="lit"${s.track==='lit'?' selected':''}>${ta('trackLit')}</option></select></div><div class="mut" dir="auto" data-l="${ta('branch')}">${(s.track||'sci')==='lit'?'—':`<select data-sbrn="${s.id}"><option value="sci_sci"${(s.branch||'sci_sci')==='sci_sci'?' selected':''}>${ta('branchSci')}</option><option value="sci_math"${s.branch==='sci_math'?' selected':''}>${ta('branchMath')}</option></select>`}</div><div><button class="btn d sm" data-subdel="${s.id}">${ta('del')}</button></div></div>`).join('');
 return `<h2 style="margin-top:6px">${ta('subjects')}</h2><div class="card"><div class="trow sj th"><span>${ta('subject')}</span><span>${ta('track')}</span><span>${ta('branch')}</span><span></span></div>${rows||`<p class="mut">${ta('none')}</p>`}</div>
 <div class="card" style="margin-top:14px"><b>${ta('addSubject')}</b><div class="row"><div style="flex:1;min-width:160px"><label>${ta('subjectName')}</label><input id="sb_n"></div><div style="flex:1;min-width:160px"><label>${ta('subjectNameAr')}</label><input id="sb_a"></div></div><div class="row"><div style="flex:1;min-width:160px"><label>${ta('track')}</label><select id="sb_t"><option value="sci">${ta('trackSci')}</option><option value="lit">${ta('trackLit')}</option></select></div><div style="flex:1;min-width:160px"><label>${ta('branch')}</label><select id="sb_b"><option value="sci_sci">${ta('branchSci')}</option><option value="sci_math">${ta('branchMath')}</option></select></div></div><div class="err" id="sb_e"></div><button class="btn p" id="sb_add">${ta('add')}</button></div>`;
}
async function admSettings(){
 const s=await aapi('admin/settings');
 return `<h2 style="margin-top:6px">${ta('siteContent')}</h2><div class="card">
 <label>${ta('wa')}</label><input id="st_wa" dir="ltr" value="${aesc(s.wa_number||'')}">
 <div class="row"><div style="flex:1;min-width:220px"><label>${ta('heroEnT')}</label><input id="st_te" dir="auto" value="${aesc(s.hero_t_en||'')}"></div><div style="flex:1;min-width:220px"><label>${ta('heroEnS')}</label><input id="st_se" dir="auto" value="${aesc(s.hero_s_en||'')}"></div></div>
 <div class="row"><div style="flex:1;min-width:220px"><label>${ta('heroArT')}</label><input id="st_ta" dir="auto" value="${aesc(s.hero_t_ar||'')}"></div><div style="flex:1;min-width:220px"><label>${ta('heroArS')}</label><input id="st_sa" dir="auto" value="${aesc(s.hero_s_ar||'')}"></div></div>
 <div class="row" style="margin-top:12px"><button class="btn p" id="st_save">${ta('save')}</button><span class="mut" id="st_ok"></span></div></div>
 <h2>${ta('changePw')}</h2><div class="card"><label>${ta('current')}</label><input id="pw_c" type="password" autocomplete="current-password"><label>${ta('newPw')}</label><input id="pw_n" type="password" autocomplete="new-password"><div class="err" id="pw_e"></div><button class="btn p" id="pw_s">${ta('save')}</button><span class="mut" id="pw_ok"></span></div>`;
}
function wirePanel(){
 const p=document.getElementById('panel');
 if(!p)return;
 const reload=()=>adminHome();
 p.querySelectorAll('[data-cedit]').forEach(e=>e.onclick=()=>{A.cid=+e.dataset.cedit;adminHome()});
 if(p.querySelector('#cnew'))p.querySelector('#cnew').onclick=async()=>{
  const TL=await aapi('admin/teachers').catch(()=>[]);
const ADM={
en:{admin:'Admin',login:'Admin login',claim:'Create the admin account',claimHint:'No admin account exists yet. Create the first one for this site.',name:'Name',email:'Email',password:'Password (8+ characters)',enter:'Enter',bad:'Wrong email or password.',err:'Something went wrong.',logout:'Log out',needLogin:'Sign in to the admin area.',
over:'Overview',courses:'Courses',teachers:'Teachers',students:'Students',requests:'Requests',subjects:'Subjects',settings:'Settings',teacher:'Teacher',newTeacher:'New teacher',editTeacher:'Edit teacher',tName:'Teacher name',tBio:'Short bio',tSubject:'Subject',noTeachersYet:'No teachers yet. Use the New teacher button above to add the first one.',chooseTeacher:'Teacher',ageLbl:'Age',nidLbl:'National ID',nidHidden:'Only the last digits are shown.',
students_n:'Students',courses_n:'Courses',published:'Published courses',lessons:'Lessons',questions:'Questions',enrollments:'Enrollments',attempts:'Quiz attempts',avg:'Average quiz score',pending:'Pending requests',
newCourse:'New course',editCourse:'Edit course',title:'Title',subject:'Subject',stage:'School year',level:'Level',desc:'Description',trial:'Free trial video (YouTube link)',pub:'Published',save:'Save',saved:'Saved',del:'Delete',delConfirm:'Delete this? It cannot be undone.',add:'Add',back:'Back to courses',
lessonTitle:'Lesson title',video:'Video link (YouTube)',body:'Lesson text',addLesson:'Add lesson',addQ:'Add question',question:'Question',options:'Options, one per line',correct:'Correct option number',explain:'Explanation',
student:'Student',joined:'Joined',coursesOf:'Courses',reqOf:'Requests',status:'Status',approve:'Approve',decline:'Decline',pendingS:'Pending',approved:'Approved',rejected:'Declined',all:'All',
school:'School',phone:'Phone',note:'Note',course:'Course',
subjectName:'Subject name (English)',subjectNameAr:'Subject name (Arabic)',addSubject:'Add subject',inUse:'Cannot delete: courses use this subject.',
wa:'WhatsApp number (country code, no +)',heroEnT:'Hero title (English)',heroEnS:'Hero subtitle (English)',heroArT:'Hero title (Arabic)',heroArS:'Hero subtitle (Arabic)',siteContent:'Site content',
changePw:'Change password',current:'Current password',newPw:'New password (8+ characters)',pwChanged:'Password changed.',pwBad:'Current password is wrong.',analytics:'Analytics',learners:'Learners',completions:'Completions',perLesson:'Completions per lesson',enrolledStudents:'Enrolled students',none:'Nothing here yet.',noData:'No data yet.',openSite:'Open the site'},
ar:{admin:'الإدارة',login:'دخول الإدارة',claim:'إنشاء حساب الإدارة',claimHint:'لا يوجد حساب إدارة بعد. أنشئ أول حساب إدارة للمنصة.',name:'الاسم',email:'البريد الإلكتروني',password:'كلمة المرور (٨ أحرف أو أكثر)',enter:'دخول',bad:'البريد أو كلمة المرور غير صحيحة.',err:'حدث خطأ.',logout:'خروج',needLogin:'سجّل الدخول للوحة الإدارة.',
over:'نظرة عامة',courses:'الدورات',teachers:'المدرسون',students:'الطلاب',requests:'طلبات الاشتراك',subjects:'المواد',settings:'إعدادات الموقع',teacher:'المدرس',newTeacher:'مدرس جديد',editTeacher:'تعديل المدرس',tName:'اسم المدرس',tBio:'نبذة قصيرة',tSubject:'المادة',noTeachersYet:'لا يوجد مدرسون بعد. اضغط زر «مدرس جديد» فوق لإضافة أول مدرس.',chooseTeacher:'المدرس',ageLbl:'السن',nidLbl:'الرقم القومي',nidHidden:'يظهر آخر أرقام فقط.',
students_n:'الطلاب',courses_n:'الدورات',published:'دورات منشورة',lessons:'الدروس',questions:'الأسئلة',enrollments:'اشتراكات',attempts:'محاولات الاختبار',avg:'متوسط النتيجة',pending:'طلبات قيد المراجعة',
newCourse:'دورة جديدة',editCourse:'تعديل الدورة',title:'العنوان',subject:'المادة',stage:'الصف الدراسي',level:'المستوى',desc:'الوصف',trial:'فيديو تجريبي مجاني (رابط يوتيوب)',pub:'منشورة',save:'حفظ',saved:'تم الحفظ',del:'حذف',delConfirm:'تأكيد الحذف؟ لا يمكن الرجوع.',add:'إضافة',back:'رجوع للدورات',
lessonTitle:'عنوان الدرس',video:'رابط الفيديو (يوتيوب)',body:'نص الدرس',addLesson:'إضافة درس',addQ:'إضافة سؤال',question:'السؤال',options:'الاختيارات، كل اختيار في سطر',correct:'رقم الاختيار الصحيح',explain:'الشرح',
student:'الطالب',joined:'تاريخ التسجيل',coursesOf:'الدورات',reqOf:'الطلبات',status:'الحالة',approve:'قبول',decline:'رفض',pendingS:'قيد المراجعة',approved:'مقبول',rejected:'مرفوض',all:'الكل',
school:'المدرسة',phone:'الموبايل',note:'ملاحظة',course:'الدورة',
subjectName:'اسم المادة بالإنجليزي',subjectNameAr:'اسم المادة بالعربي',addSubject:'إضافة مادة',inUse:'لا يمكن الحذف: توجد دورات تستخدم هذه المادة.',
wa:'رقم واتساب (بكود الدولة بدون +)',heroEnT:'عنوان الصفحة الرئيسية (إنجليزي)',heroEnS:'الوصف (إنجليزي)',heroArT:'عنوان الصفحة الرئيسية (عربي)',heroArS:'الوصف (عربي)',siteContent:'محتوى الموقع',
changePw:'تغيير كلمة المرور',current:'كلمة المرور الحالية',newPw:'كلمة المرور الجديدة (٨ أحرف أو أكثر)',pwChanged:'تم تغيير كلمة المرور.',pwBad:'كلمة المرور الحالية غير صحيحة.',analytics:'التحليلات',learners:'الطلاب',completions:'مرات الإكمال',perLesson:'مرات الإكمال لكل درس',enrolledStudents:'الطلاب المشتركون',none:'لا يوجد شيء بعد.',noData:'لا توجد بيانات بعد.',openSite:'افتح الموقع'}
};
let atok=localStorage.atok||'';
let A={tab:'teachers',cid:null,tpage:null,sid:null,qfilter:'',thread:null};
const ADMX={
en:{open:'Open',sRequests:'Subscription requests',sCourses:'Subscribed courses',watched:'watched',watchedL:'watched',notWatched:'not watched',views:'views',noCourses:'Not subscribed to any course yet.'},
ar:{open:'فتح',sRequests:'طلبات الاشتراك',sCourses:'الدورات المشترك فيها',watched:'تمت مشاهدتها',watchedL:'اتشاهد',notWatched:'لم تُشاهد',views:'مشاهدة',noCourses:'مش مشترك في أي دورة لحد الآن.'},
fr:{open:'Ouvrir',sRequests:'Demandes d abonnement',sCourses:'Cours suivis',watched:'vus',watchedL:'vu',notWatched:'non vu',views:'vues',noCourses:'Aucun cours suivi pour le moment.'},
es:{open:'Abrir',sRequests:'Solicitudes de suscripción',sCourses:'Cursos suscritos',watched:'vistos',watchedL:'visto',notWatched:'no visto',views:'vistas',noCourses:'Todavía no está suscrito a ningún curso.'}};
for(const k in ADMX)Object.assign(ADM[k]=ADM[k]||{},ADMX[k]);
const ADMX2={en:{track:'Track',trackSci:'Scientific',trackLit:'Literary',branch:'Branch',branchSci:'Science',branchMath:'Mathematics'},
ar:{track:'المسار',trackSci:'علمي',trackLit:'أدبي',branch:'الفرع',branchSci:'علمي علوم',branchMath:'علمي رياضة'},
fr:{track:'Filière',trackSci:'Scientifique',trackLit:'Littéraire',branch:'Branche',branchSci:'Sciences',branchMath:'Mathématiques'},
es:{track:'Rama',trackSci:'Científico',trackLit:'Literario',branch:'Rama',branchSci:'Ciencias',branchMath:'Matemáticas'}};
for(const k in ADMX2)Object.assign(ADM[k]=ADM[k]||{},ADMX2[k]);
const aesc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ta=k=>{const d=ADM[L]||ADM.en;return d[k]??ADM.en[k]??k};
const ADM2={
en:{emptyCoursesT:'No courses yet',emptyCoursesH:'Use the New course button above to create the first one.',emptyStudentsT:'No students yet',emptyStudentsH:'Students register on the site and appear here.',emptyRequestsT:'No subscription requests yet',emptyRequestsH:'A request appears here as soon as a student sends one from a course page.'},
ar:{emptyCoursesT:'لا توجد دورات بعد',emptyCoursesH:'اضغط زر «دورة جديدة» فوق لإنشاء أول دورة.',emptyStudentsT:'لا يوجد طلاب بعد',emptyStudentsH:'الطلاب بيسجلوا من الموقع وبيظهروا هنا.',emptyRequestsT:'لا توجد طلبات اشتراك بعد',emptyRequestsH:'الطلب بيوصل هنا أول ما طالب يبعته من صفحة الدورة.'},
fr:{emptyCoursesT:'Pas encore de cours',emptyCoursesH:'Utilisez le bouton Nouveau cours ci-dessus pour créer le premier.',emptyStudentsT:'Pas encore d élèves',emptyStudentsH:'Les élèves s inscrivent sur le site et apparaissent ici.',emptyRequestsT:'Pas encore de demandes',emptyRequestsH:'Une demande apparaît ici dès qu un élève en envoie une depuis un cours.'},
es:{emptyCoursesT:'Aún no hay cursos',emptyCoursesH:'Usa el botón Nuevo curso de arriba para crear el primero.',emptyStudentsT:'Aún no hay estudiantes',emptyStudentsH:'Los estudiantes se registran en el sitio y aparecen aquí.',emptyRequestsT:'Aún no hay solicitudes',emptyRequestsH:'Una solicitud aparece aquí en cuanto un estudiante envía una desde un curso.'}};Object.keys(ADM2).forEach(k=>{if(ADM[k])Object.assign(ADM[k],ADM2[k])});
const ADM3={
en:{edit:'Edit',addVideo:'Add video',videos:'Videos',noVideos:'No videos in this course yet.',noVideo:'No video link yet',noCoursesT:'No courses for this teacher yet',noCoursesH:'Add a course first, then add videos inside it.',noBio:'No bio yet',freeBadge:'Free',open:'Open'},
ar:{edit:'تعديل',addVideo:'إضافة فيديو',videos:'الفيديوهات',noVideos:'مفيش فيديوهات في الدورة دي لسه.',noVideo:'مفيش رابط فيديو لسه',noCoursesT:'لسه مفيش دورات للمدرس ده',noCoursesH:'أضف دورة الأول، وبعدها ضيف فيها الفيديوهات.',noBio:'مفيش نبذة لسه',freeBadge:'مجاني',open:'افتح'},
fr:{edit:'Modifier',addVideo:'Ajouter une vidéo',videos:'Vidéos',noVideos:'Pas encore de vidéos dans ce cours.',noVideo:'Pas encore de lien',noCoursesT:'Pas encore de cours pour ce professeur',noCoursesH:'Ajoutez un cours, puis ses vidéos.',noBio:'Pas encore de présentation',freeBadge:'Gratuit',open:'Ouvrir'},
es:{edit:'Editar',addVideo:'Añadir vídeo',videos:'Vídeos',noVideos:'Aún no hay vídeos en este curso.',noVideo:'Aún sin enlace de vídeo',noCoursesT:'Aún no hay cursos de este profesor',noCoursesH:'Añade un curso y luego sus vídeos.',noBio:'Aún sin presentación',freeBadge:'Gratis',open:'Abrir'}};Object.keys(ADM3).forEach(k=>{if(ADM[k])Object.assign(ADM[k],ADM3[k])});
const ADM4={
en:{qaTab:'Questions',msgsTab:'Messages',answered:'Answered',unanswered:'Waiting',answerLbl:'Your answer',sendAnswer:'Send answer',noQA:'No questions yet',noQAH:'Student questions on lessons appear here.',noMsgs:'No messages yet',noMsgsH:'Messages students send from their Messages page appear here.',send:'Send',answer:'Answer',threadFor:'Conversation with'},
ar:{qaTab:'أسئلة الطلاب',msgsTab:'الرسائل',answered:'تم الرد',unanswered:'بدون رد',answerLbl:'ردك',sendAnswer:'ابعت الرد',noQA:'لا توجد أسئلة بعد',noQAH:'أسئلة الطلاب على الدروس بتظهر هنا.',noMsgs:'لا توجد رسائل بعد',noMsgsH:'رسائل الطلاب من صفحة الرسائل بتظهر هنا.',send:'إرسال',answer:'الرد',threadFor:'محادثة مع'}};Object.keys(ADM4).forEach(k=>{if(ADM[k])Object.assign(ADM[k],ADM4[k])});
const aemp=(t1,h)=>`<div class="card emp"><b dir="auto">${aesc(t1)}</b><p class="mut" dir="auto">${aesc(h)}</p></div>`;
const aapi=async(p,o={})=>{const r=await fetch('/api/'+p,{method:o.body?'POST':'GET',headers:{'content-type':'application/json',...(atok?{authorization:'Bearer '+atok}:{})},body:o.body?JSON.stringify(o.body):undefined});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'err'),{code:j.error});return j};
const subjLbl=s=>{const x=SUBJ.find(y=>y.slug===s);return x?(L==='ar'&&x.name_ar?x.name_ar:x.name):s};
const aLOC=()=>L==='ar'?'ar-EG-u-nu-latn':L;
const adate=d=>new Date(d).toLocaleDateString(aLOC(),{day:'numeric',month:'short',year:'numeric',timeZone:'Africa/Cairo'});
const adtfmt=d=>new Date(d).toLocaleString(aLOC(),{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Africa/Cairo'});
const aopts=(list,sel)=>list.map(x=>`<option value="${aesc(x[0])}" ${sel===x[0]?'selected':''}>${aesc(x[1])}</option>`).join('');
async function adminBoot(){
 document.documentElement.dir=t('dir');
 const hdr=document.getElementById('hdr');if(hdr)hdr.style.display='none';
 const ft=document.getElementById('foot');if(ft)ft.style.display='none';
 try{SET=await aapi('settings');SUBJ=await aapi('subjects')}catch(e){SUBJ=SUBJ||[]}
 if(!atok)return adminLogin();
 try{await adminHome()}catch(e){atok='';localStorage.atok='';return adminLogin()}
}
async function adminLogin(msg){
 let st={hasAdmin:true};
 try{const r=await fetch('/api/admin/state');st=await r.json()}catch(e){}
 const claim=!st.hasAdmin;
 document.getElementById('app').innerHTML=`<div class="card" style="max-width:440px;margin:40px auto"><div class="logo" style="margin-bottom:16px"><i></i><span>Lumina · ${ta('admin')}</span></div>
 <h2 style="margin-top:0">${claim?ta('claim'):ta('login')}</h2>${claim?`<p class="mut" style="margin-top:0">${ta('claimHint')}</p>`:''}
 ${claim?`<label>${ta('name')}</label><input id="an">`:''}<label>${ta('email')}</label><input id="ae" type="email" autocomplete="username"><label>${ta('password')}</label><input id="ap" type="password" autocomplete="current-password"><div class="err" id="aerr">${msg?aesc(msg):''}</div><button class="btn p" id="ago" style="width:100%">${claim?ta('claim'):ta('enter')}</button><p style="margin-bottom:0"><a class="mut" href="/">← ${ta('openSite')}</a></p></div>`;
 document.getElementById('ago').onclick=async()=>{
  try{
   const r=claim?await aapi('admin/claim',{body:{name:document.getElementById('an').value,email:document.getElementById('ae').value,password:document.getElementById('ap').value}})
                 :await aapi('login',{body:{email:document.getElementById('ae').value,password:document.getElementById('ap').value}});
   if(r.user.role!=='admin')return document.getElementById('aerr').textContent=ta('bad');
   atok=r.token;localStorage.atok=atok;await adminHome();
  }catch(e){document.getElementById('aerr').textContent=e.code==='bad'?ta('bad'):ta('err')}
 };
}
async function adminHome(){
 const [sum,sbs]=await Promise.all([aapi('admin/summary'),aapi('admin/subjects')]);
 SUBJ=sbs||[];
 const tabs=[['teachers',ta('teachers')],['qa',ta('qaTab')],['msgs',ta('msgsTab')],['courses',ta('courses')],['over',ta('over')],['students',ta('students')],['requests',ta('requests')],['subjects',ta('subjects')],['settings',ta('settings')]];
 document.getElementById('app').innerHTML=`<div class="admhead"><div class="bar"><div class="logo"><i></i><span>Lumina · ${ta('admin')}</span></div><nav>${tabs.map(([k,l])=>`<a href="#" data-tab="${k}" class="${A.tab===k?'on':''}">${l}</a>`).join('')}</nav><select id="alang" class="btn">${Object.keys(I18N).map(k=>`<option value="${k}" ${L===k?'selected':''}>${I18N[k].name}</option>`).join('')}</select><button class="btn sm" id="aout">${ta('logout')}</button></div></div><div id="panel"></div>`;
 document.getElementById('alang').onchange=e=>{localStorage.lang=e.target.value;L=e.target.value;adminHome()};
 document.getElementById('aout').onclick=async()=>{try{await aapi('logout',{body:{}})}catch(e){}atok='';localStorage.atok='';adminLogin()};
 document.querySelectorAll('[data-tab]').forEach(a=>a.onclick=e=>{e.preventDefault();A.tab=a.dataset.tab;A.cid=null;A.tpage=null;A.sid=null;A.thread=null;adminHome()});
 const p=document.getElementById('panel');
 if(A.tab==='over')p.innerHTML=admOverview(sum);
 else if(A.tab==='courses')p.innerHTML=A.cid?await admCourse(A.cid):await admCourses();
 else if(A.tab==='teachers')p.innerHTML=A.tpage?await admTeacherPage(A.tpage):await admTeachers();
 else if(A.tab==='qa')p.innerHTML=await admQA();
 else if(A.tab==='msgs')p.innerHTML=A.thread?await admThread(A.thread):await admThreads();
 else if(A.tab==='students')p.innerHTML=A.sid?await admStudent(A.sid):await admStudents();
 else if(A.tab==='requests')p.innerHTML=await admRequests();
 else if(A.tab==='subjects')p.innerHTML=admSubjects();
 else p.innerHTML=await admSettings();
 wirePanel();
}
function admOverview(sum){
 const T=sum.totals||{};
 const kp=[['students_n',T.students],['courses_n',T.courses],['published',T.published],['lessons',T.lessons],['enrollments',T.enrollments],['attempts',T.attempts],['avg',T.avg_score!=null?T.avg_score+'%':'–'],['pending',T.pending]];
 const reqs=(sum.recent||[]).map(r=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(r.name)}</b> <span class="mut" dir="ltr">${aesc(r.email)}</span></div><span class="tag ${r.status==='approved'?'ok':r.status==='rejected'?'no':'d'}">${r.status==='pending'?ta('pendingS'):r.status==='approved'?ta('approved'):ta('rejected')}</span></div><div class="mut" style="margin-top:4px">${aesc(r.course||'')} · ${aesc((t('stage')||{})[r.stage]||r.stage)}${r.school?' · '+aesc(r.school):''}${r.phone?' · '+aesc(r.phone):''} · ${adate(r.created_at)}</div>${r.status==='pending'?`<div class="row" style="margin-top:8px"><button class="btn p sm" data-ok="${r.id}">${ta('approve')}</button><button class="btn sm" data-no="${r.id}">${ta('decline')}</button></div>`:''}</div>`).join('');
 return `<div class="stats kpi">${kp.map(([k,v])=>`<div class="stat"><b>${v??0}</b><span class="mut">${ta(k)}</span></div>`).join('')}</div><h2>${ta('requests')}</h2><div class="card">${reqs||`<p class="mut">${ta('none')}</p>`}</div>`;
}
async function admCourses(){
 const cs=await aapi('admin/courses');
 const rows=cs.map(c=>`<div class="trow" data-cedit="${c.id}"><div><b dir="auto">${aesc(c.title)}</b><div class="mut">${aesc((t('stage')||{})[c.stage]||'')} · ${c.published?`<span class="tag">${ta('pub')}</span>`:`<span class="tag d">${t('draft')}</span>`}</div></div><div data-l="${ta('lessons')}">${c.lessons}</div><div data-l="${ta('questions')}">${c.questions}</div><div data-l="${ta('learners')}">${c.learners}</div><div class="mut" data-l="${ta('subject')}">${aesc(c.subject)}</div></div>`).join('');
 return `<div class="row" style="justify-content:space-between"><h2 style="margin-top:6px">${ta('courses')}</h2><button class="btn p" id="cnew">+ ${ta('newCourse')}</button></div>
 <div class="card"><div class="trow th"><span>${ta('title')}</span><span>${ta('lessons')}</span><span>${ta('questions')}</span><span>${ta('learners')}</span><span>${ta('subject')}</span></div>${rows||aemp(ta('emptyCoursesT'),ta('emptyCoursesH'))}</div>
 <div id="cform"></div>`;
}
async function admCourse(id){
 const d=await aapi('admin/courses/'+id),c=d.course;
 const TL=await aapi('admin/teachers').catch(()=>[]);
 const bars=(d.bars||[]).map(b=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span dir="auto">${aesc(b.title)}</span><span class="mut">${b.done}</span></div><div class="prog"><i style="width:${Math.min(100,b.done*20)}%"></i></div></div>`).join('');
 const ls=(d.lessons||[]).map(l=>`<div class="card" data-lid="${l.id}" style="margin-bottom:10px"><label>${ta('lessonTitle')}</label><input class="lt" value="${aesc(l.title)}"><label>${ta('video')}</label><input class="lv" value="${aesc(l.video_url)}"><label>${ta('body')}</label><textarea class="lb">${aesc(l.body)}</textarea><div class="row"><button class="btn p sm" data-lsave="${l.id}">${ta('save')}</button><button class="btn d sm" data-ldel="${l.id}">${ta('del')}</button><span class="mut"></span></div></div>`).join('');
 const qs=(d.questions||[]).map(q=>`<div class="card" style="margin-bottom:10px"><b dir="auto">${aesc(q.q)}</b><div class="mut" style="margin-top:4px">${q.options.map((o,j)=>`${j+1}. ${aesc(o)}`).join(' · ')}</div><div class="mut">${ta('correct')}: ${q.correct+1}${q.explain?' · '+aesc(q.explain):''}</div><button class="btn d sm" style="margin-top:8px" data-qdel="${q.id}">${ta('del')}</button></div>`).join('');
 const st=d.stat||{};
 return `<a href="#" data-tab="courses">← ${ta('back')}</a>
 <div class="card" style="margin-top:10px"><h2 style="margin-top:0">${ta('editCourse')}</h2>
 <label>${ta('title')}</label><input id="ct" value="${aesc(c.title)}">
 <label>${ta('chooseTeacher')}</label><select id="cth"><option value="0">—</option>${TL.map(t=>`<option value="${t.id}" ${c.teacher===t.id?'selected':''}>${aesc(t.name)} — ${aesc(subjLbl(t.subject))}</option>`).join('')}</select>
 <div class="row"><div style="flex:1;min-width:140px"><label>${ta('subject')}</label><select id="cs">${aopts(SUBJ.map(x=>[x.slug,(L==='ar'&&x.name_ar?x.name_ar:x.name)]),c.subject)}</select></div>
 <div style="flex:1;min-width:140px"><label>${ta('stage')}</label><select id="cst">${aopts(STAGES.map(s=>[s,t('stage')[s]]),c.stage)}</select></div>
 <div style="flex:1;min-width:140px"><label>${ta('level')}</label><select id="cl">${aopts(LEVELS.map(s=>[s,t('lv')[s]]),c.level)}</select></div></div>
 <label>${ta('desc')}</label><textarea id="cd">${aesc(c.description)}</textarea>
 <label>${ta('trial')}</label><input id="cv" value="${aesc(c.trial_video)}" placeholder="https://www.youtube.com/watch?v=...">
 <label style="display:block;margin-top:8px"><input type="checkbox" id="cp" ${c.published?'checked':''} style="width:auto;margin-inline-end:6px">${ta('pub')}</label>
 <div class="row" style="margin-top:12px"><button class="btn p" id="csave">${ta('save')}</button><button class="btn d" id="cdel">${ta('del')}</button><span class="mut" id="cok"></span></div></div>
 <h2>${ta('analytics')}</h2><div class="card"><div class="stats"><div class="stat"><b>${st.learners||0}</b><span class="mut">${ta('learners')}</span></div><div class="stat"><b>${st.completions||0}</b><span class="mut">${ta('completions')}</span></div><div class="stat"><b>${st.attempts||0}</b><span class="mut">${ta('attempts')}</span></div><div class="stat"><b>${st.avg_score!=null?st.avg_score+'%':'–'}</b><span class="mut">${ta('avg')}</span></div></div>${bars?`<h3 class="sub">${ta('perLesson')}</h3>${bars}`:''}${(d.learners||[]).length?`<h3 class="sub">${ta('enrolledStudents')}</h3>${d.learners.map(x=>`<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding:8px 0"><span dir="auto">${aesc(x.name)}</span><span class="mut" dir="ltr">${aesc(x.email)}</span></div>`).join('')}`:''}</div>
 <h2>${ta('lessons')} (${(d.lessons||[]).length})</h2>${ls||`<p class="mut">${ta('none')}</p>`}
 <div class="card" id="newlesson"><b>${ta('addLesson')}</b><label>${ta('lessonTitle')}</label><input id="nl_t"><label>${ta('video')}</label><input id="nl_v"><label>${ta('body')}</label><textarea id="nl_b"></textarea><div class="err" id="nl_e"></div><button class="btn p" id="nl_add">${ta('add')}</button></div>
 <h2>${ta('questions')} (${(d.questions||[]).length})</h2>${qs||`<p class="mut">${ta('none')}</p>`}
 <div class="card"><b>${ta('addQ')}</b><label>${ta('question')}</label><input id="nq_q"><label>${ta('options')}</label><textarea id="nq_o"></textarea><label>${ta('correct')}</label><input id="nq_c" type="number" min="1"><label>${ta('explain')}</label><input id="nq_e"><div class="err" id="nq_err"></div><button class="btn p" id="nq_add">${ta('add')}</button></div>`;
}
async function admTeachers(){
 const xs=await aapi('admin/teachers');window.__T=xs;
 const rows=xs.map(t=>`<div class="trow" data-topen="${t.id}"><div><b dir="auto">${aesc(t.name)}</b> <div class="mut" dir="auto">${aesc(t.bio||'')}</div></div><div class="mut" dir="auto" data-l="${ta('subject')}">${aesc(subjLbl(t.subject))}</div><div data-l="${ta('courses_n')}">${t.courses}</div><div data-l="${ta('lessons')}"><b>${t.lessons||0}</b></div><div class="mut" style="text-align:end">${ta('open')} ›</div></div>`).join('');
 return `<div class="row" style="justify-content:space-between"><h2 style="margin-top:6px">${ta('teachers')} (${xs.length})</h2><button class="btn p" id="tnew">+ ${ta('newTeacher')}</button></div>
 <div class="card"><div class="trow th"><span>${ta('tName')}</span><span>${ta('tSubject')}</span><span>${ta('courses_n')}</span><span>${ta('videos')}</span><span></span></div>${rows||`<p class="mut">${ta('noTeachersYet')}</p>`}</div>
 <div id="tform"></div>`;
}
async function admTeacherPage(id){
 const d=await aapi('admin/teacher/'+id);window.__T=[d.teacher];
 const tc=d.teacher;const by={};(d.lessons||[]).forEach(l=>{(by[l.course_id]=by[l.course_id]||[]).push(l)});
 const cs=(d.courses||[]).map(c=>{
  const ls=(by[c.id]||[]).map(l=>`<div class="lrow" data-lid="${l.id}"><div style="flex:1;min-width:200px"><b dir="auto">${aesc(l.title)}</b> ${l.free?`<span class="tag d">${ta('freeBadge')}</span>`:''}<div class="mut" dir="ltr" style="word-break:break-all">${l.video_url?aesc(l.video_url):ta('noVideo')}</div>
   <div class="ledit" hidden><label>${ta('lessonTitle')}</label><input class="lt" value="${aesc(l.title)}"><label>${ta('video')}</label><input class="lv" dir="ltr" value="${aesc(l.video_url)}"><label>${ta('body')}</label><textarea class="lb">${aesc(l.body)}</textarea><label style="display:block;margin-top:8px"><input type="checkbox" class="lf" ${l.free?'checked':''} style="width:auto;margin-inline-end:6px">${ta('freeBadge')}</label><div class="row" style="margin-top:8px"><button class="btn p sm" data-lsave2="${l.id}">${ta('save')}</button><span class="mut"></span></div></div></div>
   <div class="row" style="gap:6px"><button class="btn sm" data-ltoggle="${l.id}">${ta('edit')}</button><button class="btn d sm" data-ldel="${l.id}">${ta('del')}</button></div></div>`).join('');
  return `<div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between;gap:8px"><div><b dir="auto" style="font-size:16px">${aesc(c.title)}</b> <span class="tag">${aesc((t('stage')||{})[c.stage]||'')}</span> <span class="tag">${aesc((t('lv')||{})[c.level]||'')}</span> ${c.published?`<span class="tag ok">${ta('pub')}</span>`:`<span class="tag d">${t('draft')}</span>`}</div><button class="btn sm" data-cedit="${c.id}">${ta('editCourse')}</button></div>
   <div class="mut" style="margin:6px 0 10px">${ta('videos')}: ${c.lessons}${c.questions?' · '+ta('questions')+': '+c.questions:''}${c.learners?' · '+ta('learners')+': '+c.learners:''}</div>
   ${ls?`<div>${ls}</div>`:`<p class="mut">${ta('noVideos')}</p>`}
   <div class="addv"><b>${ta('addVideo')}</b><div class="row"><div style="flex:1;min-width:160px"><label>${ta('lessonTitle')}</label><input class="nv_t"></div><div style="flex:2;min-width:220px"><label>${ta('video')}</label><input class="nv_v" dir="ltr" placeholder="https://..."></div></div><label style="display:block;margin-top:8px"><input type="checkbox" class="nv_f" style="width:auto;margin-inline-end:6px">${ta('freeBadge')}</label><div class="err" id="nv_e"></div><button class="btn p sm" data-vadd="${c.id}" style="margin-top:8px">${ta('addVideo')}</button></div></div>`;
 }).join('');
 return `<a href="#" data-tback="1">← ${ta('teachers')}</a>
 <div class="card" style="margin-top:10px"><div class="row" style="justify-content:space-between;gap:10px"><div class="row" style="gap:12px"><div class="av" style="background:linear-gradient(135deg,var(--p),var(--p2))">${aesc(String(tc.name||'').replace(/^أ\.\s*/,'').trim().slice(0,1))}</div><div><h1 style="margin:0;font-size:22px" dir="auto">${aesc(tc.name)}</h1><div class="mut">${aesc(subjLbl(tc.subject))}</div></div></div><button class="btn sm" data-tedit="${tc.id}">${ta('editTeacher')}</button></div>
  <p class="mut" dir="auto" style="margin:10px 0 0">${aesc(tc.bio||ta('noBio'))}</p></div>
 <div class="row" style="justify-content:space-between;margin-top:16px"><h2 style="margin:0">${ta('courses')} (${(d.courses||[]).length})</h2><button class="btn p" data-cnew2="1">+ ${ta('newCourse')}</button></div>
 ${cs||aemp(ta('noCoursesT'),ta('noCoursesH'))}
 <div id="cform"></div><div id="tform"></div>`;
}
async function admQA(){
 const open=(A.qfilter||'')!=='all';
 const xs=await aapi('admin/qa'+(open?'?filter=open':''));
 const rows=xs.map(q=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(q.name)}</b> <span class="mut" dir="ltr">${aesc(q.email)}</span></div><span class="tag ${q.answer?'ok':'d'}">${q.answer?ta('answered'):ta('unanswered')}</span></div><div class="mut" style="margin-top:4px">${aesc(q.lesson||'')} · ${adate(q.created_at)}</div><div style="margin-top:6px" dir="auto">${aesc(q.body)}</div>${q.answer?`<div class="qans" dir="auto" style="margin-top:8px"><b class="mut">${ta('answerLbl')}:</b> ${aesc(q.answer)}</div>`:`<div style="margin-top:8px"><textarea data-qat="${q.id}" rows="2"></textarea><div class="row" style="margin-top:6px"><button class="btn p sm" data-qans="${q.id}">${ta('sendAnswer')}</button><span class="mut"></span></div></div>`}</div>`).join('');
 return `<h2 style="margin-top:6px">${ta('qaTab')} (${xs.length})</h2><div class="chips"><span class="chip ${(A.qfilter||'')!=='all'?'on':''}" data-qf="">${ta('unanswered')}</span><span class="chip ${A.qfilter==='all'?'on':''}" data-qf="all">${ta('all')}</span></div><div class="card">${rows||aemp(ta('noQA'),ta('noQAH'))}</div>`;
}
async function admThreads(){
 const xs=await aapi('admin/threads');window.__TH=xs;
 const rows=xs.map(t=>`<div class="trow" data-tmsg="${t.id}" style="grid-template-columns:1.5fr 1.7fr .5fr .7fr"><div><b dir="auto">${aesc(t.name)}</b><div class="mut" dir="ltr">${aesc(t.email)}</div></div><div class="mut" dir="auto">${aesc(String(t.last||'').slice(0,80))}</div><div>${t.unread?`<span class="tag d">${t.unread}</span>`:''}</div><div class="mut">${t.last_at?adate(t.last_at):''}</div></div>`).join('');
 return `<h2 style="margin-top:6px">${ta('msgsTab')} (${xs.length})</h2><div class="card">${rows||aemp(ta('noMsgs'),ta('noMsgsH'))}</div>`;
}
async function admThread(uid){
 const xs=await aapi('admin/thread/'+uid);
 const u=(window.__TH||[]).find(x=>x.id===uid)||{};
 const rows=xs.map(m=>`<div class="bub ${m.from_admin?'s':'a'}"><div dir="auto">${aesc(m.body)}</div><div class="mut" style="font-size:11px">${adtfmt(m.created_at)}</div></div>`).join('');
 return `<a href="#" data-tback2="1">← ${ta('msgsTab')}</a><h2 style="margin-top:10px">${aesc(u.name||'')} <span class="mut" dir="ltr">${aesc(u.email||'')}</span></h2><div class="card">${rows||`<p class="mut">${ta('none')}</p>`}</div><div class="card" style="margin-top:12px"><textarea id="mt2" rows="3"></textarea><div class="err" id="mte"></div><button class="btn p" id="msend2">${ta('send')}</button></div>`;
}
async function admStudents(){
 const xs=await aapi('admin/students');
 const rows=xs.map(s=>`<div class="trow" data-sdet="${s.id}" style="cursor:pointer"><div><b dir="auto">${aesc(s.name)}</b><div class="mut" dir="ltr">${aesc(s.email)}</div></div><div class="mut" dir="auto" data-l="${ta('sCourses')}">${s.course_titles?aesc(s.course_titles):'–'}</div><div data-l="${ta('sRequests')}">${s.pending||0}</div><div class="mut">${adate(s.created_at)}</div><div><button class="btn sm" data-sopen="${s.id}">${ta('open')}</button> <button class="btn d sm" data-sdel="${s.id}">${ta('del')}</button></div></div>`).join('');
 return `<h2 style="margin-top:6px">${ta('students')} (${xs.length})</h2><div class="card"><div class="trow th"><span>${ta('student')}</span><span>${ta('coursesOf')}</span><span>${ta('pending')}</span><span>${ta('joined')}</span><span></span></div>${rows||aemp(ta('emptyStudentsT'),ta('emptyStudentsH'))}</div>`;
}
async function admStudent(id){
 const d=await aapi('admin/students/'+id);const s=d.student;
 const subs=(d.subs||[]).map(r=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(r.course||'–')}</b> <span class="tag ${r.status==='approved'?'ok':r.status==='rejected'?'no':'d'}">${r.status==='pending'?ta('pendingS'):r.status==='approved'?ta('approved'):ta('rejected')}</span></div><div class="mut">${adate(r.created_at)}</div></div><div class="mut" style="margin-top:4px">${ta('stage')}: ${aesc((t('stage')||{})[r.stage]||r.stage||'–')}${r.school?' · '+ta('school')+': '+aesc(r.school):''}${r.phone?' · '+ta('phone')+': '+aesc(r.phone):''}${r.age?' · '+ta('ageLbl')+': '+r.age:''}${r.nid?' · '+ta('nidLbl')+': '+aesc(r.nid):''}</div></div>`).join('');
 const courses=(d.courses||[]).map(c=>`<div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between"><b dir="auto">${aesc(c.title)}</b><span class="mut">${c.watched}/${c.total} ${ta('watched')}</span></div><div style="margin-top:8px">${c.lessons.length?c.lessons.map(l=>`<div class="trow" style="grid-template-columns:1fr auto"><div dir="auto">${aesc(l.title)}</div><div><span class="tag ${l.watched?'ok':'d'}">${l.watched?ta('watchedL'):ta('notWatched')}</span>${l.views?`<span class="mut" style="margin-inline-start:8px">${l.views} ${ta('views')}</span>`:''}</div></div>`).join(''):`<p class="mut">${ta('none')}</p>`}</div></div>`).join('');
 return `<a href="#" data-sback="1">← ${ta('students')}</a>
 <h2 style="margin-top:10px" dir="auto">${aesc(s.name)}</h2>
 <div class="card"><div class="mut">${ta('email')}</div><div dir="ltr">${aesc(s.email)}</div><div class="mut" style="margin-top:8px">${ta('joined')}</div><div>${adate(s.created_at)}</div></div>
 <h2 style="margin-top:14px">${ta('sRequests')}</h2><div class="card">${subs||`<p class="mut">${ta('none')}</p>`}</div>
 <h2 style="margin-top:14px">${ta('sCourses')}</h2>${courses||`<div class="card"><p class="mut">${ta('noCourses')}</p></div>`}`;
}
async function admRequests(){
 const xs=await aapi('admin/subs'+(A.rfilter?'?status='+A.rfilter:''));
 const rows=xs.map(r=>`<div class="rq"><div class="row" style="justify-content:space-between"><div><b dir="auto">${aesc(r.name)}</b> <span class="mut" dir="ltr">${aesc(r.email)}</span></div><span class="tag ${r.status==='approved'?'ok':r.status==='rejected'?'no':'d'}">${r.status==='pending'?ta('pendingS'):r.status==='approved'?ta('approved'):ta('rejected')}</span></div><div class="mut" style="margin-top:4px">${aesc(r.course||'')} · ${aesc((t('stage')||{})[r.stage]||r.stage)}${r.school?' · '+aesc(r.school):''}${r.phone?' · '+aesc(r.phone):''}${r.age?' · '+ta('ageLbl')+': '+r.age:''}${r.nid?' · '+ta('nidLbl')+': '+aesc(r.nid):''}${r.note?' · '+aesc(r.note):''} · ${adate(r.created_at)}</div>${r.status==='pending'?`<div class="row" style="margin-top:8px"><button class="btn p sm" data-ok="${r.id}">${ta('approve')}</button><button class="btn sm" data-no="${r.id}">${ta('decline')}</button></div>`:''}</div>`).join('');
 const f=[['',ta('all')],['pending',ta('pendingS')],['approved',ta('approved')],['rejected',ta('rejected')]];
 return `<h2 style="margin-top:6px">${ta('requests')}</h2><div class="chips">${f.map(([k,l])=>`<span class="chip ${(A.rfilter||'')===k?'on':''}" data-rf="${k}">${l}</span>`).join('')}</div><div class="card">${rows||aemp(ta('emptyRequestsT'),ta('emptyRequestsH'))}</div>`;
}
function admSubjects(){
 const trk=s=>(s.track||'sci')==='lit'?ta('trackLit'):ta('trackSci')+' · '+((s.branch||'sci_sci')==='sci_math'?ta('branchMath'):ta('branchSci'));
 const rows=SUBJ.map(s=>`<div class="trow sj"><div><b dir="auto">${aesc(s.name)}</b> <span class="mut" dir="auto">${aesc(s.name_ar||'')}</span><div class="mut" dir="ltr">${aesc(s.slug)} · ${s.courses} ${ta('courses_n')}</div></div><div data-l="${ta('track')}"><select data-strk="${s.id}"><option value="sci"${(s.track||'sci')==='sci'?' selected':''}>${ta('trackSci')}</option><option value="lit"${s.track==='lit'?' selected':''}>${ta('trackLit')}</option></select></div><div class="mut" dir="auto" data-l="${ta('branch')}">${(s.track||'sci')==='lit'?'—':`<select data-sbrn="${s.id}"><option value="sci_sci"${(s.branch||'sci_sci')==='sci_sci'?' selected':''}>${ta('branchSci')}</option><option value="sci_math"${s.branch==='sci_math'?' selected':''}>${ta('branchMath')}</option></select>`}</div><div><button class="btn d sm" data-subdel="${s.id}">${ta('del')}</button></div></div>`).join('');
 return `<h2 style="margin-top:6px">${ta('subjects')}</h2><div class="card"><div class="trow sj th"><span>${ta('subject')}</span><span>${ta('track')}</span><span>${ta('branch')}</span><span></span></div>${rows||`<p class="mut">${ta('none')}</p>`}</div>
 <div class="card" style="margin-top:14px"><b>${ta('addSubject')}</b><div class="row"><div style="flex:1;min-width:160px"><label>${ta('subjectName')}</label><input id="sb_n"></div><div style="flex:1;min-width:160px"><label>${ta('subjectNameAr')}</label><input id="sb_a"></div></div><div class="row"><div style="flex:1;min-width:160px"><label>${ta('track')}</label><select id="sb_t"><option value="sci">${ta('trackSci')}</option><option value="lit">${ta('trackLit')}</option></select></div><div style="flex:1;min-width:160px"><label>${ta('branch')}</label><select id="sb_b"><option value="sci_sci">${ta('branchSci')}</option><option value="sci_math">${ta('branchMath')}</option></select></div></div><div class="err" id="sb_e"></div><button class="btn p" id="sb_add">${ta('add')}</button></div>`;
}
async function admSettings(){
 const s=await aapi('admin/settings');
 return `<h2 style="margin-top:6px">${ta('siteContent')}</h2><div class="card">
 <label>${ta('wa')}</label><input id="st_wa" dir="ltr" value="${aesc(s.wa_number||'')}">
 <div class="row"><div style="flex:1;min-width:220px"><label>${ta('heroEnT')}</label><input id="st_te" dir="auto" value="${aesc(s.hero_t_en||'')}"></div><div style="flex:1;min-width:220px"><label>${ta('heroEnS')}</label><input id="st_se" dir="auto" value="${aesc(s.hero_s_en||'')}"></div></div>
 <div class="row"><div style="flex:1;min-width:220px"><label>${ta('heroArT')}</label><input id="st_ta" dir="auto" value="${aesc(s.hero_t_ar||'')}"></div><div style="flex:1;min-width:220px"><label>${ta('heroArS')}</label><input id="st_sa" dir="auto" value="${aesc(s.hero_s_ar||'')}"></div></div>
 <div class="row" style="margin-top:12px"><button class="btn p" id="st_save">${ta('save')}</button><span class="mut" id="st_ok"></span></div></div>
 <h2>${ta('changePw')}</h2><div class="card"><label>${ta('current')}</label><input id="pw_c" type="password" autocomplete="current-password"><label>${ta('newPw')}</label><input id="pw_n" type="password" autocomplete="new-password"><div class="err" id="pw_e"></div><button class="btn p" id="pw_s">${ta('save')}</button><span class="mut" id="pw_ok"></span></div>`;
}
function wirePanel(){
 const p=document.getElementById('panel');
 if(!p)return;
 const reload=()=>adminHome();
 p.querySelectorAll('[data-cedit]').forEach(e=>e.onclick=()=>{A.cid=+e.dataset.cedit;adminHome()});
 if(p.querySelector('#cnew'))p.querySelector('#cnew').onclick=async()=>{
  const TL=await aapi('admin/teachers').catch(()=>[]);
  p.querySelector('#cform').innerHTML=`<div class="card"><h2 style="margin-top:0">${ta('newCourse')}</h2><label>${ta('title')}</label><input id="ct"><label>${ta('chooseTeacher')}</label><select id="cth"><option value="0">—</option>${TL.map(t=>`<option value="${t.id}">${aesc(t.name)} — ${aesc(subjLbl(t.subject))}</option>`).join('')}</select><div class="row"><div style="flex:1;min-width:140px"><label>${ta('subject')}</label><select id="cs">${aopts(SUBJ.map(x=>[x.slug,(L==='ar'&&x.name_ar?x.name_ar:x.name)]),SUBJ[0]&&SUBJ[0].slug)}</select></div><div style="flex:1;min-width:140px"><label>${ta('stage')}</label><select id="cst">${aopts(STAGES.map(s=>[s,t('stage')[s]]),'first')}</select></div><div style="flex:1;min-width:140px"><label>${ta('level')}</label><select id="cl">${aopts(LEVELS.map(s=>[s,t('lv')[s]]),'beginner')}</select></div></div><label>${ta('desc')}</label><textarea id="cd"></textarea><label>${ta('trial')}</label><input id="cv"><label style="display:block;margin-top:8px"><input type="checkbox" id="cp" style="width:auto;margin-inline-end:6px">${ta('pub')}</label><div class="err" id="cerr"></div><button class="btn p" id="csave">${ta('save')}</button></div>`;
  p.querySelector('#csave').onclick=async()=>{try{await aapi('admin/courses',{body:{title:p.querySelector('#ct').value,subject:p.querySelector('#cs').value,stage:p.querySelector('#cst').value,level:p.querySelector('#cl').value,description:p.querySelector('#cd').value,trial_video:p.querySelector('#cv').value,published:p.querySelector('#cp').checked,teacher:p.querySelector('#cth')?p.querySelector('#cth').value:0}});reload()}catch(e){p.querySelector('#cerr').textContent=ta('err')}};
 };
 if(p.querySelector('#csave')&&p.querySelector('#ct')&&!p.querySelector('#cnew'))p.querySelector('#csave').onclick=async()=>{
  try{await aapi('admin/courses',{body:{id:A.cid,title:p.querySelector('#ct').value,subject:p.querySelector('#cs').value,stage:p.querySelector('#cst').value,level:p.querySelector('#cl').value,description:p.querySelector('#cd').value,trial_video:p.querySelector('#cv').value,published:p.querySelector('#cp').checked,teacher:p.querySelector('#cth')?p.querySelector('#cth').value:0}});p.querySelector('#cok').textContent=ta('saved');await adminHome()}catch(e){p.querySelector('#cok').textContent=ta('err')}};
 if(p.querySelector('#cdel'))p.querySelector('#cdel').onclick=async()=>{if(!confirm(ta('delConfirm')))return;await aapi('admin/courses/'+A.cid+'/delete',{body:{}});A.cid=null;A.tab='courses';await adminHome()};
 if(p.querySelector('#nl_add'))p.querySelector('#nl_add').onclick=async()=>{try{await aapi('admin/courses/'+A.cid+'/lessons',{body:{title:p.querySelector('#nl_t').value,video_url:p.querySelector('#nl_v').value,body:p.querySelector('#nl_b').value}});await adminHome()}catch(e){p.querySelector('#nl_e').textContent=ta('err')}};
 p.querySelectorAll('[data-lsave]').forEach(b=>b.onclick=async()=>{const card=b.closest('[data-lid]');await aapi('admin/lessons/'+b.dataset.lsave,{body:{title:card.querySelector('.lt').value,video_url:card.querySelector('.lv').value,body:card.querySelector('.lb').value,position:0}});b.parentElement.querySelector('.mut').textContent=ta('saved')});
 p.querySelectorAll('[data-ldel]').forEach(b=>b.onclick=async()=>{if(!confirm(ta('delConfirm')))return;await aapi('admin/lessons/'+b.dataset.ldel+'/delete',{body:{}});await adminHome()});
 if(p.querySelector('#nq_add'))p.querySelector('#nq_add').onclick=async()=>{try{await aapi('admin/courses/'+A.cid+'/questions',{body:{q:p.querySelector('#nq_q').value,options:p.querySelector('#nq_o').value.split('\n'),correct:+p.querySelector('#nq_c').value-1,explain:p.querySelector('#nq_e').value}});await adminHome()}catch(e){p.querySelector('#nq_err').textContent=ta('err')}};
 p.querySelectorAll('[data-qdel]').forEach(b=>b.onclick=async()=>{if(!confirm(ta('delConfirm')))return;await aapi('admin/questions/'+b.dataset.qdel+'/delete',{body:{}});await adminHome()});
 p.querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{await aapi('admin/subs/'+b.dataset.ok+'/approve',{body:{}});await adminHome()});
 p.querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{await aapi('admin/subs/'+b.dataset.no+'/reject',{body:{}});await adminHome()});
 p.querySelectorAll('[data-rf]').forEach(c=>c.onclick=()=>{A.rfilter=c.dataset.rf;adminHome()});
 p.querySelectorAll('[data-sdet],[data-sopen]').forEach(e=>e.onclick=async(ev)=>{if(ev.target.closest('[data-sdel]'))return;ev.preventDefault();A.sid=+(e.dataset.sdet||e.dataset.sopen);await adminHome()});
 if(p.querySelector('[data-sback]'))p.querySelector('[data-sback]').onclick=e=>{e.preventDefault();A.sid=null;adminHome()};
 p.querySelectorAll('[data-sdel]').forEach(b=>b.onclick=async()=>{if(!confirm(ta('delConfirm')))return;await aapi('admin/students/'+b.dataset.sdel+'/delete',{body:{}});await adminHome()});
 p.querySelectorAll('[data-subdel]').forEach(b=>b.onclick=async()=>{try{await aapi('admin/subjects/'+b.dataset.subdel+'/delete',{body:{}});await adminHome()}catch(e){alert(e.code==='inuse'?ta('inUse'):ta('err'))}});
 p.querySelectorAll('[data-strk]').forEach(sel=>sel.onchange=async()=>{try{await aapi('admin/subjects/'+sel.dataset.strk,{body:{track:sel.value}});SUBJ=await aapi('admin/subjects');await adminHome()}catch(e){}});
 p.querySelectorAll('[data-sbrn]').forEach(sel=>sel.onchange=async()=>{try{await aapi('admin/subjects/'+sel.dataset.sbrn,{body:{branch:sel.value}});SUBJ=await aapi('admin/subjects');await adminHome()}catch(e){}});
 if(p.querySelector('#sb_t'))p.querySelector('#sb_t').onchange=()=>{p.querySelector('#sb_b').disabled=p.querySelector('#sb_t').value==='lit'};
 if(p.querySelector('#sb_add'))p.querySelector('#sb_add').onclick=async()=>{try{await aapi('admin/subjects',{body:{name:p.querySelector('#sb_n').value,name_ar:p.querySelector('#sb_a').value,track:p.querySelector('#sb_t').value,branch:p.querySelector('#sb_b').value}});await adminHome()}catch(e){p.querySelector('#sb_e').textContent=ta('err')}};
 if(p.querySelector('#pw_s'))p.querySelector('#pw_s').onclick=async()=>{try{await aapi('admin/password',{body:{current:p.querySelector('#pw_c').value,next:p.querySelector('#pw_n').value}});p.querySelector('#pw_ok').textContent=ta('pwChanged');p.querySelector('#pw_e').textContent=''}catch(e){p.querySelector('#pw_e').textContent=e.code==='bad'?ta('pwBad'):ta('err')}};
 const tform=()=>{const el=p.querySelector('#tform');if(!el)return;
  el.innerHTML=`<div class="card"><h2 style="margin-top:0">${ta(A.tid? 'editTeacher':'newTeacher')}</h2><label>${ta('tName')}</label><input id="tn"><label>${ta('tSubject')}</label><select id="tsub">${aopts(SUBJ.map(x=>[x.slug,(L==='ar'&&x.name_ar?x.name_ar:x.name)]),SUBJ[0]&&SUBJ[0].slug)}</select><label>${ta('tBio')}</label><textarea id="tb"></textarea><div class="err" id="te"></div><div class="row"><button class="btn p" id="tsave">${ta('save')}</button>${A.tid?`<button class="btn d" id="tdel2">${ta('del')}</button>`:''}</div></div>`;
  const cur=A.tid?(p.querySelector('[data-tedit="'+A.tid+'"]')):null;
  if(A.tid){const xs=window.__T||[];const t=xs.find(z=>z.id===A.tid);if(t){el.querySelector('#tn').value=t.name;el.querySelector('#tb').value=t.bio||'';el.querySelector('#tsub').value=t.subject}}
  el.querySelector('#tsave').onclick=async()=>{try{await aapi('admin/teachers',{body:{id:A.tid||0,name:el.querySelector('#tn').value,bio:el.querySelector('#tb').value,subject:el.querySelector('#tsub').value}});A.tid=null;await adminHome()}catch(e){el.querySelector('#te').textContent=ta('err')}};
  if(el.querySelector('#tdel2'))el.querySelector('#tdel2').onclick=async()=>{if(!confirm(ta('delConfirm')))return;await aapi('admin/teachers/'+A.tid+'/delete',{body:{}});A.tid=null;await adminHome()};
 };
 p.querySelectorAll('[data-qf]').forEach(c=>c.onclick=()=>{A.qfilter=c.dataset.qf;adminHome()});
 p.querySelectorAll('[data-qans]').forEach(b=>b.onclick=async()=>{const box=b.closest('.rq');const out=b.parentElement.querySelector('.mut');try{await aapi('admin/qa/'+b.dataset.qans+'/answer',{body:{answer:box.querySelector('[data-qat]').value}});await adminHome()}catch(e){out.textContent=ta('err')}});
 p.querySelectorAll('[data-tmsg]').forEach(e=>e.onclick=()=>{A.thread=+e.dataset.tmsg;adminHome()});
 if(p.querySelector('[data-tback2]'))p.querySelector('[data-tback2]').onclick=e=>{e.preventDefault();A.thread=null;adminHome()};
 if(p.querySelector('#msend2'))p.querySelector('#msend2').onclick=async()=>{try{await aapi('admin/thread/'+A.thread,{body:{body:p.querySelector('#mt2').value}});await adminHome()}catch(e){p.querySelector('#mte').textContent=ta('err')}};
 p.querySelectorAll('[data-topen]').forEach(e=>e.onclick=()=>{A.tpage=+e.dataset.topen;A.cid=null;adminHome()});
 if(p.querySelector('[data-tback]'))p.querySelector('[data-tback]').onclick=e=>{e.preventDefault();A.tpage=null;A.cid=null;adminHome()};
 p.querySelectorAll('[data-ltoggle]').forEach(b=>b.onclick=()=>{const ed=b.closest('[data-lid]').querySelector('.ledit');ed.hidden=!ed.hidden});
 p.querySelectorAll('[data-lsave2]').forEach(b=>b.onclick=async()=>{const card=b.closest('[data-lid]');const out=b.parentElement.querySelector('.mut');try{await aapi('admin/lessons/'+b.dataset.lsave2,{body:{title:card.querySelector('.lt').value,video_url:card.querySelector('.lv').value,body:card.querySelector('.lb').value,free:card.querySelector('.lf').checked,position:0}});out.textContent=ta('saved');await adminHome()}catch(e){out.textContent=ta('err')}});
 p.querySelectorAll('[data-vadd]').forEach(b=>b.onclick=async()=>{const box=b.closest('.addv');const err=box.querySelector('#nv_e');err.textContent='';try{await aapi('admin/courses/'+b.dataset.vadd+'/lessons',{body:{title:box.querySelector('.nv_t').value,video_url:box.querySelector('.nv_v').value,free:box.querySelector('.nv_f').checked}});await adminHome()}catch(e){err.textContent=ta('err')}});
 if(p.querySelector('[data-cnew2]'))p.querySelector('[data-cnew2]').onclick=()=>{
  const t0=(window.__T||[])[0]||{id:A.tpage,name:'',subject:''};
  p.querySelector('#cform').innerHTML=`<div class="card" style="margin-top:14px"><h2 style="margin-top:0">${ta('newCourse')}</h2><label>${ta('title')}</label><input id="ct"><div class="row"><div style="flex:1;min-width:140px"><label>${ta('subject')}</label><select id="cs">${aopts(SUBJ.map(x=>[x.slug,(L==='ar'&&x.name_ar?x.name_ar:x.name)]),t0.subject||(SUBJ[0]&&SUBJ[0].slug))}</select></div><div style="flex:1;min-width:140px"><label>${ta('stage')}</label><select id="cst">${aopts(STAGES.map(s=>[s,t('stage')[s]]),'first')}</select></div><div style="flex:1;min-width:140px"><label>${ta('level')}</label><select id="cl">${aopts(LEVELS.map(s=>[s,t('lv')[s]]),'beginner')}</select></div></div><label>${ta('desc')}</label><textarea id="cd"></textarea><label>${ta('trial')}</label><input id="cv" dir="ltr"><label style="display:block;margin-top:8px"><input type="checkbox" id="cp" checked style="width:auto;margin-inline-end:6px">${ta('pub')}</label><div class="err" id="cerr"></div><div class="row" style="margin-top:10px"><button class="btn p" id="csave">${ta('save')}</button></div></div>`;
  p.querySelector('#csave').onclick=async()=>{try{await aapi('admin/courses',{body:{title:p.querySelector('#ct').value,subject:p.querySelector('#cs').value,stage:p.querySelector('#cst').value,level:p.querySelector('#cl').value,description:p.querySelector('#cd').value,trial_video:p.querySelector('#cv').value,published:p.querySelector('#cp').checked,teacher:A.tpage}});await adminHome()}catch(e){p.querySelector('#cerr').textContent=ta('err')}};
 };
 p.querySelectorAll('[data-tedit]').forEach(b=>b.onclick=e=>{e.stopPropagation();A.tid=+b.dataset.tedit;tform()});
 if(p.querySelector('#tnew'))p.querySelector('#tnew').onclick=()=>{A.tid=null;tform()};
 p.querySelectorAll('[data-tedit]').forEach(e=>e.onclick=async(ev)=>{if(ev.target.closest('[data-tdel]'))return;A.tid=+e.dataset.tedit;window.__T=await aapi('admin/teachers');tform()});
 p.querySelectorAll('[data-tdel]').forEach(b=>b.onclick=async(ev)=>{ev.stopPropagation();if(!confirm(ta('delConfirm')))return;await aapi('admin/teachers/'+b.dataset.tdel+'/delete',{body:{}});await adminHome()});
 if(p.querySelector('#st_save'))p.querySelector('#st_save').onclick=async()=>{try{await aapi('admin/settings',{body:{wa_number:p.querySelector('#st_wa').value,hero_t_en:p.querySelector('#st_te').value,hero_s_en:p.querySelector('#st_se').value,hero_t_ar:p.querySelector('#st_ta').value,hero_s_ar:p.querySelector('#st_sa').value}});p.querySelector('#st_ok').textContent=ta('saved')}catch(e){p.querySelector('#st_ok').textContent=ta('err')}};
}
