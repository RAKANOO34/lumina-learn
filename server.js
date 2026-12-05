const express=require('express'),crypto=require('crypto');
const db=require('./db');
const app=express();app.use(express.json({limit:'1mb'}));app.use((q,r,n)=>ready.then(()=>n(),e=>{console.error(e);r.status(500).json({error:'server'})}));
const hash=(pw,salt=crypto.randomBytes(16).toString('hex'))=>salt+':'+crypto.scryptSync(pw,salt,64).toString('hex');
const check=(pw,h)=>{const [s,x]=String(h).split(':');if(!x||x.length!==128)return false;const y=crypto.scryptSync(pw,s,64).toString('hex');return crypto.timingSafeEqual(Buffer.from(x),Buffer.from(y))};
const wrap=f=>(a,b,c)=>f(a,b,c).catch(e=>{console.error(e);b.status(500).json({error:'server'})});
const U='u.id,u.name,u.email,u.role';
const user=async req=>{const t=(req.headers.authorization||'').replace('Bearer ','');if(!t)return null;const r=await db.q('SELECT '+U+' FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=$1',[t]);return r[0]||null};
const opt=wrap(async(req,res,next)=>{req.user=await user(req);next()});
const auth=wrap(async(req,res,next)=>{req.user=await user(req);if(!req.user)return res.status(401).json({error:'login'});next()});
const need=r=>(req,res,next)=>req.user.role===r?next():res.status(403).json({error:'forbidden'});
const admin=need('admin'),student=need('student');
const STAGES=['first','second','third'];
const LEVELS=['beginner','intermediate','advanced'];
const mkSession=async id=>{const t=crypto.randomBytes(24).toString('hex');await db.q('INSERT INTO sessions(token,user_id) VALUES($1,$2)',[t,id]);return t};
const page=()=>require('./page.js');
const S=(k,d='')=>db.q('SELECT v FROM settings WHERE k=$1',[k]).then(r=>r[0]?r[0].v:d);
app.get('/',(q,r)=>r.type('html').send(page()));
app.get('/admin',(q,r)=>r.type('html').send(page()));
app.get('/health',(q,r)=>r.json({ok:true}));
app.get('/api/settings',wrap(async(q,r)=>r.json({
  wa_number:await S('wa_number'),hero_t_en:await S('hero_t_en'),hero_s_en:await S('hero_s_en'),
  hero_t_ar:await S('hero_t_ar'),hero_s_ar:await S('hero_s_ar')})));
app.get('/api/subjects',wrap(async(q,r)=>r.json(await db.q('SELECT id,slug,name,name_ar FROM subjects ORDER BY position,id'))));
app.post('/api/register',wrap(async(req,res)=>{
  const {name,email,password}=req.body||{};
  if(!name||!email||!password||String(password).length<6||String(name).length>80)return res.status(400).json({error:'invalid'});
  const e=String(email).trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return res.status(400).json({error:'invalid'});
  if((await db.q('SELECT 1 FROM users WHERE email=$1',[e])).length)return res.status(409).json({error:'exists'});
  const u=(await db.q("INSERT INTO users(name,email,pass,role) VALUES($1,$2,$3,'student') RETURNING id,name,email,role",[String(name).trim(),e,hash(String(password))]))[0];
  res.json({token:await mkSession(u.id),user:u});
}));
app.post('/api/login',wrap(async(req,res)=>{
  const {email,password}=req.body||{};
  const r=await db.q('SELECT * FROM users WHERE email=$1',[String(email||'').trim().toLowerCase()]);
  if(!r[0]||!check(String(password||''),r[0].pass))return res.status(401).json({error:'bad'});
  const u=r[0];res.json({token:await mkSession(u.id),user:{id:u.id,name:u.name,email:u.email,role:u.role}});
}));
app.post('/api/logout',auth,wrap(async(req,res)=>{await db.q('DELETE FROM sessions WHERE token=$1',[(req.headers.authorization||'').replace('Bearer ','')]);res.json({ok:true})}));
app.get('/api/me',auth,(req,res)=>res.json(req.user));
const LIST=`SELECT c.id,c.title,c.subject,c.stage,c.level,c.lang,c.description,c.trial_video,c.published,c.teacher,(SELECT t.name FROM teachers t WHERE t.id=c.teacher) teacher_name,
 (SELECT count(*) FROM lessons l WHERE l.course_id=c.id)::int lessons,
 (SELECT count(*) FROM enrollments e WHERE e.course_id=c.id)::int learners,
 (SELECT count(*) FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.course_id=c.id AND p.user_id=$1)::int done,
 EXISTS(SELECT 1 FROM enrollments e WHERE e.course_id=c.id AND e.user_id=$1) enrolled
 FROM courses c`;
app.get('/api/courses',opt,wrap(async(req,res)=>{
  const uid=req.user?req.user.id:0,s=String(req.query.q||'').trim().toLowerCase(),sub=String(req.query.subject||''),lv=String(req.query.level||''),stg=String(req.query.stage||''),tch=+req.query.teacher||0;
  const rows=await db.q(LIST+" WHERE c.published AND ($2='' OR lower(c.title||' '||c.description) LIKE '%'||$2||'%') AND ($3='' OR c.subject=$3) AND ($4='' OR c.level=$4) AND ($5='' OR c.stage=$5) AND ($6=0 OR c.teacher=$6) ORDER BY c.position,c.id DESC",[uid,s,sub,lv,stg,tch]);
  res.json(rows);
}));
app.get('/api/my',auth,student,wrap(async(req,res)=>{
  res.json(await db.q(LIST+' WHERE EXISTS(SELECT 1 FROM enrollments e WHERE e.course_id=c.id AND e.user_id=$1) ORDER BY c.id DESC',[req.user.id]));
}));
app.get('/api/courses/:id',opt,wrap(async(req,res)=>{
  const uid=req.user?req.user.id:0,id=+req.params.id||0;
  const c=(await db.q(LIST+' WHERE c.id=$2 AND c.published',[uid,id]))[0];
  if(!c)return res.status(404).json({error:'none'});
  const ls=await db.q('SELECT l.id,l.title,l.video_url,l.body,l.position,coalesce(l.free,false) free,EXISTS(SELECT 1 FROM progress p WHERE p.lesson_id=l.id AND p.user_id=$1) done FROM lessons l WHERE l.course_id=$2 ORDER BY l.position,l.id',[uid,id]);
  const fi=ls.findIndex(l=>l.free),fidx=fi>=0?fi:0;
  const tch=(await db.q('SELECT id,name,bio,subject,is_demo FROM teachers WHERE id=$1',[c.teacher||0]))[0]||null;
  const qs=(await db.q('SELECT id,q,options FROM questions WHERE course_id=$1 ORDER BY id',[id])).map(x=>({id:x.id,q:x.q,options:JSON.parse(x.options)}));
  const best=uid?(await db.q('SELECT max(score) s,max(total) t FROM attempts WHERE user_id=$1 AND course_id=$2',[uid,id]))[0]:null;
  const canSee=c.enrolled;
  const rq=uid?(await db.q('SELECT status FROM subs WHERE student_id=$1 AND course_id=$2 ORDER BY id DESC LIMIT 1',[uid,id]))[0]:null;
  const doneCount=ls.filter(l=>l.done).length;
  const completed=!!canSee&&ls.length>0&&doneCount===ls.length;
  res.json({...c,completed,done_count:doneCount,teacher_info:tch,request:rq?rq.status:null,lessons_list:ls.map((l,i)=>canSee?{...l,free:l.free||i===fidx}:i===fidx?{...l,free:true}:{id:l.id,title:l.title,position:l.position,free:false,locked:true}),questions:qs.length&&canSee?qs:[],question_count:qs.length,best});
}));
const enrolledIn=async(uid,lid)=>(await db.q('SELECT l.id,l.course_id FROM lessons l JOIN enrollments e ON e.course_id=l.course_id AND e.user_id=$1 WHERE l.id=$2',[uid,lid]))[0];
app.get('/api/lessons/:id/qa',auth,wrap(async(req,res)=>{
  const lid=+req.params.id||0;
  const l=await enrolledIn(req.user.id,lid);
  if(!l&&req.user.role!=='admin')return res.status(403).json({error:'forbidden'});
  res.json(await db.q(`SELECT q.id,q.body,q.answer,q.answered_at,q.created_at,q.user_id,u.name FROM qa q JOIN users u ON u.id=q.user_id WHERE q.lesson_id=$1 ORDER BY q.id DESC LIMIT 50`,[lid]));
}));
app.post('/api/lessons/:id/ask',auth,student,wrap(async(req,res)=>{
  const body=String((req.body||{}).body||'').trim();
  if(!body||body.length>1200)return res.status(400).json({error:'invalid'});
  const l=await enrolledIn(req.user.id,+req.params.id||0);
  if(!l)return res.status(403).json({error:'forbidden'});
  await db.q('INSERT INTO qa(lesson_id,user_id,body) VALUES($1,$2,$3)',[l.id,req.user.id,body]);
  res.json({ok:true});
}));
app.get('/api/messages',auth,wrap(async(req,res)=>{
  await db.q('UPDATE dm SET read_by_student=true WHERE user_id=$1 AND from_admin',[req.user.id]);
  const rs=await db.q('SELECT id,from_admin,body,created_at FROM dm WHERE user_id=$1 ORDER BY id DESC LIMIT 100',[req.user.id]);
  res.json(rs.reverse());
}));
app.post('/api/messages',auth,student,wrap(async(req,res)=>{
  const body=String((req.body||{}).body||'').trim();
  if(!body||body.length>1500)return res.status(400).json({error:'invalid'});
  await db.q('INSERT INTO dm(user_id,from_admin,body,read_by_student) VALUES($1,false,$2,true)',[req.user.id,body]);
  res.json({ok:true});
}));
app.get('/api/admin/qa',auth,admin,wrap(async(req,res)=>{
  const open=req.query.filter==='open';
  const where=open?"WHERE coalesce(q.answer,'')='' ":"";
  res.json(await db.q(`SELECT q.id,q.body,q.answer,q.created_at,q.answered_at,q.lesson_id,l.title lesson,u.name,u.email FROM qa q JOIN lessons l ON l.id=q.lesson_id JOIN users u ON u.id=q.user_id ${where}ORDER BY (coalesce(q.answer,'')='') DESC, q.id DESC LIMIT 200`));
}));
app.post('/api/admin/qa/:id/answer',auth,admin,wrap(async(req,res)=>{
  const answer=String((req.body||{}).answer||'').trim();
  if(!answer||answer.length>1500)return res.status(400).json({error:'invalid'});
  await db.q('UPDATE qa SET answer=$1,answered_at=now() WHERE id=$2',[answer,+req.params.id||0]);
  res.json({ok:true});
}));
app.get('/api/admin/threads',auth,admin,wrap(async(req,res)=>{
  res.json(await db.q(`SELECT u.id,u.name,u.email,
   (SELECT count(*) FROM dm m WHERE m.user_id=u.id AND NOT m.from_admin AND NOT m.read_by_admin)::int unread,
   (SELECT m.body FROM dm m WHERE m.user_id=u.id ORDER BY m.id DESC LIMIT 1) last,
   (SELECT m.created_at FROM dm m WHERE m.user_id=u.id ORDER BY m.id DESC LIMIT 1) last_at
   FROM users u WHERE u.role='student' AND EXISTS(SELECT 1 FROM dm m WHERE m.user_id=u.id) ORDER BY last_at DESC NULLS LAST LIMIT 200`));
}));
app.get('/api/admin/thread/:id',auth,admin,wrap(async(req,res)=>{
  const id=+req.params.id||0;
  await db.q('UPDATE dm SET read_by_admin=true WHERE user_id=$1 AND NOT from_admin',[id]);
  res.json(await db.q('SELECT id,from_admin,body,created_at FROM dm WHERE user_id=$1 ORDER BY id LIMIT 200',[id]));
}));
app.post('/api/admin/thread/:id',auth,admin,wrap(async(req,res)=>{
  const body=String((req.body||{}).body||'').trim();
  if(!body||body.length>1500)return res.status(400).json({error:'invalid'});
  await db.q('INSERT INTO dm(user_id,from_admin,body,read_by_admin) VALUES($1,true,$2,true)',[+req.params.id||0,body]);
  res.json({ok:true});
}));
app.post('/api/lessons/:id/complete',auth,student,wrap(async(req,res)=>{
  const l=(await db.q('SELECT l.id FROM lessons l JOIN enrollments e ON e.course_id=l.course_id AND e.user_id=$1 WHERE l.id=$2',[req.user.id,+req.params.id||0]))[0];
  if(!l)return res.status(403).json({error:'forbidden'});
  await db.q('INSERT INTO progress(user_id,lesson_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[req.user.id,l.id]);res.json({ok:true});
}));
app.post('/api/lessons/:id/view',auth,student,wrap(async(req,res)=>{
  const lid=+req.params.id||0;
  const l=(await db.q(`SELECT l.id FROM lessons l
   LEFT JOIN enrollments e ON e.course_id=l.course_id AND e.user_id=$1
   WHERE l.id=$2 AND (e.user_id IS NOT NULL OR coalesce(l.free,false)
    OR l.id=(SELECT id FROM lessons WHERE course_id=l.course_id ORDER BY position,id LIMIT 1))`,[req.user.id,lid]))[0];
  if(!l)return res.status(403).json({error:'locked'});
  await db.q('INSERT INTO lesson_views(user_id,lesson_id) VALUES($1,$2) ON CONFLICT(user_id,lesson_id) DO UPDATE SET views=lesson_views.views+1,last_seen=now()',[req.user.id,lid]);
  res.json({ok:true});
}));
app.post('/api/courses/:id/quiz',auth,student,wrap(async(req,res)=>{
  const id=+req.params.id||0;
  if(!(await db.q('SELECT 1 FROM enrollments WHERE user_id=$1 AND course_id=$2',[req.user.id,id])).length)return res.status(403).json({error:'forbidden'});
  const qs=await db.q('SELECT id,correct,explain FROM questions WHERE course_id=$1 ORDER BY id',[id]);
  if(!qs.length)return res.status(400).json({error:'none'});
  const a=(req.body||{}).answers||{};let score=0;
  const review=qs.map(x=>{const ok=Number(a[x.id])===x.correct;if(ok)score++;return{id:x.id,ok,correct:x.correct,explain:x.explain}});
  await db.q('INSERT INTO attempts(user_id,course_id,score,total) VALUES($1,$2,$3,$4)',[req.user.id,id,score,qs.length]);
  res.json({score,total:qs.length,review});
}));
app.post('/api/subscribe',auth,student,wrap(async(req,res)=>{
  const b=req.body||{},cid=+b.course_id||0;
  const c=(await db.q('SELECT id,stage FROM courses WHERE id=$1 AND published',[cid]))[0];
  if(!c)return res.status(404).json({error:'none'});
  if((await db.q("SELECT 1 FROM subs WHERE student_id=$1 AND course_id=$2 AND status IN ('pending','approved')",[req.user.id,cid])).length)return res.status(409).json({error:'exists'});
  if((await db.q('SELECT 1 FROM enrollments WHERE user_id=$1 AND course_id=$2',[req.user.id,cid])).length)return res.status(409).json({error:'exists'});
  const age=+b.age||0,nid=String(b.national_id||'').replace(/[^0-9]/g,'').slice(0,20),stg=STAGES.includes(b.stage)?b.stage:c.stage;
  await db.q('INSERT INTO subs(student_id,stage,course_id,school,phone,note,age,national_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8)',[req.user.id,stg,cid,String(b.school||'').slice(0,120),String(b.phone||'').slice(0,40),String(b.note||'').slice(0,600),age>0&&age<120?age:null,nid]);
  res.json({ok:true});
}));
app.get('/api/subs',auth,student,wrap(async(req,res)=>{
  const requests=await db.q(`SELECT s.id,s.stage,s.status,s.created_at,s.course_id,c.title course,c.subject
    FROM subs s LEFT JOIN courses c ON c.id=s.course_id WHERE s.student_id=$1 ORDER BY s.id DESC LIMIT 50`,[req.user.id]);
  res.json({requests,pending:requests.filter(r=>r.status==='pending').length});
}));

// ---------- teachers (content, not accounts) ----------
app.get('/api/teachers',wrap(async(req,res)=>{
  const sub=String(req.query.subject||'');
  res.json(await db.q(`SELECT t.id,t.name,t.bio,t.subject,t.is_demo,
   (SELECT count(*) FROM courses c WHERE c.teacher=t.id AND c.published)::int courses
   FROM teachers t WHERE ($1='' OR t.subject=$1) ORDER BY t.position,t.id`,[sub]));
}));
app.get('/api/teachers/:id',opt,wrap(async(req,res)=>{
  const uid=req.user?req.user.id:0,id=+req.params.id||0;
  const t=(await db.q('SELECT id,name,bio,subject,is_demo FROM teachers WHERE id=$1',[id]))[0];
  if(!t)return res.status(404).json({error:'none'});
  const courses=await db.q(LIST+' WHERE c.published AND c.teacher=$2 ORDER BY c.position,c.id DESC',[uid,id]);
  res.json({teacher:t,courses});
}));
app.get('/api/admin/teachers',auth,admin,wrap(async(req,res)=>{
  res.json(await db.q(`SELECT t.id,t.name,t.bio,t.subject,t.is_demo,t.position,
   (SELECT count(*) FROM courses c WHERE c.teacher=t.id)::int courses,
   (SELECT count(*) FROM lessons l JOIN courses c2 ON c2.id=l.course_id WHERE c2.teacher=t.id)::int lessons
   FROM teachers t ORDER BY t.subject,t.position,t.id`));
}));
app.get('/api/admin/teacher/:id',auth,admin,wrap(async(req,res)=>{
  const id=+req.params.id||0;
  const t=(await db.q('SELECT id,name,bio,subject,is_demo FROM teachers WHERE id=$1',[id]))[0];
  if(!t)return res.status(404).json({error:'none'});
  const courses=await db.q(`SELECT c.id,c.title,c.subject,c.stage,c.level,c.description,c.published,c.trial_video,c.position,
   (SELECT count(*) FROM lessons l WHERE l.course_id=c.id)::int lessons,
   (SELECT count(*) FROM questions q WHERE q.course_id=c.id)::int questions,
   (SELECT count(*) FROM enrollments e WHERE e.course_id=c.id)::int learners
   FROM courses c WHERE c.teacher=$1 ORDER BY c.position,c.id DESC`,[id]);
  const lessons=await db.q(`SELECT l.id,l.course_id,l.title,l.video_url,l.body,l.free,l.position
   FROM lessons l JOIN courses c ON c.id=l.course_id WHERE c.teacher=$1 ORDER BY l.position,l.id`,[id]);
  res.json({teacher:t,courses,lessons});
}));
app.post('/api/admin/teachers',auth,admin,wrap(async(req,res)=>{
  const b=req.body||{},id=+b.id||0,name=String(b.name||'').trim(),sub=String(b.subject||'').trim();
  if(!name||name.length>120||!sub)return res.status(400).json({error:'invalid'});
  const bio=String(b.bio||'').slice(0,900);
  if(id)await db.q('UPDATE teachers SET name=$1,bio=$2,subject=$3 WHERE id=$4',[name,bio,sub,id]);
  else await db.q('INSERT INTO teachers(name,bio,subject,is_demo) VALUES($1,$2,$3,$4)',[name,bio,sub,!!b.is_demo]);
  res.json({ok:true});
}));
app.post('/api/admin/teachers/:id/delete',auth,admin,wrap(async(req,res)=>{
  const id=+req.params.id||0;
  await db.q('DELETE FROM courses WHERE teacher=$1',[id]);
  await db.q('DELETE FROM teachers WHERE id=$1',[id]);
  res.json({ok:true});
}));
const DEMO={
 physics:['أ. محمد عبد الرحمن','أ. نهى الشريف','أ. طارق الجندي'],
 chemistry:['أ. سارة إبراهيم','أ. هشام الديب','أ. مي عبد الله'],
 biology:['أ. أحمد فتحي','أ. رانيا سليم','أ. كريم أبو زيد'],
 mathematics:['أ. هالة منصور','أ. شريف العشري','أ. دينا مصطفى'],
 arabic:['أ. خالد السيد','أ. منى الحلواني','أ. سامح رشدي'],
 english:['أ. نورا حسن','أ. عمرو لطفي','أ. ريم فؤاد'],
 french:['أ. مينا عادل','أ. جورج سمير','أ. ماريان نبيل'],
 geology:['أ. ياسر كمال','أ. سلوى حجازي','أ. أشرف بدوي'],
 history:['أ. دعاء رمضان','أ. حسام الشامي','أ. نادية عزت'],
 geography:['أ. عمرو صبري','أ. وليد فهمي','أ. أمل زكي'],
 philosophy:['أ. إيمان لطفي','أ. مجدي شاكر','أ. سلمى نجيب'],
 computer:['أ. زياد مصطفى','أ. مروان عاطف','أ. يارا سمير']
};
const DEMOBIO={
 physics:'شرح الفيزياء بأسلوب مبسط مع مسائل متدرجة ومراجعات دورية.',
 chemistry:'الكيمياء بالفهم قبل الحفظ، مع حل أسئلة الامتحانات خطوة بخطوة.',
 biology:'أحياء بالرسوم والتجارب، ومراجعات سريعة قبل الامتحان.',
 mathematics:'رياضيات من الأساسيات إلى أسئلة الامتحان، بحل مشترك لكل مسألة.',
 arabic:'نحو وبلاغة وأدب، بتدريب على أسئلة الامتحان وصياغة الإجابة.',
 english:'قواعد وقراءة وتدريب على أسئلة الامتحان في الإنجليزي.',
 french:'تأسيس الفرنساوي من الأول، قراءة ومحادثة بسيطة.',
 geology:'جيولوجيا بالخرائط والصور، ومراجعة نهائية مرتبة.',
 history:'تاريخ بسرد منظم وتلخيص للأحداث والشخصيات المهمة.',
 geography:'جغرافيا بخرائط ومفاهيم، وتدريب على أسئلة الامتحان.',
 philosophy:'فلسفة ومنطق، شرح المقالات وأسئلة التفكير.',
 computer:'أساسيات البرمجة ومهارات الحاسب، بأمثلة عملية.'
};
app.post('/api/admin/teachers/demo',auth,admin,wrap(async(req,res)=>{
  const subs=await db.q('SELECT slug FROM subjects ORDER BY position,id');
  let made=0;
  for(const row of subs){
    const names=DEMO[row.slug]||[];
    const bio=DEMOBIO[row.slug]||'مدرس تجريبي لعرض شكل المنصة.';
    const have=(await db.q('SELECT count(*)::int n FROM teachers WHERE subject=$1 AND is_demo',[row.slug]))[0].n;
    const subjName=(await db.q('SELECT name_ar,name FROM subjects WHERE slug=$1',[row.slug]))[0]||{name:row.slug};
    for(let i=have;i<3;i++){
      const nm=names[i]||('مدرس تجريبي '+(i+1));
      const tr=(await db.q('INSERT INTO teachers(name,bio,subject,is_demo,position) VALUES($1,$2,$3,true,$4) RETURNING id',[nm,bio,row.slug,i]))[0];
      const cr=(await db.q("INSERT INTO courses(title,subject,stage,level,description,published,lang,teacher) VALUES($1,$2,'first','beginner',$3,true,'ar',$4) RETURNING id",['دورة تجريبية — '+(subjName.name_ar||subjName.name),row.slug,'دورة للعرض فقط: درس مجاني ثم دروس مقفلة، يمكن حذفها بضغطة من لوحة الإدارة.',tr.id]))[0];
      const ls=[['الدرس الأول — مقدمة (مجاني)',true],['الدرس الثاني',false],['الدرس الثالث',false]];
      let pos=0;
      for(const [lt,fr] of ls){await db.q('INSERT INTO lessons(course_id,title,body,position,free) VALUES($1,$2,$3,$4,$5)',[cr.id,lt,'نص تجريبي لعرض شكل الدرس.',pos++,fr])}
      made++;
    }
  }
  res.json({ok:true,made});
}));
app.post('/api/admin/teachers/demo-clear',auth,admin,wrap(async(req,res)=>{
  await db.q('DELETE FROM courses WHERE teacher IN (SELECT id FROM teachers WHERE is_demo)');
  await db.q('DELETE FROM teachers WHERE is_demo');
  res.json({ok:true});
}));
// ---------- admin ----------
const adminState=async()=>({hasAdmin:(await db.q("SELECT 1 FROM users WHERE role='admin' LIMIT 1")).length>0});
app.get('/api/admin/state',wrap(async(q,r)=>r.json(await adminState())));
app.post('/api/admin/claim',wrap(async(req,res)=>{
  if((await adminState()).hasAdmin)return res.status(403).json({error:'closed'});
  const {name,email,password}=req.body||{};
  if(!name||!email||!password||String(password).length<8)return res.status(400).json({error:'invalid'});
  const e=String(email).trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return res.status(400).json({error:'invalid'});
  const u=(await db.q("INSERT INTO users(name,email,pass,role) VALUES($1,$2,$3,'admin') RETURNING id,name,email,role",[String(name).trim(),e,hash(String(password))]))[0];
  res.json({token:await mkSession(u.id),user:u});
}));
app.get('/api/admin/summary',auth,admin,wrap(async(req,res)=>{
  const t=(await db.q(`SELECT
   (SELECT count(*) FROM users WHERE role='student')::int students,
   (SELECT count(*) FROM courses)::int courses,
   (SELECT count(*) FROM courses WHERE published)::int published,
   (SELECT count(*) FROM lessons)::int lessons,
   (SELECT count(*) FROM questions)::int questions,
   (SELECT count(*) FROM enrollments)::int enrollments,
   (SELECT count(*) FROM attempts)::int attempts,
   (SELECT round(100.0*sum(score)/nullif(sum(total),0))::int FROM attempts) avg_score,
   (SELECT count(*) FROM subs WHERE status='pending')::int pending`))[0];
  const recent=await db.q(`SELECT s.id,s.stage,s.school,s.phone,s.note,s.status,s.created_at,s.age,CASE WHEN coalesce(s.national_id,'')<>'' THEN '**** '||right(s.national_id,4) ELSE '' END nid,u.name,u.email,c.title course
    FROM subs s JOIN users u ON u.id=s.student_id LEFT JOIN courses c ON c.id=s.course_id ORDER BY s.id DESC LIMIT 8`);
  res.json({totals:t,recent});
}));
app.get('/api/admin/courses',auth,admin,wrap(async(req,res)=>{
  res.json(await db.q(`SELECT c.id,c.title,c.subject,c.stage,c.level,c.description,c.trial_video,c.published,c.position,c.teacher,(SELECT t.name FROM teachers t WHERE t.id=c.teacher) teacher_name,
   (SELECT count(*) FROM lessons l WHERE l.course_id=c.id)::int lessons,
   (SELECT count(*) FROM questions q WHERE q.course_id=c.id)::int questions,
   (SELECT count(*) FROM enrollments e WHERE e.course_id=c.id)::int learners
   FROM courses c ORDER BY c.position,c.id DESC`));
}));
const saveCourse=async(req,res)=>{
  const b=req.body||{},id=+b.id||0;
  const title=String(b.title||'').trim(),subject=String(b.subject||'').trim();
  if(!title||title.length>140||!subject)return res.status(400).json({error:'invalid'});
  const tv=String(b.trial_video||'').trim();
  if(tv&&!/^https:\/\//.test(tv))return res.status(400).json({error:'invalid'});
  const st=STAGES.includes(b.stage)?b.stage:'first',lv=LEVELS.includes(b.level)?b.level:'beginner';
  const tch=+b.teacher||0;
  if(id)await db.q('UPDATE courses SET title=$1,subject=$2,stage=$3,level=$4,description=$5,trial_video=$6,published=$7,teacher=$9 WHERE id=$8',[title,subject,st,lv,String(b.description||'').slice(0,1500),tv,!!b.published,id,tch||null]);
  else await db.q('INSERT INTO courses(title,subject,stage,level,description,trial_video,published,lang,teacher) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)',[title,subject,st,lv,String(b.description||'').slice(0,1500),tv,!!b.published,String(b.lang||'ar').slice(0,5),tch||null]);
  res.json({ok:true});
};
app.post('/api/admin/courses',auth,admin,wrap(saveCourse));
app.post('/api/admin/courses/:id/delete',auth,admin,wrap(async(req,res)=>{await db.q('DELETE FROM courses WHERE id=$1',[+req.params.id||0]);res.json({ok:true})}));
app.get('/api/admin/courses/:id',auth,admin,wrap(async(req,res)=>{
  const id=+req.params.id||0;
  const c=(await db.q('SELECT * FROM courses WHERE id=$1',[id]))[0];
  if(!c)return res.status(404).json({error:'none'});
  const lessons=await db.q('SELECT id,title,video_url,body,position FROM lessons WHERE course_id=$1 ORDER BY position,id',[id]);
  const questions=await db.q('SELECT id,q,options,correct,explain FROM questions WHERE course_id=$1 ORDER BY id',[id]).then(rs=>rs.map(x=>({...x,options:JSON.parse(x.options)})));
  const learners=await db.q('SELECT u.name,u.email,e.created_at FROM enrollments e JOIN users u ON u.id=e.user_id WHERE e.course_id=$1 ORDER BY e.created_at DESC LIMIT 100',[id]);
  const stat=(await db.q(`SELECT
    (SELECT count(*) FROM enrollments e WHERE e.course_id=$1)::int learners,
    (SELECT count(*) FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.course_id=$1)::int completions,
    (SELECT count(*) FROM attempts a WHERE a.course_id=$1)::int attempts,
    (SELECT round(100.0*sum(a.score)/nullif(sum(a.total),0))::int FROM attempts a WHERE a.course_id=$1) avg_score`,[id]))[0];
  const bars=await db.q('SELECT l.id,l.title,(SELECT count(*) FROM progress p WHERE p.lesson_id=l.id)::int done FROM lessons l WHERE l.course_id=$1 ORDER BY l.position,l.id',[id]);
  res.json({course:c,lessons,questions,learners,stat,bars});
}));
app.post('/api/admin/courses/:id/lessons',auth,admin,wrap(async(req,res)=>{
  const id=+req.params.id||0,b=req.body||{},title=String(b.title||'').trim();
  if(!title)return res.status(400).json({error:'invalid'});
  const v=String(b.video_url||'').trim();if(v&&!/^https:\/\//.test(v))return res.status(400).json({error:'invalid'});
  const n=(await db.q('SELECT count(*)::int n FROM lessons WHERE course_id=$1',[id]))[0].n;
  await db.q('INSERT INTO lessons(course_id,title,video_url,body,position,free) VALUES($1,$2,$3,$4,$5,$6)',[id,title.slice(0,180),v,String(b.body||'').slice(0,40000),n,!!b.free]);
  res.json({ok:true});
}));
app.post('/api/admin/lessons/:id',auth,admin,wrap(async(req,res)=>{
  const id=+req.params.id||0,b=req.body||{};
  const v=String(b.video_url||'').trim();if(v&&!/^https:\/\//.test(v))return res.status(400).json({error:'invalid'});
  await db.q('UPDATE lessons SET title=$1,video_url=$2,body=$3,position=$4,free=$6 WHERE id=$5',[String(b.title||'').slice(0,180),v,String(b.body||'').slice(0,40000),+b.position||0,id,!!b.free]);
  res.json({ok:true});
}));
app.post('/api/admin/lessons/:id/delete',auth,admin,wrap(async(req,res)=>{await db.q('DELETE FROM lessons WHERE id=$1',[+req.params.id||0]);res.json({ok:true})}));
app.post('/api/admin/courses/:id/questions',auth,admin,wrap(async(req,res)=>{
  const id=+req.params.id||0,b=req.body||{};
  const o=Array.isArray(b.options)?b.options.map(x=>String(x).trim()).filter(Boolean):[];
  if(!b.q||o.length<2||!(b.correct>=0&&b.correct<o.length))return res.status(400).json({error:'invalid'});
  await db.q('INSERT INTO questions(course_id,q,options,correct,explain) VALUES($1,$2,$3,$4,$5)',[id,String(b.q).slice(0,600),JSON.stringify(o),+b.correct,String(b.explain||'').slice(0,600)]);
  res.json({ok:true});
}));
app.post('/api/admin/questions/:id/delete',auth,admin,wrap(async(req,res)=>{await db.q('DELETE FROM questions WHERE id=$1',[+req.params.id||0]);res.json({ok:true})}));
app.get('/api/admin/students',auth,admin,wrap(async(req,res)=>{
  res.json(await db.q(`SELECT u.id,u.name,u.email,u.created_at,
   (SELECT count(*) FROM enrollments e WHERE e.user_id=u.id)::int courses,
   (SELECT count(*) FROM subs s WHERE s.student_id=u.id AND s.status='pending')::int pending,
   (SELECT count(*) FROM subs s WHERE s.student_id=u.id AND s.status='approved')::int approved,
   (SELECT string_agg(c.title,' · ' ORDER BY c.id) FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=u.id) course_titles
   FROM users u WHERE u.role='student' ORDER BY u.id DESC LIMIT 500`));
}));
app.get('/api/admin/students/:id',auth,admin,wrap(async(req,res)=>{
  const uid=+req.params.id||0;
  const u=(await db.q("SELECT id,name,email,created_at FROM users WHERE id=$1 AND role='student'",[uid]))[0];
  if(!u)return res.status(404).json({error:'notfound'});
  const subs=await db.q(`SELECT s.id,s.status,s.stage,s.school,s.phone,s.age,s.created_at,c.title course,
   CASE WHEN coalesce(s.national_id,'')='' THEN '' ELSE '****'||right(s.national_id,4) END nid
   FROM subs s LEFT JOIN courses c ON c.id=s.course_id WHERE s.student_id=$1 ORDER BY s.id DESC`,[uid]);
  const cs=await db.q('SELECT c.id,c.title,c.subject,c.stage FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=$1 ORDER BY c.id',[uid]);
  const courses=[];
  for(const c of cs){
    const ls=await db.q(`SELECT l.id,l.title,l.position,
     EXISTS(SELECT 1 FROM lesson_views v WHERE v.lesson_id=l.id AND v.user_id=$1) viewed,
     (SELECT v.views FROM lesson_views v WHERE v.lesson_id=l.id AND v.user_id=$1) views,
     (SELECT v.last_seen FROM lesson_views v WHERE v.lesson_id=l.id AND v.user_id=$1) last_seen,
     EXISTS(SELECT 1 FROM progress p WHERE p.lesson_id=l.id AND p.user_id=$1) done
     FROM lessons l WHERE l.course_id=$2 ORDER BY l.position,l.id`,[uid,c.id]);
    courses.push({...c,lessons:ls.map(l=>({...l,watched:!!(l.viewed||l.done)})),watched:ls.filter(l=>l.viewed||l.done).length,total:ls.length});
  }
  res.json({student:u,subs,courses});
}));
app.post('/api/admin/students/:id/delete',auth,admin,wrap(async(req,res)=>{await db.q("DELETE FROM users WHERE id=$1 AND role='student'",[+req.params.id||0]);res.json({ok:true})}));
app.get('/api/admin/subs',auth,admin,wrap(async(req,res)=>{
  const st=String(req.query.status||'');
  res.json(await db.q(`SELECT s.id,s.stage,s.school,s.phone,s.note,s.status,s.created_at,s.age,CASE WHEN coalesce(s.national_id,'')<>'' THEN '**** '||right(s.national_id,4) ELSE '' END nid,u.name,u.email,c.title course,c.id course_id
   FROM subs s JOIN users u ON u.id=s.student_id LEFT JOIN courses c ON c.id=s.course_id
   WHERE ($1='' OR s.status=$1) ORDER BY CASE s.status WHEN 'pending' THEN 0 ELSE 1 END,s.id DESC LIMIT 200`,[st]));
}));
app.post('/api/admin/subs/:id/approve',auth,admin,wrap(async(req,res)=>{
  const s=(await db.q('SELECT * FROM subs WHERE id=$1',[+req.params.id||0]))[0];
  if(!s)return res.status(404).json({error:'none'});
  await db.q("UPDATE subs SET status='approved' WHERE id=$1",[s.id]);
  if(s.course_id)await db.q('INSERT INTO enrollments(user_id,course_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[s.student_id,s.course_id]);
  else await db.q('INSERT INTO enrollments(user_id,course_id) SELECT $1,c.id FROM courses c WHERE c.published AND c.stage=$2 ON CONFLICT DO NOTHING',[s.student_id,s.stage]);
  res.json({ok:true});
}));
app.post('/api/admin/subs/:id/reject',auth,admin,wrap(async(req,res)=>{await db.q("UPDATE subs SET status='rejected' WHERE id=$1",[+req.params.id||0]);res.json({ok:true})}));
app.get('/api/admin/subjects',auth,admin,wrap(async(req,res)=>res.json(await db.q(`SELECT s.id,s.slug,s.name,s.name_ar,(SELECT count(*) FROM courses c WHERE c.subject=s.slug)::int courses FROM subjects s ORDER BY s.position,s.id`))));
app.post('/api/admin/subjects',auth,admin,wrap(async(req,res)=>{
  const b=req.body||{},name=String(b.name||'').trim(),nameAr=String(b.name_ar||'').trim();
  if(!name)return res.status(400).json({error:'invalid'});
  const slug=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||('s'+Date.now());
  if((await db.q('SELECT 1 FROM subjects WHERE slug=$1',[slug])).length)return res.status(409).json({error:'exists'});
  const n=(await db.q('SELECT coalesce(max(position),0)+1 p FROM subjects'))[0].p;
  await db.q('INSERT INTO subjects(slug,name,name_ar,position) VALUES($1,$2,$3,$4)',[slug,name.slice(0,60),nameAr.slice(0,60),n]);
  res.json({ok:true,slug});
}));
app.post('/api/admin/subjects/:id/delete',auth,admin,wrap(async(req,res)=>{
  const s=(await db.q('SELECT * FROM subjects WHERE id=$1',[+req.params.id||0]))[0];
  if(!s)return res.status(404).json({error:'none'});
  if((await db.q('SELECT 1 FROM courses WHERE subject=$1 LIMIT 1',[s.slug])).length)return res.status(409).json({error:'inuse'});
  await db.q('DELETE FROM subjects WHERE id=$1',[s.id]);res.json({ok:true});
}));
app.post('/api/admin/password',auth,admin,wrap(async(req,res)=>{
  const {current,next}=req.body||{};
  if(!next||String(next).length<8)return res.status(400).json({error:'invalid'});
  const u=(await db.q('SELECT pass FROM users WHERE id=$1',[req.user.id]))[0];
  if(!check(String(current||''),u.pass))return res.status(400).json({error:'bad'});
  await db.q('UPDATE users SET pass=$1 WHERE id=$2',[hash(String(next)),req.user.id]);
  res.json({ok:true});
}));
app.get('/api/admin/settings',auth,admin,wrap(async(req,res)=>{
  const rows=await db.q('SELECT k,v FROM settings');
  const o={};for(const r of rows)o[r.k]=r.v;res.json(o);
}));
app.post('/api/admin/settings',auth,admin,wrap(async(req,res)=>{
  const b=req.body||{};
  const ok=['wa_number','hero_t_en','hero_s_en','hero_t_ar','hero_s_ar'];
  for(const k of ok)if(typeof b[k]==='string')await db.q('INSERT INTO settings(k,v) VALUES($1,$2) ON CONFLICT(k) DO UPDATE SET v=excluded.v',[k,b[k].slice(0,600)]);
  res.json({ok:true});
}));
const ready=(async()=>{await db.init(()=>require('./seed')(db))})();
module.exports=app;app.app=app;app.ready=ready;
if(require.main===module){ready.then(()=>app.listen(process.env.PORT||3000,()=>console.log('up')))}
