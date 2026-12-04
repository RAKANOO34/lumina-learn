let impl;
const q=(t,p=[])=>impl(t,p);
async function init(seed){
  if(process.env.DATABASE_URL){
    const {Pool}=require('pg');
    const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:5});
    const c=await pool.connect();
    try{
      await c.query('SELECT pg_advisory_lock(727727)');
      impl=async(t,p)=>(await c.query(t,p)).rows;
      await schema();if(seed)await seed();
    } finally{try{await c.query('SELECT pg_advisory_unlock(727727)')}catch(e){}c.release()}
    impl=async(t,p)=>(await pool.query(t,p)).rows;
    return;
  } else {
    const {PGlite}=require('@electric-sql/pglite');
    const d=new PGlite();
    impl=async(t,p)=>(await d.query(t,p)).rows;
  }
  await schema();if(seed)await seed();
}
async function schema(){
  const S=[
  `CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,pass TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'student',created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INT REFERENCES users(id) ON DELETE CASCADE,created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS courses(id SERIAL PRIMARY KEY,title TEXT NOT NULL,subject TEXT NOT NULL,level TEXT DEFAULT 'beginner',lang TEXT DEFAULT 'en',description TEXT DEFAULT '',teacher_id INT REFERENCES users(id) ON DELETE CASCADE,published BOOLEAN DEFAULT FALSE,created_at TIMESTAMPTZ DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS lessons(id SERIAL PRIMARY KEY,course_id INT REFERENCES courses(id) ON DELETE CASCADE,title TEXT NOT NULL,video_url TEXT DEFAULT '',body TEXT DEFAULT '',position INT DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS enrollments(user_id INT REFERENCES users(id) ON DELETE CASCADE,course_id INT REFERENCES courses(id) ON DELETE CASCADE,created_at TIMESTAMPTZ DEFAULT now(),PRIMARY KEY(user_id,course_id))`,
  `CREATE TABLE IF NOT EXISTS progress(user_id INT REFERENCES users(id) ON DELETE CASCADE,lesson_id INT REFERENCES lessons(id) ON DELETE CASCADE,done_at TIMESTAMPTZ DEFAULT now(),PRIMARY KEY(user_id,lesson_id))`,
  `CREATE TABLE IF NOT EXISTS questions(id SERIAL PRIMARY KEY,course_id INT REFERENCES courses(id) ON DELETE CASCADE,q TEXT NOT NULL,options TEXT NOT NULL,correct INT NOT NULL,explain TEXT DEFAULT '')`,
  `CREATE TABLE IF NOT EXISTS attempts(id SERIAL PRIMARY KEY,user_id INT REFERENCES users(id) ON DELETE CASCADE,course_id INT REFERENCES courses(id) ON DELETE CASCADE,score INT NOT NULL,total INT NOT NULL,created_at TIMESTAMPTZ DEFAULT now())`];
  for(const s of S)await q(s);
}
module.exports={init,q};
