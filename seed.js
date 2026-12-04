const crypto=require('crypto');
module.exports=async db=>{
  await base(db);await extra(db);
};
async function base(db){
  if((await db.q('SELECT 1 FROM courses LIMIT 1')).length)return;
  if(!(await db.q("INSERT INTO meta(k) VALUES('seed1') ON CONFLICT DO NOTHING RETURNING k")).length)return;
  const u=(await db.q("INSERT INTO users(name,email,pass,role) VALUES('Lumina Team','team@lumina.invalid',$1,'teacher') ON CONFLICT(email) DO UPDATE SET name=excluded.name RETURNING id",['x:'+crypto.randomBytes(8).toString('hex')]))[0].id;
  const mk=async(c,ls,qs)=>{
    const id=(await db.q('INSERT INTO courses(title,subject,level,lang,description,teacher_id,published) VALUES($1,$2,$3,$4,$5,$6,true) RETURNING id',[c.title,c.subject,c.level,'en',c.description,u]))[0].id;
    let i=0;for(const l of ls)await db.q('INSERT INTO lessons(course_id,title,body,position) VALUES($1,$2,$3,$4)',[id,l[0],l[1],i++]);
    for(const x of qs)await db.q('INSERT INTO questions(course_id,q,options,correct,explain) VALUES($1,$2,$3,$4,$5)',[id,x[0],JSON.stringify(x[1]),x[2],x[3]]);
  };
  await mk({title:'Atoms and the Periodic Table',subject:'chemistry',level:'beginner',description:'Start chemistry from the ground up: what atoms are made of and how the periodic table is organised.'},
  [['What is an atom?','Everything around you is made of atoms. An atom has a tiny nucleus in the centre, made of protons (positive charge) and neutrons (no charge). Electrons (negative charge) move around the nucleus.\n\nThe number of protons is the atomic number. It decides which element the atom is: 1 proton is hydrogen, 6 protons is carbon, 8 protons is oxygen.'],
   ['Reading the periodic table','The periodic table lists elements in order of atomic number. Rows are called periods. Columns are called groups. Elements in the same group have similar chemical behaviour because they have the same number of outer electrons.\n\nGroup 1 (the alkali metals) are soft, reactive metals. Group 18 (the noble gases) are very unreactive.'],
   ['Ions and bonding','An atom that gains or loses electrons becomes an ion. Losing electrons gives a positive ion, gaining gives a negative ion. Opposite charges attract, which forms an ionic bond, as in table salt (NaCl). Atoms can also share electrons, which forms a covalent bond, as in water (H2O).']],
  [['Which particle has a positive charge?',['Electron','Proton','Neutron','Photon'],1,'Protons are positive. Electrons are negative and neutrons are neutral.'],
   ['What does the atomic number tell you?',['Number of neutrons','Number of electrons shells','Number of protons','Mass in grams'],2,'The atomic number is the number of protons, which defines the element.'],
   ['Elements in the same group share similar behaviour because they have the same number of...',['Outer electrons','Neutrons','Isotopes','Periods'],0,'The outer (valence) electrons control how an element reacts.'],
   ['Table salt (NaCl) is held together by which bond?',['Covalent','Ionic','Metallic','Hydrogen'],1,'Sodium gives an electron to chlorine, and the opposite charges attract.']]);
  await mk({title:'Newton\'s Laws of Motion',subject:'physics',level:'beginner',description:'The three laws that explain how forces change the way things move, with everyday examples.'},
  [['First law: inertia','An object keeps doing what it is doing, staying still or moving in a straight line at constant speed, unless a net force acts on it. This tendency is called inertia. Passengers lurch forward when a car brakes because their bodies keep moving.'],
   ['Second law: F = ma','The acceleration of an object depends on the net force on it and its mass: F = m x a. Force is measured in newtons (N), mass in kilograms (kg), acceleration in metres per second squared (m/s2).\n\nExample: a 2 kg trolley pushed with a net force of 10 N accelerates at 10 / 2 = 5 m/s2.'],
   ['Third law: action and reaction','When object A pushes on object B, B pushes back on A with an equal force in the opposite direction. A rocket pushes gas down, and the gas pushes the rocket up. The two forces act on different objects, so they do not cancel each other.']],
  [['A 3 kg object has a net force of 12 N. What is its acceleration?',['2 m/s2','4 m/s2','9 m/s2','36 m/s2'],1,'a = F / m = 12 / 3 = 4 m/s2.'],
   ['Which law explains why passengers lurch forward when a car brakes?',['First law','Second law','Third law','Law of gravity'],0,'Their bodies keep moving because of inertia, which is Newton\'s first law.'],
   ['Action and reaction forces act on...',['The same object','Different objects','Only moving objects','Only objects in space'],1,'They act on different objects, so they do not cancel.']]);
}

async function extra(db){
  if(!(await db.q("INSERT INTO meta(k) VALUES('seed2') ON CONFLICT DO NOTHING RETURNING k")).length)return;
  await db.q("UPDATE lessons SET body=body||E'\\n\\nTry it: pick an element in the explorer below.\\n[lab:periodic]' WHERE title='Reading the periodic table' AND body NOT LIKE '%[lab:%'");
  await db.q("UPDATE lessons SET body=body||E'\\n\\nTry it: gravity is also a force. Change the gravity and watch how the same launch behaves.\\n[lab:projectile]' WHERE title='Second law: F = ma' AND body NOT LIKE '%[lab:%'");
  const t=(await db.q("SELECT id FROM users WHERE email='team@lumina.invalid'"))[0];if(!t)return;
  if((await db.q("SELECT 1 FROM courses WHERE title='Acids, Bases and pH'")).length)return;
  const id=(await db.q("INSERT INTO courses(title,subject,level,lang,description,teacher_id,published) VALUES('Acids, Bases and pH','chemistry','beginner','en','What makes a solution acidic or basic, how pH measures it, and how to read the scale.',$1,true) RETURNING id",[t.id]))[0].id;
  const ls=[['What is pH?','pH is a number that tells you how acidic or basic a water solution is. The scale usually runs from 0 to 14. Below 7 is acidic, 7 is neutral (pure water at 25 C), and above 7 is basic.\n\nEach step of 1 on the pH scale is a factor of 10 in the amount of hydrogen ions. A solution at pH 3 has 10 times more hydrogen ions than one at pH 4.\n\nMove the slider and watch the numbers change.\n[lab:ph]'],
   ['Acids and bases in daily life','Lemon juice and vinegar are acidic. Baking soda dissolved in water and household ammonia are basic. Pure water is neutral.\n\nStrong acids and strong bases can burn skin, so real experiments need adult supervision and safety gear. Use the simulator to explore safely.\n[lab:ph]']];
  let i=0;for(const l of ls)await db.q('INSERT INTO lessons(course_id,title,body,position) VALUES($1,$2,$3,$4)',[id,l[0],l[1],i++]);
  const qs=[['A solution has a pH of 3. It is...',['Acidic','Neutral','Basic','Impossible'],0,'Anything below 7 is acidic.'],
   ['How much more hydrogen ion does pH 3 have than pH 4?',['The same','2 times','10 times','100 times'],2,'Each pH step is a factor of 10.'],
   ['Pure water at 25 C has a pH of about...',['0','7','10','14'],1,'Pure water is neutral, at pH 7.']];
  for(const x of qs)await db.q('INSERT INTO questions(course_id,q,options,correct,explain) VALUES($1,$2,$3,$4,$5)',[id,x[0],JSON.stringify(x[1]),x[2],x[3]]);
}
