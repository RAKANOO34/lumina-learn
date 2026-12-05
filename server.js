const express=require('express'),crypto=require('crypto');
const db=require('./db');
const app=express();app.use(express.json({limit:'1mb'}));app.use((q,r,n)=>ready.then(()=>n(),e=>{console.error(e);r.status(500).json({error:'server'})}));
const hash=(pw,salt=crypto.randomBytes(16).toString('hex'))=>salt+':'+crypto.scryptSync(pw,salt,64).toString('hex');
const check=(pw,h)=>{const [s,x]=String(h).split(':');if(!x||x.length!==128)return false;const y=crypto.scryptSync(pw,s,64).toString('hex');return crypto.timingSafeEqual(Buffer.from(x),Buffer.from(y))};
const wrap=f=>(a,b,c)=>f(a,b,c).catch(e=>{console.error(e);b.status(500).json({error:'server'})});
const F='u.id,u.name,u.email,u.role,u.headline,u.bio,u.subject,u.stages,u.trial_video';
const user=async req=>{const t=(req.headers.authorization||'').replace('Bearer ','');if(!t)return null;const r=await db.q('SELECT '+F+' FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=$1',[t]);return r[0]||null};
const opt=wrap(async(req,res,next)=>{req.user=await user(req);next()});
const auth=wrap(async(req,res,next)=>{req.user=await user(req);if(!req.user)return res.status(401).json({error:'login'});next()});
const need=r=>(req,res,next)=>req.user.role===r?next():res.status(403).json({error:'forbidden'});
const SUBJECTS=['physics','chemistry','biology','mathematics','arabic','english','french','geology','history','geography','philosophy','psychology','computer'];
const LEVELS=['beginner','intermediate','advanced'];
const STAGES=['first','second','third'];
const mkSession=async id=>{const t=crypto.randomBytes(24).toString('hex');await db.q('INSERT INTO sessions(token,user_id) VALUES($1,$2)',[t,id]);return t};
const page=()=>require('./page.js');
app.get('/',(q,r)=>r.type('html').send(page()));
app.get('/health',(q,r)=>r.json({ok:true}));
app.get('/api/meta',(q,r)=>r.json({subjects:SUBJECTS,levels:LEVELS,stages:STAGES}));
app.post('/api/register',wrap(async(req,res)=>{
  const {name,email,password,role}=req.body||{};
  if(!name||!email||!password||String(password).length<6||String(name).length>80)return res.status(400).json({error:'invalid'});
  const e=String(email).trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return res.status(400).json({error:'invalid'});
  if((await db.q('SELECT 1 FROM users WHERE email=$1',[e])).length)return res.status(409).json({error:'exists'});
  const r=role==='teacher'?'teacher':'student';
  const u=(await db.q('INSERT INTO users(name,email,pass,role) VALUES($1,$2,$3,$4) RETURNING '+F.replace(/u\./g,''),[String(name).trim(),e,hash(String(password)),r]))[0];
  res.json({token:await mkSession(u.id),user:u});
}));
app.post('/api/login',wrap(async(req,res)=>{
  const {email,password}=req.body||{};
  const r=await db.q('SELECT * FROM users WHERE email=$1',[String(email||'').trim().toLowerCase()]);
  if(!r[0]||!check(String(password||''),r[0].pass))return res.status(401).json({error:'bad'});
  const u=r[0];res.json({token:await mkSession(u.id),user:{id:u.id,name:u.name,email:u.email,role:u.role,headline:u.headline,bio:u.bio,subject:u.subject,stages:u.stages,trial_video:u.trial_video}});
}));
app.post('/api/logout',auth,wrap(async(req,res)=>{await db.q('DELETE FROM sessions WHERE token=$1',[(req.headers.authorization||'').replace('Bearer ','')]);res.json({ok:true})}));
app.get('/api/me',auth,(req,res)=>res.json(req.user));
app.post('/api/me/profile',auth,need('teacher'),wrap(async(req,res)=>{
  const b=req.body||{};
  const subject=SUBJECTS.includes(b.subject)?b.subject:'';
  const st=Array.isArray(b.stages)?b.stages.filter(x=>STAGES.includes(x)).join(','):'';
  const tv=String(b.trial_video||'').trim();
  if(tv&&!/^https:\/\//.test(tv))return res.status(400).json({error:'invalid'});
  await db.q('UPDATE users SET headline=$1,bio=$2,subject=$3,stages=$4,trial_video=$5 WHERE id=$6',[String(b.headline||'').slice(0,120),String(b.bio||'').slice(0,1500),subject,st,tv,req.user.id]);
  const me=(await db.q('SELECT '+F+' FROM users u WHERE u.id=$1',[req.user.id]))[0];
  res.json({ok:true,user:me});
}));
app.get('/api/teachers',wrap(async(req,res)=>{
  const s=String(req.query.q||'').trim().toLowerCase(),sub=String(req.query.subject||''),stg=String(req.query.stage||'');
  const rows=await db.q(`SELECT u.id,u.name,u.subject,u.stages,u.headline,u.trial_video,
    (SELECT count(*) FROM courses c WHERE c.teacher_id=u.id AND c.published)::int courses
    FROM users u WHERE u.role='teacher' AND u.subject<>''
    AND ($1='' OR lower(u.name||' '||u.headline) LIKE '%'||$1||'%')
    AND ($2='' OR u.subject=$2) AND ($3='' OR u.stages LIKE '%'||$3||'%')
    ORDER BY u.name`,[s,sub,stg]);
  res.json(rows);
}));
app.get('/api/teachers/:id',opt,wrap(async(req,res)=>{
  const id=+req.params.id||0,own=!!(req.user&&req.user.id===id);
  const t=(await db.q("SELECT u.id,u.name,u.subject,u.stages,u.headline,u.bio,u.trial_video FROM users u WHERE u.id=$1 AND u.role='teacher'",[id]))[0];
  if(!t)return res.status(404).json({error:'none'});
  const courses=await db.q(`SELECT c.id,c.title,c.subject,c.stage,c.level,c.description,c.published,
    (SELECT count(*) FROM lessons l WHERE l.course_id=c.id)::int lessons,
    (SELECT count(*) FROM enrollments e WHERE e.course_id=c.id)::int learners
    FROM courses c WHERE c.teacher_id=$1 AND (c.published OR $2) ORDER BY c.id DESC`,[id,own]);
  const rq=req.user&&req.user.role==='student'?(await db.q('SELECT status FROM subs WHERE student_id=$1 AND teacher_id=$2 ORDER BY id DESC LIMIT 1',[req.user.id,id]))[0]:null;
  res.json({...t,own,courses,request:rq?rq.status:null});
}));
const LIST=`SELECT c.id,c.title,c.subject,c.stage,c.level,c.lang,c.description,c.published,u.name teacher,c.teacher_id,
 (SELECT count(*) FROM lessons l WHERE l.course_id=c.id)::int lessons,
 (SELECT count(*) FROM enrollments e WHERE e.course_id=c.id)::int learners,
 (SELECT count(*) FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.course_id=c.id AND p.user_id=$1)::int done,
 EXISTS(SELECT 1 FROM enrollments e WHERE e.course_id=c.id AND e.user_id=$1) enrolled
 FROM courses c JOIN users u ON u.id=c.teacher_id`;
app.get('/api/courses',opt,wrap(async(req,res)=>{
  const uid=req.user?req.user.id:0,s=String(req.query.q||'').trim().toLowerCase(),sub=String(req.query.subject||''),lv=String(req.query.level||''),stg=String(req.query.stage||'');
  const rows=await db.q(LIST+" WHERE (c.published OR c.teacher_id=$1) AND ($2='' OR lower(c.title||' '||c.description) LIKE '%'||$2||'%') AND ($3='' OR c.subject=$3) AND ($4='' OR c.level=$4) AND ($5='' OR c.stage=$5) ORDER BY c.id DESC",[uid,s,sub,lv,stg]);
  res.json(rows);
}));
app.get('/api/my',auth,wrap(async(req,res)=>{
  const rows=await db.q(LIST+(req.user.role==='teacher'?' WHERE c.teacher_id=$1':' WHERE EXISTS(SELECT 1 FROM enrollments e WHERE e.course_id=c.id AND e.user_id=$1)')+' ORDER BY c.id DESC',[req.user.id]);
  res.json(rows);
}));
app.post('/api/courses',auth,need('teacher'),wrap(async(req,res)=>{
  const {title,subject,level,lang,description,stage}=req.body||{};
  if(!title||String(title).length>120||!SUBJECTS.includes(subject))return res.status(400).json({error:'invalid'});
  const r=(await db.q('INSERT INTO courses(title,subject,stage,level,lang,description,teacher_id) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id',[String(title).trim(),subject,STAGES.includes(stage)?stage:'first',LEVELS.includes(level)?level:'beginner',String(lang||'en').slice(0,5),String(description||'').slice(0,1000),req.user.id]))[0];
  res.json(r);
}));
const owner=async(req,res)=>{const c=(await db.q('SELECT * FROM courses WHERE id=$1',[+req.params.id||0]))[0];if(!c||c.teacher_id!==req.user.id){res.status(403).json({error:'forbidden'});return null}return c};
app.get('/api/courses/:id',opt,wrap(async(req,res)=>{
  const uid=req.user?req.user.id:0,id=+req.params.id||0;
  const c=(await db.q(LIST+' WHERE c.id=$2',[uid,id]))[0];
  if(!c||(!c.published&&c.teacher_id!==uid))return res.status(404).json({error:'none'});
  const ls=await db.q('SELECT l.id,l.title,l.video_url,l.body,l.position,EXISTS(SELECT 1 FROM progress p WHERE p.lesson_id=l.id AND p.user_id=$1) done FROM lessons l WHERE l.course_id=$2 ORDER BY l.position,l.id',[uid,id]);
  const qs=(await db.q('SELECT id,q,options FROM questions WHERE course_id=$1 ORDER BY id',[id])).map(x=>({id:x.id,q:x.q,options:JSON.parse(x.options)}));
  const best=uid?(await db.q('SELECT max(score) s,max(total) t FROM attempts WHERE user_id=$1 AND course_id=$2',[uid,id]))[0]:null;
  const own=c.teacher_id===uid,canSee=own||c.enrolled;
  const rq=uid?(await db.q('SELECT status FROM subs WHERE student_id=$1 AND teacher_id=$2 ORDER BY id DESC LIMIT 1',[uid,c.teacher_id]))[0]:null;
  res.json({...c,own,request:rq?rq.status:null,lessons_list:ls.map(l=>canSee?l:{id:l.id,title:l.title,position:l.position,locked:true}),questions:qs.length&&canSee?qs:[],question_count:qs.length,best});
}));
app.post('/api/courses/:id/lessons',auth,need('teacher'),wrap(async(req,res)=>{
  const c=await owner(req,res);if(!c)return;
  const {title,video_url,body}=req.body||{};if(!title)return res.status(400).json({error:'invalid'});
  const v=String(video_url||'').trim();if(v&&!/^https:\/\//.test(v))return res.status(400).json({error:'invalid'});
  const n=(await db.q('SELECT count(*)::int n FROM lessons WHERE course_id=$1',[c.id]))[0].n;
  await db.q('INSERT INTO lessons(course_id,title,video_url,body,position) VALUES($1,$2,$3,$4,$5)',[c.id,String(title).slice(0,160),v,String(body||'').slice(0,20000),n]);res.json({ok:true});
}));
app.post('/api/courses/:id/questions',auth,need('teacher'),wrap(async(req,res)=>{
  const c=await owner(req,res);if(!c)return;
  const {q,options,correct,explain}=req.body||{};
  const o=Array.isArray(options)?options.map(x=>String(x).trim()).filter(Boolean):[];
  if(!q||o.length<2||!(correct>=0&&correct<o.length))return res.status(400).json({error:'invalid'});
  await db.q('INSERT INTO questions(course_id,q,options,correct,explain) VALUES($1,$2,$3,$4,$5)',[c.id,String(q).slice(0,500),JSON.stringify(o),+correct,String(explain||'').slice(0,500)]);res.json({ok:true});
}));
app.post('/api/courses/:id/publish',auth,need('teacher'),wrap(async(req,res)=>{
  const c=await owner(req,res);if(!c)return;
  await db.q('UPDATE courses SET published=$1 WHERE id=$2',[!!(req.body||{}).published,c.id]);res.json({ok:true});
}));
app.post('/api/teachers/:id/subscribe',auth,need('student'),wrap(async(req,res)=>{
  const tid=+req.params.id||0;
  if(!(await db.q("SELECT 1 FROM users WHERE id=$1 AND role='teacher'",[tid])).length)return res.status(404).json({error:'none'});
  const b=req.body||{};
  if(!STAGES.includes(b.stage))return res.status(400).json({error:'invalid'});
  if((await db.q("SELECT 1 FROM subs WHERE student_id=$1 AND teacher_id=$2 AND status IN ('pending','approved')",[req.user.id,tid])).length)return res.status(409).json({error:'exists'});
  if((await db.q('SELECT 1 FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=$1 AND c.teacher_id=$2 LIMIT 1',[req.user.id,tid])).length)return res.status(409).json({error:'exists'});
  await db.q('INSERT INTO subs(student_id,teacher_id,stage,school,phone,note) VALUES($1,$2,$3,$4,$5,$6)',[req.user.id,tid,b.stage,String(b.school||'').slice(0,120),String(b.phone||'').slice(0,40),String(b.note||'').slice(0,600)]);
  res.json({ok:true});
}));
app.get('/api/subs',auth,wrap(async(req,res)=>{
  if(req.user.role==='teacher'){
    const requests=await db.q(`SELECT s.id,s.stage,s.school,s.phone,s.note,s.status,s.created_at,u.name,u.email
      FROM subs s JOIN users u ON u.id=s.student_id WHERE s.teacher_id=$1
      ORDER BY CASE s.status WHEN 'pending' THEN 0 ELSE 1 END, s.id DESC LIMIT 100`,[req.user.id]);
    const pending=(await db.q("SELECT count(*)::int n FROM subs WHERE teacher_id=$1 AND status='pending'",[req.user.id]))[0].n;
    return res.json({role:'teacher',requests,pending});
  }
  const requests=await db.q(`SELECT s.id,s.stage,s.status,s.created_at,u.id teacher_id,u.name teacher,u.subject
    FROM subs s JOIN users u ON u.id=s.teacher_id WHERE s.student_id=$1 ORDER BY s.id DESC LIMIT 50`,[req.user.id]);
  res.json({role:'student',requests,pending:requests.filter(r=>r.status==='pending').length});
}));
app.post('/api/subs/:id/approve',auth,need('teacher'),wrap(async(req,res)=>{
  const s=(await db.q('SELECT * FROM subs WHERE id=$1',[+req.params.id||0]))[0];
  if(!s||s.teacher_id!==req.user.id)return res.status(403).json({error:'forbidden'});
  if(s.status!=='pending')return res.json({ok:true,already:true});
  await db.q("UPDATE subs SET status='approved' WHERE id=$1",[s.id]);
  await db.q('INSERT INTO enrollments(user_id,course_id) SELECT $1,c.id FROM courses c WHERE c.teacher_id=$2 AND c.published AND c.stage=$3 ON CONFLICT DO NOTHING',[s.student_id,s.teacher_id,s.stage]);
  res.json({ok:true});
}));
app.post('/api/subs/:id/reject',auth,need('teacher'),wrap(async(req,res)=>{
  const s=(await db.q('SELECT * FROM subs WHERE id=$1',[+req.params.id||0]))[0];
  if(!s||s.teacher_id!==req.user.id)return res.status(403).json({error:'forbidden'});
  await db.q("UPDATE subs SET status='rejected' WHERE id=$1",[s.id]);res.json({ok:true});
}));
app.post('/api/lessons/:id/complete',auth,need('student'),wrap(async(req,res)=>{
  const l=(await db.q('SELECT l.id FROM lessons l JOIN enrollments e ON e.course_id=l.course_id AND e.user_id=$1 WHERE l.id=$2',[req.user.id,+req.params.id||0]))[0];
  if(!l)return res.status(403).json({error:'forbidden'});
  await db.q('INSERT INTO progress(user_id,lesson_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[req.user.id,l.id]);res.json({ok:true});
}));
app.post('/api/courses/:id/quiz',auth,need('student'),wrap(async(req,res)=>{
  const id=+req.params.id||0;
  if(!(await db.q('SELECT 1 FROM enrollments WHERE user_id=$1 AND course_id=$2',[req.user.id,id])).length)return res.status(403).json({error:'forbidden'});
  const qs=await db.q('SELECT id,correct,explain FROM questions WHERE course_id=$1 ORDER BY id',[id]);
  if(!qs.length)return res.status(400).json({error:'none'});
  const a=(req.body||{}).answers||{};let score=0;
  const review=qs.map(x=>{const ok=Number(a[x.id])===x.correct;if(ok)score++;return{id:x.id,ok,correct:x.correct,explain:x.explain}});
  await db.q('INSERT INTO attempts(user_id,course_id,score,total) VALUES($1,$2,$3,$4)',[req.user.id,id,score,qs.length]);
  res.json({score,total:qs.length,review});
}));
app.get('/api/teacher/stats',auth,need('teacher'),wrap(async(req,res)=>{
  const uid=req.user.id;
  const courses=await db.q(`SELECT c.id,c.title,c.subject,c.stage,c.level,c.published,
   (SELECT count(*) FROM lessons l WHERE l.course_id=c.id)::int lessons,
   (SELECT count(*) FROM enrollments e WHERE e.course_id=c.id)::int learners,
   (SELECT count(*) FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.course_id=c.id)::int completions,
   (SELECT count(*) FROM attempts a WHERE a.course_id=c.id)::int attempts,
   (SELECT round(100.0*sum(a.score)/nullif(sum(a.total),0))::int FROM attempts a WHERE a.course_id=c.id) avg_score,
   (SELECT max(p.done_at) FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.course_id=c.id) last_done,
   (SELECT max(e.created_at) FROM enrollments e WHERE e.course_id=c.id) last_enroll
   FROM courses c WHERE c.teacher_id=$1 ORDER BY c.id DESC`,[uid]);
  const totals=(await db.q(`SELECT
   (SELECT count(DISTINCT e.user_id) FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE c.teacher_id=$1)::int learners,
   (SELECT count(*) FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE c.teacher_id=$1)::int enrollments,
   (SELECT count(*) FROM progress p JOIN lessons l ON l.id=p.lesson_id JOIN courses c ON c.id=l.course_id WHERE c.teacher_id=$1)::int completions,
   (SELECT count(*) FROM attempts a JOIN courses c ON c.id=a.course_id WHERE c.teacher_id=$1)::int attempts,
   (SELECT round(100.0*sum(a.score)/nullif(sum(a.total),0))::int FROM attempts a JOIN courses c ON c.id=a.course_id WHERE c.teacher_id=$1) avg_score,
   (SELECT count(*) FROM subs s WHERE s.teacher_id=$1 AND s.status='pending')::int pending`,[uid]))[0];
  res.json({totals,courses});
}));
app.get('/api/courses/:id/analytics',auth,need('teacher'),wrap(async(req,res)=>{
  const c=await owner(req,res);if(!c)return;
  const lessons=await db.q('SELECT l.id,l.title,l.position,(SELECT count(*) FROM progress p WHERE p.lesson_id=l.id)::int done FROM lessons l WHERE l.course_id=$1 ORDER BY l.position,l.id',[c.id]);
  const learners=await db.q(`SELECT u.name,e.created_at,
    (SELECT count(*) FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.course_id=$1 AND p.user_id=u.id)::int done,
    (SELECT max(p.done_at) FROM progress p JOIN lessons l ON l.id=p.lesson_id WHERE l.course_id=$1 AND p.user_id=u.id) last_done,
    (SELECT max(a.score) FROM attempts a WHERE a.course_id=$1 AND a.user_id=u.id) best,
    (SELECT max(a.total) FROM attempts a WHERE a.course_id=$1 AND a.user_id=u.id) best_total
    FROM enrollments e JOIN users u ON u.id=e.user_id WHERE e.course_id=$1 ORDER BY last_done DESC NULLS LAST,e.created_at DESC LIMIT 50`,[c.id]);
  const attempts=await db.q('SELECT u.name,a.score,a.total,a.created_at FROM attempts a JOIN users u ON u.id=a.user_id WHERE a.course_id=$1 ORDER BY a.id DESC LIMIT 10',[c.id]);
  res.json({lessons,learners,attempts});
}));
const ready=(async()=>{await db.init(()=>require('./seed')(db))})();
module.exports=app;app.app=app;app.ready=ready;
if(require.main===module){ready.then(()=>app.listen(process.env.PORT||3000,()=>console.log('up')))}
