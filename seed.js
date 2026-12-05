// First-run defaults and one-time cleanups.
const SUBJECTS=[['physics','Physics','فيزياء'],['chemistry','Chemistry','كيمياء'],['biology','Biology','أحياء'],['mathematics','Mathematics','رياضيات'],['arabic','Arabic','عربي'],['english','English','إنجليزي'],['french','French','فرنساوي'],['geology','Geology','جيولوجيا'],['history','History','تاريخ'],['geography','Geography','جغرافيا'],['philosophy','Philosophy','فلسفة'],['psychology','Psychology','علم نفس'],['computer','Computer','حاسب آلي']];
const SETTINGS=[['wa_number','201157086209'],
 ['hero_t_en','Secondary school courses, one place to study.'],['hero_s_en','Pick the subject and your school year, watch the free trial lesson, then subscribe to open the full course.'],
 ['hero_t_ar','دورات الثانوية العامة في مكان واحد.'],['hero_s_ar','اختار المادة والصف الدراسي، اتفرج على الدرس التجريبي المجاني، وبعدها اشترك لفتح الدورة كاملة.']];
module.exports=async db=>{
  for(let i=0;i<SUBJECTS.length;i++){
    const [slug,name,name_ar]=SUBJECTS[i];
    await db.q('INSERT INTO subjects(slug,name,name_ar,position) VALUES($1,$2,$3,$4) ON CONFLICT(slug) DO NOTHING',[slug,name,name_ar,i]);
  }
  for(const [k,v] of SETTINGS)await db.q('INSERT INTO settings(k,v) VALUES($1,$2) ON CONFLICT(k) DO NOTHING',[k,v]);
  if(!(await db.q("INSERT INTO meta(k) VALUES('seed4') ON CONFLICT DO NOTHING RETURNING k")).length)return;
  // The platform has no teacher accounts any more: drop the old teacher content and demo logins.
  await db.q("DELETE FROM users WHERE role<>'student'");
  await db.q("DELETE FROM users WHERE email LIKE 'demo.%@example.com'");
  await db.q('UPDATE courses SET teacher_id=NULL');
  if((await db.q("INSERT INTO meta(k) VALUES('tracks1') ON CONFLICT DO NOTHING RETURNING k")).length){
    const M={physics:['sci','sci_sci'],chemistry:['sci','sci_sci'],biology:['sci','sci_sci'],geology:['sci','sci_sci'],computer:['sci','sci_sci'],mathematics:['sci','sci_math'],arabic:['lit',''],english:['lit',''],french:['lit',''],history:['lit',''],geography:['lit',''],philosophy:['lit',''],psychology:['lit','']};
    for(const [slug,v] of Object.entries(M)) await db.q('UPDATE subjects SET track=$1,branch=$2 WHERE slug=$3',[v[0],v[1],slug]);
  }
};
