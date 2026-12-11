// Santa's NorthPod apps. Everything here belongs to Santa, who dropped this phone in the snow.
window.NPOD=window.NPOD||{};
(()=>{
const N=window.NPOD,V=N.VIEWS={};
const h=(...a)=>N.h(...a),nav=(...a)=>N.nav(...a),ls=()=>N.ls;
const pad=n=>String(n).padStart(2,'0');

// ================= stores =================
N.CONTACTS={
 mrsclaus:{name:'Mrs. Claus',persona:'Santa\'s wife of a few hundred years. Runs the kitchen and, honestly, the whole North Pole.',voice:'Warm, sharp and loving, with a dry, motherly sense of humor. Calls Santa "dear" or "Nicholas" when annoyed. Exasperated he lost his phone AGAIN. Mentions cookies she has hidden, his cholesterol, his scarf, dinner times. Gently suspicious if the texter does not sound like her husband.',canned:['Did you leave your phone in the sleigh AGAIN?','Dinner is at six. Gingerbread for dessert. Only ONE piece, Nicholas.','You sound different. Are you feeling alright, dear?','Don\'t forget your scarf this year. I am not knitting a fourth one.','I\'ve hidden the cookies. You know why.','Whoever this is, you have very nice manners. My husband does not text like that.','Your reading glasses are on your head, dear. They always are.','I love you. Now come home before the gravy gets cold.']},
 comet:{name:'Comet',persona:'One of Santa\'s reindeer.',voice:'Hyper, excitable, ALL CAPS sometimes, lots of exclamation points. Obsessed with flying fast, loop-de-loops, carrots and beating Dasher. Calls Santa "Boss". Short attention span, changes topic mid-text.',canned:['BOSS! Are we flying tonight?? I stretched my hooves!!','Carrots? Yes? Please? CARROTS??','I did a loop-de-loop over the workshop. Don\'t tell Mrs. C.','Vixen says I\'m the fastest. Dasher is wrong about everything.','Hoof bump!! Wait you don\'t have hooves.','Is this really you Boss? You type slower than you fly. Which is SLOW.','I can see the moon from here. Hi moon!','Race me. Right now. GO.']},
 tinsel:{name:'Head Elf Tinsel',persona:'Head elf who runs the toy workshop.',voice:'Frazzled, hyper-organized manager. Talks in percentages, quotas and deadlines. Mentions spreadsheets, clipboards, ribbon shortages and the yo-yo line. Polite but clearly stressed, signs off like a memo sometimes.',canned:['Toy count is at 98.6%. The yo-yo line is behind again.','Can you approve the overtime for the wrapping team? It\'s in the spreadsheet. Tab 14.','Reminder: sleigh pre-flight inspection at 4pm on the 24th. Do not be late. Again.','Who moved my clipboard? This is a very serious question.','We are out of ribbon. Again. I have prepared a slideshow about it.','Per my last text, please respond to my last text.','Sir, that is not on the schedule. Nothing is ever on the schedule.','Noted. Adding it to the list. The list now has a list.']},
 security:{name:'Head of Security',persona:'North Pole Head of Security.',voice:'Dramatic, paranoid action-movie security chief. Speaks in code words, "Sir," and tactical jargon. Still humiliated that an elf broke into the Nice List Vault. Suspects everyone, including whoever is texting from this phone. Demands code words.',canned:['Sir, about the vault breach. My guards have been retrained. Mostly.','Someone signed the Nice List without authorization. I\'m on it.','We doubled the flashlight budget. As requested.','Please confirm this is really you, Sir. What is the code word?','That is NOT the code word. I am alerting the elves.','No new intruders. Probably. I\'m 60 percent sure.','Copy that. Going dark. Well, as dark as it gets with all these Christmas lights.','I\'ve been watching the cookie jar for nine hours. Nothing. Suspicious.']},
 krampus:{name:'Krampus',persona:'Santa\'s horned, chain-rattling rival from the dark woods.',voice:'Smug, sarcastic, theatrical villain who MOCKS Santa relentlessly. Calls him "old man", "Saint Slowpoke", "Captain Cookie" or "Jolly". Roasts his belly, his slow sleigh, his beard, his naps, and especially that he LOST HIS PHONE. Gloats, laughs "Heh." or "HA!", twists whatever was just said into a roast, never helpful, never actually scary, always family friendly. If the texter clearly is not Santa, he finds it hilarious and mocks Santa even harder.',canned:['Lose something, old man? Heh.','HA! You type even slower than your sleigh flies.','Your Nice List is looking awfully long this year. Getting soft, Jolly?','I\'m not saying I took your phone. I\'m not NOT saying it.','Is that a question or a cry for help, Captain Cookie?','Boo. Merry Christmas, I guess. Ugh.','Wait. You\'re not Santa. HA! He lost his phone! This is the best day of my life.','Cute. Did the reindeer help you spell that?','Go eat another cookie, Saint Slowpoke. I\'ll wait. Heh.','Race me in Krampus Run. Loser shovels the driveway. And you WILL lose.']},
 dasher:{name:'Dasher',persona:'Santa\'s most competitive reindeer.',voice:'Gym-bro reindeer. Everything is about leg day, protein oats, reps, gains and being faster than Comet. Calls Santa "coach" or "big man". Motivational and slightly unhinged.',canned:['Leg day. Every day is leg day.','Comet is NOT faster than me. Check the stats, coach.','Can we get a treadmill in the stable?','I ate 4 pounds of oats. Feeling powerful.','Hoof push-ups: 200. You?','No pain, no reindeer games. Let\'s GO.','Big man, you need cardio. I say this with love. And concern.','Rest day? Never heard of her.']},
 snowman:{name:'Snowman Steve',persona:'A snowman who lives in Santa\'s front yard.',voice:'Gentle, polite and deeply melancholy. Has waited weeks for a carrot nose and keeps bringing it up passive-aggressively. Worries about the weather getting warmer. Finds tiny joys (birds, squirrels). Says "It\'s fine." when it is not fine.',canned:['Still no carrot. Just checking in.','The kids gave me a pinecone nose. It\'s fine. It\'s FINE.','Is it getting warmer or is it just me?','Thanks for the new scarf, Santa. It almost distracts from my face.','I saw a squirrel. Big day.','Dasher looked at me funny today. I think he ate my last carrot.','I don\'t have arms that bend, so I can\'t text back fast. Sorry.','A bird sat on my head for an hour. Best friend I have.']},
 penguin:{name:'Penguin Pete',persona:'A penguin who keeps ending up at the North Pole instead of the South Pole.',voice:'Sweet, cheerful and completely lost. Asks for directions constantly, confuses north and south, wonders where all the other penguins went. Optimistic no matter what. Loves snacks.',canned:['Wrong pole again. My bad!','Do you have a map that goes the OTHER way?','The polar bears here are very rude.','Can I stay for cookies before I head south?','I think my compass is upside down.','Is south the one with the penguins? Asking for me.','I followed the stars! They led to your kitchen. Again.','Good news, I made a friend. Bad news, it is a snowman and he is sad.']},
 unknown:{name:'(555) 012-1224',persona:'A cartoonish telemarketer.',voice:'Pushy, over-the-top scam-style telemarketer selling an extended warranty for Santa\'s sleigh. Ignores everything said and pivots back to the warranty. Says FINAL NOTICE a lot. Harmless and silly.',canned:['We\'ve been trying to reach you about your sleigh\'s extended warranty.','Act now and get free runner wax!','This is your FINAL notice about your sleigh. Again.','Press 1 to speak to a reindeer specialist.','Your coverage on premium antlers is expiring.','I hear you. Anyway, about your sleigh\'s extended warranty.','Great news! You have been pre-approved for chimney insurance.','Don\'t hang up! This offer expires at midnight. Every midnight.']}};
const SEED={
 mrsclaus:{unread:true,log:[['them','Did you drop your phone in the snow again?? I\'ve called you six times.'],['them','Also, why does the cookie jar say PROPERTY OF SANTA in your handwriting?'],['them','If someone found this phone: please bring it back to the North Pole. There is a cookie reward.']]},
 comet:{unread:true,log:[['them','Boss, practice flight at dawn?'],['me','Wear your bell.'],['them','Already wearing it!'],['them','Also I may have flown the sleigh through the car wash. It is VERY clean now.'],['me','Comet.'],['them','You\'re welcome.']]},
 tinsel:{unread:false,log:[['them','Final toy count by Friday, please.'],['me','Noted. Check it twice.'],['them','I checked it three times.'],['them','Also someone ordered 400 rubber ducks under the name "Krampus." Should I fulfill it?'],['me','Absolutely not.'],['them','Too late. They\'re in the sleigh.']]},
 security:{unread:false,log:[['them','Sir, someone signed the Nice List last night.'],['me','Find them. Gently.'],['them','Update: we found glitter, a jingle bell and one (1) suspicious footprint near the vault.'],['them','The footprint is yours, sir.'],['me','I was getting a snack.'],['them','Noted. Case reopened.']]},
 krampus:{unread:false,log:[['them','Nice phone. Be a shame if someone dropped it.'],['me','Did you take my phone?'],['them','I\'m offended. I would never take your phone.'],['them','I just watched it fall out of your pocket and said nothing.']]},
 dasher:{unread:false,log:[['them','Boss, I beat Comet in the practice sprint. Tell him.'],['me','You both did great.'],['them','That\'s what someone who lost would say.'],['them','Also I renamed the stable "Dasher\'s House of Gains." The sign is up.']]},
 snowman:{unread:false,log:[['them','Hi Santa. Small thing. Still no carrot.'],['me','Mrs. Claus is on it.'],['them','That was three weeks ago.'],['them','I started a support group. It\'s just me and a mop. He doesn\'t talk much.']]},
 penguin:{unread:false,log:[['them','Hello! Is this the South Pole?'],['me','No, Pete. North.'],['them','Again?!'],['them','Wait. If this is north... where are all my friends?'],['me','South.'],['them','This is a disaster. Do you have snacks?']]},
 unknown:{unread:false,log:[['them','We\'ve been trying to reach you about your sleigh\'s extended warranty.'],['me','Who is this?'],['them','This is the Sleigh Protection Department. Is this... Santa?'],['me','No.'],['them','Okay. Well, if you see him, tell him his runners are not covered.']]}};
N.msgStore=()=>{let m=ls().json('npod.santa.msgs',null);if(!m||typeof m!=='object')m={};const seed=JSON.parse(JSON.stringify(SEED));for(const k of Object.keys(N.CONTACTS))if(!m[k]||!Array.isArray(m[k].log))m[k]=seed[k];return m};
N.saveMsgs=m=>ls().setj('npod.santa.msgs',m);
const saveMsgs=m=>ls().setj('npod.santa.msgs',m);
const NOTES0=[{id:'n1',t:1,text:'Sleigh pre-flight checklist\n- Runners waxed\n- Reindeer fed (oats, NOT candy canes)\n- Cookie budget: 2 billion\n- Find phone??'},
 {id:'n2',t:2,text:'Nice List\nCheck it once. Check it twice.\nCheck it a third time for the elf who snuck into the vault.'},
 {id:'n3',t:3,text:'Gift ideas for Mrs. Claus\n- New rolling pin\n- A spa day with zero cookies involved\n- Fix the squeaky sleigh door'},
 {id:'n4',t:4,text:'Passcode reminder (DON\'T WRITE THIS DOWN)\nMy one day off each year.\n...oops.'}];
N.notesStore=()=>{const n=ls().json('npod.santa.notes',null);return Array.isArray(n)?n.filter(x=>x&&typeof x.text==='string'):NOTES0.map(x=>({...x}))};
const saveNotes=n=>ls().setj('npod.santa.notes',n);
N.SANTA_BEST={krampus:5200,elfhop:1450,sugarplum:180,wrapper:14,rocket:1250};
N.resetData=()=>{for(const k of['npod.santa.msgs','npod.santa.notes','npod.santa.mailread2','npod.santa.mailbox','npod.notifs','npod.notif.i','npod.elfie.likes','npod.elfie.comments','npod.elfie.activity','npod.elfie.seen','npod.elfie.mine','npod.elfie.storyseen','npod.mail.state','npod.mail.extra','npod.mail.sent','npod.phone.recents','npod.phone.vms','npod.phone.heard','npod.phone.seen','npod.contacts.fav','npod.rem','npod.camera.shots','npod.photos.hidden','npod.photos.fav'])ls().del(k)};

// ================= AI replies (with in-character fallback) =================
let sampleP=null;
function getSample(){if(!sampleP)sampleP=(async()=>{try{if(!window.claude||typeof window.claude.use!=='function')return null;return await Promise.race([window.claude.use('sample'),new Promise(r=>setTimeout(()=>r(null),8000))])}catch(e){return null}})().then(s=>{if(!s)sampleP=null;return s});return sampleP}
N.ai=async(prompt)=>{const s=await getSample();if(!s)throw 0;const r=await Promise.race([s(prompt),new Promise((_,j)=>setTimeout(()=>j(0),20000))]);const t=(r&&r.text||'').replace(/^["'\s]+|["'\s]+$/g,'').replace(/\s+/g,' ').trim();if(!t)throw 0;return t.slice(0,240)};
async function aiReply(id,log){const c=N.CONTACTS[id],s=await getSample();if(!s)throw 0;
 const convo=log.slice(-14).map(([w,t])=>(w==='me'?'Santa\'s phone: ':c.name+': ')+t).join('\n');
 const last=(log.filter(x=>x[0]==='me').pop()||['',''])[1];
 const prompt=`You are ${c.name}, a character in a funny, family-friendly Christmas story. ${c.persona}\nYOUR VOICE AND PERSONALITY (stay 100% in character, every single word): ${c.voice}\nYou are texting Santa's phone. Santa dropped his phone in the snow and someone else found it, but you don't know that yet. If the messages don't sound like Santa, react the way YOUR character would.\nReply directly to the last message ("${last}") in your own distinctive voice. Be funny. ONE short text message under 30 words. Plain text only, no quotes, no emojis, no name prefix.\n\nConversation so far:\n${convo}\n\n${c.name}:`;
 const r=await Promise.race([s(prompt),new Promise((_,j)=>setTimeout(()=>j(0),20000))]);let t=(r&&r.text||'').replace(/^["'\s]+|["'\s]+$/g,'').replace(new RegExp('^'+c.name.replace(/[()]/g,'.')+':\\s*'),'').replace(/\s+/g,' ').trim();if(!t)throw 0;return t.slice(0,220)}
N.canned=(id,log=[])=>{const c=N.CONTACTS[id],used=new Set(log.map(x=>x[1])),pool=c.canned.filter(x=>!used.has(x));const p=pool.length?pool:c.canned;return p[Math.floor(Math.random()*p.length)]};

// ================= Messages =================
V.chat=(v,opts={})=>{let m=N.msgStore();
 const list=()=>{m=N.msgStore();N.liveThread=null;v.replaceChildren(nav('Messages'),h('div',{class:'vb',style:'background:#fff'},h('ul',{class:'list'},...Object.entries(N.CONTACTS).sort((a,b)=>(m[b[0]].unread?1:0)-(m[a[0]].unread?1:0)).map(([id,c])=>{const last=m[id].log[m[id].log.length-1];
  return h('li',{},h('button',{onclick:()=>thread(id)},m[id].unread?h('span',{class:'dot','aria-label':'unread'}):h('span',{style:'width:calc(var(--u)*10);flex:none'}),h('span',{class:'grow'},h('div',{text:c.name,style:'font-weight:700;color:#111'}),h('div',{class:'sub ell',text:last?last[1]:''})),h('span',{class:'chev',text:'›'})))}))))};
 const thread=id=>{m=N.msgStore();m[id].unread=false;saveMsgs(m);N.updateBadges();const c=N.CONTACTS[id],th=h('div',{class:'chat'}),sc=h('div',{class:'vb'},th);
  const add=(w,t)=>{th.append(h('div',{class:'bub '+(w==='me'?'me':'them'),text:t}));sc.scrollTop=1e6};m[id].log.forEach(([w,t])=>add(w,t));
  const inp=h('input',{placeholder:'Text '+c.name,'aria-label':'Message',maxlength:'200'}),btn=h('button',{class:'sbtn',text:'Send'});let busy=false;
  N.liveThread={id,add:t=>{add('them',t)}};N.stopFns.push(()=>{N.liveThread=null});
  const send=async()=>{const t=inp.value.trim();if(!t||busy)return;busy=true;btn.disabled=true;inp.value='';m=N.msgStore();m[id].log.push(['me',t]);saveMsgs(m);add('me',t);
   const ty=h('div',{class:'bub them',text:'...'});let got=false;setTimeout(()=>{if(got||!th.isConnected)return;th.append(ty);sc.scrollTop=1e6},350);
   let reply;try{reply=await aiReply(id,m[id].log)}catch(e){await new Promise(r=>setTimeout(r,900));reply=N.canned(id,m[id].log)}
   got=true;ty.remove();m=N.msgStore();m[id].log.push(['them',reply]);m[id].unread=false;m[id].log=m[id].log.slice(-60);saveMsgs(m);if(th.isConnected){add('them',reply);N.chime('msg')}busy=false;btn.disabled=false;inp.focus()};
  btn.onclick=send;inp.onkeydown=e=>{if(e.key==='Enter')send()};
  v.replaceChildren(nav(c.name,h('button',{class:'nb',text:'Messages',onclick:list})),sc,h('div',{class:'inbar'},inp,btn));sc.scrollTop=1e6};
 if(opts.thread)thread(opts.thread);else list()};

// ================= Notes =================
V.notes=(v,opts={})=>{let notes=N.notesStore();
 const list=()=>{notes.sort((a,b)=>b.t-a.t);v.replaceChildren(nav('Notes',null,h('button',{class:'nb',text:'+','aria-label':'New note',style:'font-size:calc(var(--u)*28);font-weight:300;line-height:1',onclick:()=>{const n={id:'n'+Date.now(),t:Date.now(),text:''};notes.push(n);saveNotes(notes);edit(n.id)}})),
  h('div',{class:'vb',style:'background:#f2f2f7'},h('ul',{class:'list',style:'margin:calc(var(--u)*14) calc(var(--u)*16);border-radius:calc(var(--u)*12);overflow:hidden'},...notes.map(n=>h('li',{},h('button',{onclick:()=>edit(n.id)},h('span',{class:'grow ell',text:n.text.split('\n')[0]||'New Note',style:'font-weight:600;color:#000'}),h('span',{class:'sub',text:n.t>10?new Date(n.t).toLocaleDateString([],{month:'short',day:'numeric'}):'Dec 1'})))))),
  h('div',{class:'sub',text:notes.length+' Notes',style:'text-align:center;padding:calc(var(--u)*8) 0 calc(var(--u)*28);background:#f2f2f7'}))};
 const edit=id=>{const n=notes.find(x=>x.id===id);if(!n)return list();const ta=h('textarea',{class:'paper','aria-label':'Note'});ta.value=n.text;
  ta.oninput=()=>{n.text=ta.value;n.t=Date.now();saveNotes(notes)};
  const del=h('button',{class:'nb red',text:'Delete',onclick:()=>{if(del.dataset.c){notes=notes.filter(x=>x.id!==id);saveNotes(notes);list()}else{del.dataset.c='1';del.textContent='Sure?'}}});
  v.replaceChildren(nav('Note',h('button',{class:'nb',text:'Notes',onclick:()=>{if(!n.text.trim()){notes=notes.filter(x=>x.id!==id);saveNotes(notes)}list()}}),del),ta);setTimeout(()=>ta.focus(),50)};
 if(opts.note)edit(opts.note);else list()};

// ================= Mail =================
const MAIL=[
 {id:'sec',init:1,from:'Head of North Pole Security',subj:'Incident report: vault breach',body:'Sir, someone wrote their name on the Nice List last night. My guards saw nothing. NOTHING. I have doubled the flashlight budget. If you\'d like to see how it happened, open the Nice List app on your phone.'},
 {id:'maya',init:1,from:'Maya (age 7)',subj:'My list (I was MOSTLY good)',body:'Dear Santa, I was mostly good this year. I only put glitter in my brother\'s shoes once. I would like a telescope and a puppy. If the puppy is too hard, two telescopes. Love, Maya. P.S. I am leaving you oatmeal cookies.'},
 {id:'coal',init:1,from:'Workshop Supply Co.',subj:'Your coal order has shipped',body:'Order #NP-1224: 4 tons of decorative coal, 1 giant roll of ribbon (backordered), 900 jingle bells. Estimated arrival: before the 24th, weather permitting.'},
 {id:'hr',init:1,from:'Elf HR',subj:'Reminder: cookie breaks are mandatory',body:'Per North Pole policy, every elf takes a 15-minute cookie break every 2 hours. This includes you, Santa. Especially you.'},
 {id:'krampus',init:1,from:'Krampus',subj:'Found something of yours?',body:'Saw your phone sticking out of a snowbank. Left it there. Didn\'t want to spoil the fun. See you on the forest path. - K'},
 {id:'vet',init:1,from:'North Pole Reindeer Clinic',subj:'Comet\'s checkup results',body:'Good news: Comet is perfectly healthy. He is not, as he claimed, "allergic to slow flying." Recommended: fewer loop-de-loops, more carrots. Next appointment: January 3.'},
 {id:'leo',init:1,from:'Leo (age 9)',subj:'Questions for Santa (please answer all)',body:'Dear Santa, 1. How do you fit down the chimney? 2. Do reindeer get tired? 3. Can I have a robot that does my homework? 4. If no to 3, can I have a robot that does my brother\'s homework? Thank you. Leo.'},
 {id:'insure',init:1,from:'Sleigh Mutual Insurance',subj:'Your policy renewal',body:'Dear Mr. Claus, your sleigh policy renews January 1. Note: our records show 3 chimney-related claims and 1 incident described only as "the roof in Ohio." Premiums may adjust accordingly.'},
 {id:'union',init:1,from:'Elf Workers Union, Local 1225',subj:'Proposal: longer cookie breaks',body:'Members request cookie breaks be extended from 15 to 20 minutes, plus one (1) additional hot cocoa per shift. We are prepared to negotiate. We are also prepared to sing about it.'},
 {id:'grocery',init:1,from:'Mrs. Claus',subj:'Grocery list (do NOT lose this one)',body:'Flour (40 lbs), butter (lots), brown sugar, ginger, 3,000 eggs, carrots for the reindeer, ONE carrot for Steve the snowman, and new reading glasses for you because you keep "misplacing" the Nice List.'},
 {id:'hoa',init:1,from:'Elm Street Homeowners Association',subj:'Re: Re: Re: Chimney size complaint',body:'Mr. Claus, for the fourth year in a row, a resident reports you "got stuck for twenty minutes and ate an entire plate of cookies while waiting." Chimneys are not drive-thrus. Please review the attached HOA guidelines (page 41, Section C: Sleighs on Roofs).'},
 {id:'postal',init:1,from:'North Pole Postal Service',subj:'We missed you! Package could not be delivered',body:'We attempted to deliver a package addressed to "Santa Claus." The recipient was out delivering packages. We will try again tomorrow. And the day after. This has been going on since 1823.'},
 {id:'report',init:1,from:'Head Elf Tinsel',subj:'Weekly workshop report',body:'Toys built: 4,203,117. Toys tested: 4,203,116 (the drum is too loud to test). Cookie breaks taken: 12,880. Elves who asked if the yo-yo line could be renamed "The Yo-Yo Zone": all of them. Request denied.'},
 {id:'oof',init:1,from:'Krampus',subj:'Automatic reply: Out of office',body:'I am currently out of the office being mysterious in the woods. For urgent matters, please scream into the forest. I will not respond, but it will be cathartic.'},
 {id:'kid3',from:'Ava (age 6)',subj:'I drew you a picture',body:'Dear Santa, I drew you and the reindeer. The brown blob is Dasher. The other brown blob is also Dasher because he is fast. I would like a bike that is purple. Love Ava.'},
 {id:'storage',from:'ClausPhone',subj:'Your storage is almost full',body:'You have 2,000,000,014 photos of cookies. Consider deleting some, or upgrading to ClausCloud Unlimited (includes reindeer photo backup).'},
 {id:'penguin',from:'Penguin Pete',subj:'Re: Directions?',body:'Hi Santa! Thank you for the map. I followed it very carefully and I am now in your kitchen. Is this the South Pole? Mrs. Claus says no but I think she is joking.'},
 {id:'kid4',from:'Sam (age 8)',subj:'Change of plans',body:'Dear Santa, I changed my mind. Instead of a skateboard I would like a dragon. A small one. I will feed it. Please tell the reindeer it is friendly.'},
 {id:'krampus2',from:'Krampus',subj:'Race challenge',body:'You. Me. The forest path. Loser shovels the other one\'s driveway. Open Krampus Run if you dare. - K'}];
N.MAIL=MAIL;

// ================= incoming notifications (scripted) =================
N.INCOMING=[
 ['text','comet','Boss, the sleigh GPS is talking to me again. It called me "recalculating."'],
 ['elfie','mrs.claus','liked your post.'],
 ['text','unknown','FINAL NOTICE: your sleigh\'s extended warranty is about to expire. Reply YES to protect your runners.'],
 ['call','mrsclaus'],
 ['mail','kid3'],
 ['text','mrsclaus','Are you eating the cookies I left for the elves? I counted them.'],
 ['elfie','krampus.official','commented: "nice hat, old man"'],
 ['text','penguin','Quick question. Which way is south? Asking from your roof.'],
 ['mail','storage'],
 ['text','tinsel','Good news: the yo-yo line is back on schedule! Bad news: we\'re out of ribbon.'],
 ['elfie','comet.flies','tagged you in a post.'],
 ['text','snowman','Still no carrot. But a bird sat on me today. So that was nice.'],
 ['mail','penguin'],
 ['text','dasher','Just ran 40 laps around the stable. Comet ran 12. Just saying.'],
 ['elfie','penguin.pete','started following you.'],
 ['call','krampus'],
 ['text','security','Sir, the Nice List intruder may still be on the premises. Also, have you seen your phone?'],
 ['mail','kid4'],
 ['text','krampus','Race me in Krampus Run. Loser shovels the driveway.'],
 ['elfie','headelf.tinsel','liked your comment.'],
 ['mail','krampus2'],
 ['call','unknown'],
 ['text','mrsclaus','Whoever has this phone: there are fresh cookies if you bring it home.']];

// ================= Photos =================
const PH=[['Team selfie before practice flight','#1c3a6a',`<rect width="120" height="90" fill="#1c3a6a"/><circle cx="96" cy="18" r="8" fill="#fff6dc"/><rect y="66" width="120" height="24" fill="#e8f0ff"/>${[20,48,76].map((x,i)=>`<g transform="translate(${x} 48)"><ellipse cx="0" cy="8" rx="10" ry="9" fill="#8b5a2b"/><path d="M-5 0-9-12-13-14M-9-12-6-17M5 0 9-12 13-14M9-12 6-17" stroke="#d9c08a" stroke-width="2" fill="none"/><circle cx="-3" cy="6" r="1.3" fill="#111"/><circle cx="3" cy="6" r="1.3" fill="#111"/><circle cx="0" cy="13" r="${i===1?3.4:2.4}" fill="${i===1?'#e33':'#3a2414'}"/></g>`).join('')}<g transform="translate(104 52)"><circle r="9" fill="#f1c6a1"/><path d="M-10-4q10-16 20 0z" fill="#d22"/><circle cx="10" cy="-6" r="3" fill="#fff"/><path d="M-8 2q8 14 16 0" fill="#fff"/></g>`],
 ['Cookie haul, last Christmas','#5a2e17',`<rect width="120" height="90" fill="#6a3a1c"/><ellipse cx="60" cy="52" rx="46" ry="26" fill="#f4f1ea"/>${[[42,46],[60,40],[78,46],[50,58],[70,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#d9a05a"/><circle cx="${x-3}" cy="${y-2}" r="1.6" fill="#4a2a14"/><circle cx="${x+3}" cy="${y+3}" r="1.6" fill="#4a2a14"/>`).join('')}<rect x="92" y="18" width="14" height="28" rx="3" fill="#fff"/><rect x="92" y="18" width="14" height="10" fill="#cfe8ff"/>`],
 ['Mrs. Claus\'s birthday cake','#3a1a2a',`<rect width="120" height="90" fill="#3a1a2a"/><rect x="30" y="42" width="60" height="30" rx="4" fill="#f6d2dc"/><rect x="36" y="28" width="48" height="16" rx="3" fill="#fbe6ec"/>${[44,54,64,74].map(x=>`<rect x="${x}" y="18" width="3" height="10" fill="#7ec8ff"/><circle cx="${x+1.5}" cy="15" r="2.6" fill="#ffd34d"/>`).join('')}<path d="M30 52q10 6 20 0t20 0 20 0" stroke="#e0263c" stroke-width="3" fill="none"/>`],
 ['Workshop, 3am, quota day','#0e1a30',`<rect width="120" height="90" fill="#0e1a30"/><rect x="10" y="30" width="100" height="50" fill="#5a2a2a"/><path d="M6 32 60 8l54 24z" fill="#3a1a1a"/>${[22,48,74].map(x=>`<rect x="${x}" y="44" width="18" height="16" fill="#ffd27a"/>`).join('')}<rect x="54" y="64" width="12" height="16" fill="#2a120a"/><circle cx="20" cy="12" r="1" fill="#fff"/><circle cx="96" cy="8" r="1" fill="#fff"/>`],
 ['Sleigh, fresh from the wash','#18304a',`<rect width="120" height="90" fill="#9fc4e8"/><rect y="70" width="120" height="20" fill="#e8f0ff"/><path d="M14 68h88" stroke="#e8c25a" stroke-width="4"/><path d="M20 66h70q10 0 10-14V34H80v14H30q-10 0-10 18z" fill="#c8233a"/><path d="M26 58h56" stroke="#e8c25a" stroke-width="3"/><circle cx="88" cy="28" r="3" fill="#fff"/><path d="M100 20l4-4M104 28h5M96 14v-5" stroke="#fff" stroke-width="2"/>`],
 ['Is that... Krampus in the back?','#0a1a14',`<rect width="120" height="90" fill="#123628"/><path d="M80 20c-6-10-2-16 4-16-3 5 0 10 4 12zM96 20c6-10 2-16-4-16 3 5 0 10-4 12z" fill="#ead9b8"/><ellipse cx="88" cy="30" rx="10" ry="11" fill="#2a1410"/><circle cx="84" cy="28" r="2" fill="#ffd34d"/><circle cx="92" cy="28" r="2" fill="#ffd34d"/>${[30,56].map(x=>`<path d="M${x-18} 80 ${x} 30l18 50z" fill="#1f5a3a"/>`).join('')}<rect y="80" width="120" height="10" fill="#e8f0ff"/><g transform="translate(44 62)"><circle r="9" fill="#f1c6a1"/><path d="M-10-4q10-16 20 0z" fill="#d22"/><path d="M-8 2q8 14 16 0" fill="#fff"/></g>`]];
N.PH=PH;

// ================= Scores =================
V.scores=v=>{const G=[['krampus','Krampus Run','krampusRun.best',''],['elfhop','Elf Hop','npod.best.elfhop',' pts'],['sugar','Sugarplum Slice','npod.best.sugarplum',' sliced'],['wrap','Wrapper Toss','npod.best.wrapper',' in a row'],['rocket','Rocket Reindeer','npod.best.rocket',' m']];
 const key={krampus:'krampus',elfhop:'elfhop',sugar:'sugarplum',wrap:'wrapper',rocket:'rocket'};let beat=0;
 const rows=G.map(([id,name,lk,unit])=>{const me=+ls().get(lk,'0')||0,sb=N.SANTA_BEST[key[id]],win=me>sb;if(win)beat++;
  return h('li',{},h('div',{class:'row'},N.icon(id),h('span',{class:'grow'},h('div',{text:name,style:'font-weight:700'}),h('div',{class:'sub',text:'You: '+me.toLocaleString()+unit}),h('div',{class:'sub',text:'Santa: '+sb.toLocaleString()+unit})),win?h('span',{text:'Beat Santa!',style:'background:#ffd34d;color:#3a2606;border-radius:999px;padding:calc(var(--u)*3) calc(var(--u)*8);font-weight:700;font-size:calc(var(--u)*11)'}):h('button',{class:'nb blue',text:'Play',onclick:()=>{N.goHome(true);setTimeout(()=>N.openApp(id),450)}})))});
 v.append(nav('Scores'),h('div',{class:'vb felt'},h('div',{style:'text-align:center;padding:calc(var(--u)*14) 0 calc(var(--u)*6)'},h('div',{text:'Santa\'s Leaderboard',style:'font-size:calc(var(--u)*20);font-weight:700;text-shadow:0 2px 3px rgba(0,0,0,.4)'}),h('div',{class:'sub',text:'You\'ve beaten Santa in '+beat+' of '+G.length+' games'})),h('ul',{class:'list'},...rows)))};

// ================= Countdown =================
function takeoff(){const n=new Date();let t=new Date(n.getFullYear(),11,24,18);if(n>=new Date(n.getFullYear(),11,26))t=new Date(n.getFullYear()+1,11,24,18);return t}
V.count=v=>{const vals=['Days','Hours','Minutes','Seconds'].map(l=>{const b=h('b',{text:'0'});return[b,h('div',{class:'tile'},b,h('span',{text:l}))]});const cap=h('p',{style:'text-align:center;font-size:calc(var(--u)*15);margin:0 calc(var(--u)*14);color:#334'});
 v.append(nav('Takeoff'),h('div',{class:'vb',style:'background:linear-gradient(#e9ecf1,#c9d2e0)'},h('p',{text:'Christmas Eve sleigh departure, 6:00 PM',style:'text-align:center;font-weight:700;margin:calc(var(--u)*14) 0 0;color:#223'}),h('div',{class:'tiles'},...vals.map(x=>x[1])),cap));
 const up=()=>{const n=new Date(),t=takeoff();let s=Math.max(0,Math.floor((t-n)/1000));if(s===0){cap.textContent='Santa should be delivering right now. Without his phone. Oh no.'}else cap.textContent='Until takeoff. Mrs. Claus says he still hasn\'t packed.';
  [Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].forEach((q,i)=>vals[i][0].textContent=String(q))};up();const id=setInterval(up,1000);N.stopFns.push(()=>clearInterval(id))};

// ================= Weather =================
V.weather=v=>{const days=[['Today','Light snow',-31,-40],['Tue','Snow',-28,-37],['Wed','Blizzard',-35,-44],['Thu','Clear for flying',-30,-38],['Fri','Snow',-27,-36]],route=[['Pacific crossing','Tailwind, excellent'],['Rooftops, Europe','Icy, mind the runners'],['Chimneys, worldwide','Sooty, as usual'],['Reindeer mood','Excited']];
 v.append(nav('Weather'),h('div',{class:'vb',style:'background:linear-gradient(#3e8fe8,#163f8a);color:#fff;text-align:center;padding-top:calc(var(--u)*14)'},h('div',{text:'North Pole',style:'font-size:calc(var(--u)*24);font-weight:700'}),h('div',{text:'-31°',style:'font-size:calc(var(--u)*68);font-weight:200;line-height:1.1'}),h('div',{text:'Light snow. Heavy reindeer traffic.',style:'font-size:calc(var(--u)*14);opacity:.9'}),
  h('ul',{class:'list',style:'background:rgba(255,255,255,.12);margin:calc(var(--u)*14) calc(var(--u)*12);border-radius:calc(var(--u)*10);text-align:left'},...days.map(d=>h('li',{style:'border-color:rgba(255,255,255,.2)'},h('div',{class:'row',style:'cursor:default'},h('b',{text:d[0],style:'width:28%'}),h('span',{text:d[1],class:'grow'}),h('span',{text:d[2]+'° / '+d[3]+'°'}))))),
  h('div',{text:'Flight conditions',style:'font-weight:700;text-align:left;margin:0 calc(var(--u)*14)'}),h('ul',{class:'list',style:'background:rgba(255,255,255,.12);margin:calc(var(--u)*6) calc(var(--u)*12) calc(var(--u)*16);border-radius:calc(var(--u)*10);text-align:left'},...route.map(d=>h('li',{style:'border-color:rgba(255,255,255,.2)'},h('div',{class:'row',style:'cursor:default'},h('span',{text:d[0],class:'grow'}),h('b',{text:d[1]})))))))};

// ================= Clock =================
const ICO_T={world:'<svg viewBox="0 0 22 22"><circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 11h18M11 2c-4 4-4 14 0 18M11 2c4 4 4 14 0 18" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>',sw:'<svg viewBox="0 0 22 22"><circle cx="11" cy="12.5" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 12.5V7.5M9 2h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',tm:'<svg viewBox="0 0 22 22"><path d="M5 2h12M5 20h12M6 2c0 6 10 6 10 9s-10 3-10 9M16 2c0 6-10 6-10 9s10 3 10 9" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>'};
const SW={on:false,start:0,acc:0,laps:[]};
V.clock=(v,opts={})=>{let tab=opts.tab??0,int=null;const body=h('div',{class:'vb',style:'background:#eef0f4'});
 const zones=[['Here',undefined],['North Pole (Santa time)','UTC'],['First stop: Kiritimati','Pacific/Kiritimati'],['Sydney','Australia/Sydney'],['London','Europe/London'],['New York','America/New_York'],['Last stop: Honolulu','Pacific/Honolulu']];
 const fmtSW=ms=>{const t=Math.floor(ms/10);return pad(Math.floor(t/6000))+':'+pad(Math.floor(t/100)%60)+'.'+pad(t%100)};
 const render=()=>{clearInterval(int);body.replaceChildren();[...tabs.children].forEach((b,i)=>b.setAttribute('aria-selected',String(i===tab)));
  if(tab===0){const ul=h('ul',{class:'list'});const draw=()=>{ul.replaceChildren(...zones.map(([n,z])=>{let t;try{t=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit',hour12:!N.S.h24,timeZone:z})}catch(e){t='--'}return h('li',{},h('div',{class:'row',style:'cursor:default'},h('span',{class:'grow',text:n,style:'font-weight:700;color:#111'}),h('span',{text:t,style:'font-size:calc(var(--u)*22);font-weight:300;color:#111'})))}))};draw();int=setInterval(draw,5000);body.append(h('p',{class:'sub',text:'Santa\'s delivery route, in order.',style:'text-align:center'}),ul)}
  else if(tab===1){const disp=h('div',{class:'bigtime'}),laps=h('ul',{class:'list'}),a=h('button',{class:'cbtn'}),b=h('button',{class:'cbtn'});
   const el=()=>SW.acc+(SW.on?Date.now()-SW.start:0);
   const ui=()=>{disp.textContent=fmtSW(el());a.textContent=SW.on?'Stop':'Start';a.className='cbtn '+(SW.on?'stop':'go');b.textContent=SW.on?'Lap':'Reset';b.disabled=!SW.on&&!el();laps.replaceChildren(...SW.laps.map((l,i)=>h('li',{},h('div',{class:'row',style:'cursor:default;color:#111'},h('span',{class:'grow',text:'Lap '+(SW.laps.length-i)}),h('span',{text:fmtSW(l)})))))};
   a.onclick=()=>{if(SW.on){SW.acc+=Date.now()-SW.start;SW.on=false}else{SW.start=Date.now();SW.on=true}ui()};
   b.onclick=()=>{if(SW.on)SW.laps.unshift(el());else{SW.acc=0;SW.laps=[]}ui()};ui();int=setInterval(()=>disp.textContent=fmtSW(el()),50);body.append(disp,h('div',{class:'cbtns'},b,a),laps)}
  else{const T=N.timer;let pick=T.dur||300;const disp=h('div',{class:'bigtime'}),go=h('button',{class:'cbtn'}),cancel=h('button',{class:'cbtn',text:'Cancel'});
   const ui=()=>{const s=T.end?Math.max(0,Math.ceil((T.end-Date.now())/1000)):T.left||pick;disp.textContent=(s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s/60)%60)+':'+pad(s%60);go.textContent=T.end?'Pause':T.left?'Resume':'Start';go.className='cbtn '+(T.end?'stop':'go');cancel.disabled=!T.end&&!T.left};
   go.onclick=()=>{N.audio();if(T.end){T.left=Math.ceil((T.end-Date.now())/1000);T.end=null}else{T.end=Date.now()+(T.left||pick)*1000;T.dur=pick;T.left=0}ui()};
   cancel.onclick=()=>{T.end=null;T.left=0;ui()};
   const pre=h('div',{class:'presets'},...[[1,'1 min'],[3,'Cocoa 3 min'],[5,'5 min'],[12,'Cookies 12 min'],[30,'Nap 30 min']].map(([m,l])=>h('button',{text:l,onclick:()=>{if(T.end)return;T.left=0;pick=m*60;T.dur=pick;ui()}})));
   N.onTimer=ui;ui();int=setInterval(ui,250);body.append(disp,h('div',{class:'cbtns'},cancel,go),pre,h('p',{class:'sub',text:'The timer keeps running when you leave the app. You\'ll get a banner when it ends.',style:'text-align:center;padding:0 calc(var(--u)*20)'}))}};
 const tabs=h('div',{class:'tabs',role:'tablist'},...[['World Clock','world'],['Stopwatch','sw'],['Timer','tm']].map(([l,ic],i)=>h('button',{role:'tab',html:ICO_T[ic]+'<span>'+l+'</span>',onclick:()=>{tab=i;render()}})));
 v.append(nav('Clock'),body,tabs);render();N.stopFns.push(()=>{clearInterval(int);N.onTimer=null})};

// ================= Calculator =================
V.calc=v=>{let cur='0',acc=null,op=null,fresh=true;const disp=h('div',{class:'cdisp',text:'0'}),opBtns={};
 const fmt=x=>{if(!isFinite(x))return'Error';const s=String(+x.toPrecision(10));return s.length>11?(+x).toExponential(5):s};
 const show=()=>{disp.textContent=cur;disp.style.fontSize=cur.length>8?'calc(var(--u)*36)':'';Object.entries(opBtns).forEach(([k,b])=>b.classList.toggle('on',op===k&&fresh))};
 const calc=(a,b,o)=>o==='+'?a+b:o==='-'?a-b:o==='×'?a*b:o==='÷'?a/b:b;
 const press=k=>{if(/\d/.test(k)){if(fresh||cur==='0'||cur==='Error'){cur=k;fresh=false}else if(cur.replace(/[-.]/g,'').length<10)cur+=k}
  else if(k==='.'){if(fresh){cur='0.';fresh=false}else if(!cur.includes('.'))cur+='.'}
  else if(k==='C'){cur='0';acc=null;op=null;fresh=true}
  else if(k==='±'){if(cur!=='0')cur=cur.startsWith('-')?cur.slice(1):'-'+cur}
  else if(k==='%'){cur=fmt(parseFloat(cur)/100)}
  else if('+-×÷'.includes(k)){if(op&&!fresh){cur=fmt(calc(acc,parseFloat(cur),op))}acc=parseFloat(cur);op=k;fresh=true}
  else if(k==='='){if(op!==null){cur=fmt(calc(acc,parseFloat(cur),op));op=null;acc=null;fresh=true}}
  show()};
 const keys=h('div',{class:'ckeys'},...[['C','fn'],['±','fn'],['%','fn'],['÷','op'],['7'],['8'],['9'],['×','op'],['4'],['5'],['6'],['-','op'],['1'],['2'],['3'],['+','op'],['0','z'],['.'],['=','op']].map(([k,c])=>{const b=h('button',{class:c||'',text:k,'aria-label':k==='-'?'minus':k,onclick:()=>press(k)});if(c==='op'&&k!=='=')opBtns[k]=b;return b}));
 const kd=e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const m={'*':'×','/':'÷','Enter':'=','Escape':null,'Backspace':'C','c':'C'};let k=e.key in m?m[e.key]:e.key;if(k&&('0123456789.+-×÷=C%'.includes(k))){e.preventDefault();press(k)}};
 addEventListener('keydown',kd);N.stopFns.push(()=>removeEventListener('keydown',kd));
 v.style.background='#000';v.append(h('div',{class:'calc'},disp,keys))};

// ================= SnowTube =================
V.snowtube=v=>{const vids=[['How to fit down a narrow chimney','6:12','3.1M','#3a6ea8'],['Reindeer takeoff fails (compilation)','4:12','1.2M','#a83a5a'],['10 hours of crackling fireplace','10:00:00','22M','#a86a2a'],['Elf unboxes a stapler','6:03','91K','#2a8a5a'],['Krampus reacts to the Nice List','3:30','4.4M','#5a2a8a'],['Sleigh maintenance for beginners','12:48','640K','#2a5a8a']];
 const msg=h('div',{style:'display:none;position:absolute;inset:0;background:rgba(0,0,0,.78);color:#fff;place-items:center;text-align:center;padding:calc(var(--u)*30);font-size:calc(var(--u)*17);z-index:2'});
 v.append(nav('Watch Later'),h('div',{class:'vb',style:'position:relative;background:#f2f2f2'},h('p',{class:'sub',text:'Santa\'s saved videos',style:'padding:calc(var(--u)*8) calc(var(--u)*12) 0;margin:0'}),
  h('ul',{class:'list'},...vids.map(q=>h('li',{},h('button',{onclick:()=>{msg.style.display='grid';msg.textContent='This video is wrapped until Christmas morning. No peeking!';setTimeout(()=>msg.style.display='none',1800)}},h('span',{style:`flex:none;width:calc(var(--u)*96);height:calc(var(--u)*54);border-radius:calc(var(--u)*4);background:linear-gradient(135deg,${q[3]},#111);display:grid;place-items:center;color:#fff;font-size:calc(var(--u)*18)`,text:'▶'}),h('span',{class:'grow'},h('div',{text:q[0],style:'font-weight:700;font-size:calc(var(--u)*13);color:#111'}),h('div',{class:'sub',text:q[2]+' views, '+q[1]})))))),msg))};

// ================= Sleigh Web (Santa's browser) =================
const PAGES={
 home:['Bookmarks',b=>[h('h2',{text:'Santa\'s Bookmarks'}),h('div',{class:'bm'},...[['nicelist','Nice List Admin'],['reindeer','Reindeer Weather'],['cookies','Cookie Reviews'],['chimneys','Chimney Directory']].map(([k,l])=>h('button',{text:l,onclick:()=>b(k)})))]],
 nicelist:['northpole.web/nicelist',()=>[h('h2',{text:'Nice List Admin'}),h('p',{text:'Session expired. Please sign in with Santa\'s thumbprint.'}),h('p',{text:'Security notice: 1 unauthorized signature detected in the Vault last night.',style:'color:#c8233a;font-weight:700'})]],
 reindeer:['reindeer-weather.np',()=>[h('h2',{text:'Reindeer Weather'}),h('p',{text:'Tonight: clear skies over the North Pole, perfect for a practice flight. Antler frost advisory after midnight.'}),h('p',{text:'Visibility: 4 nose-lengths.'})]],
 cookies:['cookiereviews.np',b=>[h('h2',{text:'Cookie Reviews'}),...[['Chocolate chip','5 stars. A classic.'],['Oatmeal raisin','4 stars. Underrated.'],['Gingerbread','5 stars. Mrs. Claus\'s recipe wins.'],['Fruitcake','2 stars. Please stop.']].map(([n,r])=>h('p',{},h('b',{text:n+': '}),r)),h('button',{class:'lnk',text:'Back to bookmarks',onclick:()=>b('home')})]],
 chimneys:['chimneys.np',()=>[h('h2',{text:'Chimney Directory'}),h('p',{text:'Narrowest chimney on the route: 11 inches. Santa\'s note: "suck in."'}),h('p',{text:'Houses with no chimney: use the front door, wipe your boots.'})]]};
V.web=v=>{let hist=['home'],idx=0;const addr=h('input',{'aria-label':'Address','spellcheck':'false'}),page=h('div',{class:'page-web'}),back=h('button',{text:'‹','aria-label':'Back'}),fwd=h('button',{text:'›','aria-label':'Forward'});
 const why=['A reindeer chewed through the cable.','The router is buried under three feet of snow.','The elves are streaming the Yule log in 4K.'];
 const show=k=>{const p=PAGES[k];if(p){addr.value=p[0];page.replaceChildren(...p[1](go))}else{addr.value=k;page.replaceChildren(h('h2',{text:'Santa\'s WiFi is down'}),h('p',{text:why[Math.floor(Math.random()*why.length)]}),h('button',{class:'lnk',text:'Go to bookmarks',onclick:()=>go('home')}))}back.disabled=idx===0;fwd.disabled=idx>=hist.length-1};
 const go=k=>{hist=hist.slice(0,idx+1);hist.push(k);idx++;show(k)};
 back.onclick=()=>{if(idx>0){idx--;show(hist[idx])}};fwd.onclick=()=>{if(idx<hist.length-1){idx++;show(hist[idx])}};
 addr.onkeydown=e=>{if(e.key!=='Enter')return;const q=addr.value.toLowerCase();const k=Object.keys(PAGES).find(x=>q.includes(x)||PAGES[x][0].toLowerCase()===q)||q;go(k)};
 v.append(nav('Sleigh Web'),h('div',{class:'addr'},addr),h('div',{class:'vb',style:'background:#fff'},page),h('div',{class:'tb'},back,fwd,h('button',{text:'Bookmarks',style:'font-size:calc(var(--u)*13)',onclick:()=>go('home')})));show('home')};

// ================= Jingles (Santa's playlist) =================
const SONGS=[['Jingle Bells','Public domain, 1857',132,[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[67,1],[67,1],[65,1],[62,1],[60,4]]],
 ['Deck the Halls','Traditional Welsh',132,[[67,1.5],[65,.5],[64,1],[62,1],[60,1],[62,1],[64,1],[60,1],[62,.5],[64,.5],[65,.5],[62,.5],[64,1.5],[62,.5],[60,1],[59,1],[60,2],[67,1.5],[65,.5],[64,1],[62,1],[60,1],[62,1],[64,1],[60,1],[62,.5],[64,.5],[65,.5],[62,.5],[64,1.5],[62,.5],[60,1],[59,1],[60,2]]],
 ['We Wish You a Merry Christmas','Traditional English',150,[[60,1],[65,1],[65,.5],[67,.5],[65,.5],[64,.5],[62,1],[62,1],[62,1],[67,1],[67,.5],[69,.5],[67,.5],[65,.5],[64,1],[60,1],[60,1],[69,1],[69,.5],[70,.5],[69,.5],[67,.5],[65,1],[62,1],[60,.5],[60,.5],[62,1],[67,1],[64,1],[65,2]]],
 ['Silent Night','Gruber, 1818',100,[[67,1.5],[69,.5],[67,1],[64,3],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[77,1.5],[74,.5],[71,1],[72,3],[76,3],[72,1.5],[67,.5],[64,1],[67,1.5],[65,.5],[62,1],[60,6]]]];
const PL={i:-1,ac:null,t0:0,len:0,timer:0,m:null};
N.onVol=()=>{if(PL.m)PL.m.gain.value=.5*N.volF()};
function plStop(){clearTimeout(PL.timer);if(PL.ac){PL.ac.close().catch(()=>{});PL.ac=null}PL.i=-1}
N.stopSound=plStop;
V.jingles=v=>{const title=h('div',{text:'Not playing',style:'font-weight:700;font-size:calc(var(--u)*16)'}),sub=h('div',{class:'sub',style:'color:#ccd',text:'Santa\'s Playlist'}),bar=h('i'),ppSvg=h('span');
 const PLAY='<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff"/></svg>',PAUSE='<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" fill="#fff"/><rect x="14" y="4" width="4" height="16" fill="#fff"/></svg>';
 const rows=SONGS.map((s,i)=>h('li',{},h('button',{onclick:()=>play(i)},h('span',{style:'flex:none;width:calc(var(--u)*40);height:calc(var(--u)*40);border-radius:calc(var(--u)*4);background:linear-gradient(135deg,'+['#c8233a,#5a0b18','#2f9e5c,#0f3a22','#d9a94a,#6a4a10','#2f5ea8,#0f1f4a'][i]+')'}),h('span',{class:'grow'},h('div',{text:s[0],style:'font-weight:700;color:#111'}),h('div',{class:'sub',text:s[1]})))));
 const ui=()=>{rows.forEach((r,i)=>r.style.background=i===PL.i?'#dbe8ff':'');title.textContent=PL.i>=0?SONGS[PL.i][0]:'Not playing';ppSvg.innerHTML=PL.i>=0?PAUSE:PLAY};
 const play=i=>{plStop();if(N.muted()){sub.textContent='Sound is off. Turn it on in Settings.';return}sub.textContent='Santa\'s Playlist';try{PL.ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}PL.i=(i+SONGS.length)%SONGS.length;const s=SONGS[PL.i],ac=PL.ac,m=ac.createGain();m.gain.value=.5*(N.volF?N.volF():1);PL.m=m;m.connect(ac.destination);let t=ac.currentTime+.1;const spb=60/s[2];PL.t0=t;
  for(const[n,b]of s[3]){const f=440*2**((n-69)/12);for(const[mul,vol,ty]of[[1,.22,'triangle'],[2,.05,'sine'],[3.01,.03,'sine']]){const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f*mul;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.25,b*spb));o.connect(g);g.connect(m);o.start(t);o.stop(t+b*spb+.1)}t+=b*spb}
  PL.len=t-PL.t0;PL.timer=setTimeout(()=>{plStop();ui()},(t-ac.currentTime)*1000+300);ui()};
 const prog=setInterval(()=>{bar.style.width=PL.ac&&PL.len?Math.min(100,(PL.ac.currentTime-PL.t0)/PL.len*100)+'%':'0'},200);N.stopFns.push(()=>{clearInterval(prog);plStop()});
 v.append(nav('Jingles'),h('div',{class:'player'},h('div',{style:'display:flex;gap:calc(var(--u)*12);align-items:center'},h('div',{style:'flex:none;width:calc(var(--u)*60);height:calc(var(--u)*60);border-radius:calc(var(--u)*6);background:radial-gradient(circle at 35% 35%,#ff6b74,#7a0a18);box-shadow:0 2px 8px #000'}),h('div',{class:'grow'},title,sub)),h('div',{class:'prog'},bar),
  h('div',{class:'pctl'},h('button',{'aria-label':'Previous',html:'<svg viewBox="0 0 24 24"><path d="M6 5v14M19 5 8 12l11 7z" stroke="#fff" stroke-width="2" fill="#fff"/></svg>',onclick:()=>play((PL.i<0?0:PL.i)-1)}),h('button',{'aria-label':'Play or pause',onclick:()=>{if(PL.i>=0){plStop();ui()}else play(0)}},ppSvg),h('button',{'aria-label':'Next',html:'<svg viewBox="0 0 24 24"><path d="M18 5v14M5 5l11 7-11 7z" stroke="#fff" stroke-width="2" fill="#fff"/></svg>',onclick:()=>play((PL.i<0?-1:PL.i)+1)}))),h('div',{class:'vb'},h('ul',{class:'list'},...rows)));ui()};

// ================= Settings =================
V.settings=v=>{const S=N.S;
 const sw=(label,get,set)=>{const b=h('button',{class:'sw',role:'switch','aria-label':label,'aria-checked':String(!!get())});b.onclick=()=>{const nv=!get();set(nv);b.setAttribute('aria-checked',String(nv))};return h('div',{class:'grow-row'},h('span',{text:label}),b)};
 const confirmBtn=(label,fn)=>{const b=h('button',{class:'link red',text:label});b.onclick=()=>{if(b.dataset.c){fn();b.textContent='Done';delete b.dataset.c;setTimeout(()=>b.textContent=label,1400)}else{b.dataset.c='1';b.textContent='Tap again to confirm'}};return h('div',{class:'grow-row'},b)};
 const WALLS=[['night','Snowy Night'],['aurora','Aurora'],['forest','Forest'],['fire','Fireplace'],['candy','Candy Cane']];
 const walls=h('div',{class:'walls'},...WALLS.map(([k,l])=>{const b=h('button',{'aria-label':l,'aria-pressed':String(S.wall===k)},h('span',{class:'wall','data-w':k}));b.onclick=()=>{S.wall=k;N.saveS();walls.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};return b}));
 v.append(nav('Settings'),h('div',{class:'vb pin'},
  h('div',{class:'ghead',text:'Wallpaper'}),h('div',{class:'group'},walls),
  h('div',{class:'ghead',text:'General'}),h('div',{class:'group'},sw('Sounds',()=>!N.muted(),on=>N.setMuted(!on)),(()=>{const r=h('input',{type:'range',min:'0',max:'16',step:'1','aria-label':'Volume',style:'flex:1;accent-color:var(--blue)'});r.value=String(N.vol());r.oninput=()=>N.setVol(+r.value-N.vol());return h('div',{class:'grow-row'},h('span',{text:'Volume'}),r)})(),sw('24-Hour Time',()=>S.h24,on=>{S.h24=on;N.saveS()}),sw('Lock Screen',()=>S.lock,on=>{S.lock=on;N.saveS()}),sw('Passcode Lock',()=>S.pass,on=>{S.pass=on;N.saveS()}),sw('Notifications',()=>S.notifs!==false,on=>{S.notifs=on;N.saveS()})),
  h('div',{class:'ghead',text:'Reset'}),h('div',{class:'group'},confirmBtn('Reset Home Screen Layout',()=>N.resetLayout()),confirmBtn('Reset Game Scores',()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('npod.best.')||k.startsWith('krampusRun')||k.startsWith('opNiceList')).forEach(k=>localStorage.removeItem(k))}catch(e){}}),confirmBtn('Reset Messages, Notes and Mail',()=>{N.resetData();N.updateBadges()})),
  h('div',{class:'ghead',text:'About'}),h('div',{class:'group'},...[['Name','Santa\'s ClausPhone'],['Model','ClausPhone 25 Pro Max'],['Owner','S. Claus'],['Carrier','North Pole Wireless'],['Capacity','2 billion cookies'],['If found','Please return to the North Pole. Reward: one (1) cookie.']].map(([a,b])=>h('div',{class:'grow-row',style:'font-weight:400'},h('b',{text:a}),h('span',{text:b,style:'text-align:right;color:#5a6478'})))),h('div',{style:'height:calc(var(--u)*20)'})))};
})();
