// One-time cleanups only. The platform ships with no content of its own:
// teachers create the courses.
module.exports=async db=>{
  if(!(await db.q("INSERT INTO meta(k) VALUES('seed3') ON CONFLICT DO NOTHING RETURNING k")).length)return;
  // remove the old built-in science courses (owner cascades to lessons, questions, progress)
  // and the first demo accounts from the previous version of the site
  await db.q("DELETE FROM users WHERE email IN ('team@lumina.invalid','demo.teacher@example.com','demo.student1@example.com','demo.student2@example.com')");
};
