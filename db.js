let impl;
const q=(t,p=[])=>impl(t,p);
async function init(seed){
  if(process.env.DATABASE_URL){
    const {Pool}=require('pg');
    const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:5});
    impl=async(t,p)=>(await pool.query(t,p)).rows;
  } else {
    const {PGlite}=require('@electric-sql/pglite');
    const d=new PGlite();
    impl=async(t,p)=>(await d.query(t,p)).rows;
  }
  await schema();if(seed)await seed();
}
const run=async s=>{for(let i=0;;i++){try{await q(s);return}catch(e){if(i>=4||!['23505','42P07','40P01','XX000','42710'].includes(e.code))throw e;await new Promise(r=>setTimeout(r,300*(i+1)))}}};
async function schema(){
  const S=[
  `CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,pass TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'student',created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INT REFERENCES users(id) ON DELETE CASCADE,created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS courses(id SERIAL PRIMARY KEY,title TEXT NOT NULL,subject TEXT NOT NULL,level TEXT DEFAULT 'beginner',lang TEXT DEFAULT 'en',description TEXT DEFAULT '',teacher_id INT REFERENCES users(id) ON DELETE CASCADE,published BOOLEAN DEFAULT FALSE,created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS lessons(id SERIAL PRIMARY KEY,course_id INT REFERENCES courses(id) ON DELETE CASCADE,title TEXT NOT NULL,video_url TEXT DEFAULT '',body TEXT DEFAULT '',position INT DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS enrollments(user_id INT REFERENCES users(id) ON DELETE CASCADE,course_id INT REFERENCES courses(id) ON DELETE CASCADE,created_at TIMESTAMPTZ DEFAULT now(),PRIMARY KEY(user_id,course_id))`,
  `CREATE TABLE IF NOT EXISTS progress(user_id INT REFERENCES users(id) ON DELETE CASCADE,lesson_id INT REFERENCES lessons(id) ON DELETE CASCADE,done_at TIMESTAMPTZ DEFAULT now(),PRIMARY KEY(user_id,lesson_id))`,
  `CREATE TABLE IF NOT EXISTS questions(id SERIAL PRIMARY KEY,course_id INT REFERENCES courses(id) ON DELETE CASCADE,q TEXT NOT NULL,options TEXT NOT NULL,correct INT NOT NULL,explain TEXT DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS attempts(id SERIAL PRIMARY KEY,user_id INT REFERENCES users(id) ON DELETE CASCADE,course_id INT REFERENCES courses(id) ON DELETE CASCADE,score INT NOT NULL,total INT NOT NULL,created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS qa(id SERIAL PRIMARY KEY,lesson_id INT REFERENCES lessons(id) ON DELETE CASCADE,user_id INT REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,answer TEXT DEFAULT '',answered_at TIMESTAMPTZ,created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS dm(id SERIAL PRIMARY KEY,user_id INT REFERENCES users(id) ON DELETE CASCADE,from_admin BOOLEAN DEFAULT FALSE,body TEXT NOT NULL,read_by_admin BOOLEAN DEFAULT FALSE,read_by_student BOOLEAN DEFAULT FALSE,created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY)`];
  for(const s of S)await run(s);
  const A=[
  `ALTER TABLE courses ADD COLUMN IF NOT EXISTS stage TEXT DEFAULT 'first'`,
  `ALTER TABLE courses ADD COLUMN IF NOT EXISTS trial_video TEXT DEFAULT ''`,
  `ALTER TABLE courses ADD COLUMN IF NOT EXISTS position INT DEFAULT 0`,
  `CREATE TABLE IF NOT EXISTS subjects(id SERIAL PRIMARY KEY,slug TEXT UNIQUE NOT NULL,name TEXT NOT NULL,name_ar TEXT DEFAULT '',position INT DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY,v TEXT DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS subs(id SERIAL PRIMARY KEY,student_id INT REFERENCES users(id) ON DELETE CASCADE,teacher_id INT,stage TEXT NOT NULL,course_id INT REFERENCES courses(id) ON DELETE SET NULL,school TEXT DEFAULT '',phone TEXT DEFAULT '',note TEXT DEFAULT '',status TEXT NOT NULL DEFAULT 'pending',created_at TIMESTAMPTZ DEFAULT now())`,
  `ALTER TABLE subs ADD COLUMN IF NOT EXISTS course_id INT REFERENCES courses(id) ON DELETE SET NULL`,
  `CREATE TABLE IF NOT EXISTS teachers(id SERIAL PRIMARY KEY,subject TEXT NOT NULL,name TEXT NOT NULL,bio TEXT DEFAULT '',is_demo BOOLEAN DEFAULT FALSE,position INT DEFAULT 0,created_at TIMESTAMPTZ DEFAULT now())`,
  `ALTER TABLE courses ADD COLUMN IF NOT EXISTS teacher INT`,
  `ALTER TABLE lessons ADD COLUMN IF NOT EXISTS free BOOLEAN DEFAULT FALSE`,
  `ALTER TABLE subs ADD COLUMN IF NOT EXISTS age INT`,
  `ALTER TABLE subs ADD COLUMN IF NOT EXISTS national_id TEXT DEFAULT ''`,
  `ALTER TABLE subjects ADD COLUMN IF NOT EXISTS track TEXT DEFAULT 'sci'`,
  `ALTER TABLE subjects ADD COLUMN IF NOT EXISTS branch TEXT DEFAULT ''`,
  `CREATE TABLE IF NOT EXISTS lesson_views(user_id INT REFERENCES users(id) ON DELETE CASCADE,lesson_id INT REFERENCES lessons(id) ON DELETE CASCADE,views INT DEFAULT 1,first_seen TIMESTAMPTZ DEFAULT now(),last_seen TIMESTAMPTZ DEFAULT now(),PRIMARY KEY(user_id,lesson_id))`,
  `ALTER TABLE lesson_views ADD COLUMN IF NOT EXISTS watched_end BOOLEAN DEFAULT FALSE`,
  `ALTER TABLE questions ADD COLUMN IF NOT EXISTS lesson_id INT REFERENCES lessons(id) ON DELETE CASCADE`,
  `CREATE TABLE IF NOT EXISTS lesson_checks(id SERIAL PRIMARY KEY,user_id INT REFERENCES users(id) ON DELETE CASCADE,lesson_id INT REFERENCES lessons(id) ON DELETE CASCADE,score INT NOT NULL,total INT NOT NULL,created_at TIMESTAMPTZ DEFAULT now())`];
  for(const s of A)await run(s);
}
module.exports={init,q};
