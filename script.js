(function(){
  var CL=[
    {t:'Spot the fabrication pattern',
     intro:'Read an AI reply. Find what is wrong in one line. Then pick a safe next step.',
     q1:'Which fabrication pattern do you see?',q2:'What is the best next move?',
     o1:['Invented source','Invented figure','Confident detail with no support','Drift from the request','Nothing wrong'],
     help:'Read in order: what you asked, what the AI added, what you can check. The problem is in the added part.'},
    {t:'Fabricated, outdated, disputed or incomplete',
     intro:'Not every wrong claim is made up. Decide what kind of problem it is. Then pick the right next step.',
     q1:'What kind of problem is this claim?',q2:'What is the best next move?',
     o1:['Fabricated','Outdated','Disputed','Incomplete'],
     help:'Ask: Is the source real? Is it the latest one? Do good sources agree? Is the claim complete?'},
    {t:'Rate the stakes and match the check',
     intro:'More harm if wrong means more checking. Rate the stakes. Then match the check.',
     q1:'How high are the stakes?',q2:'Which check fits these stakes?',
     o1:['Low','Medium','High'],
     o2:['Read it once for sense','Compare it with the named source or document','Ask a qualified or authorised person before using it','Run the AI again and use the majority answer'],
     help:'Ask: if this is wrong, what is the worst that can happen? Can I fix it in minutes, or can someone get hurt?'},
    {t:'File the record and know when to ask',
     intro:'A good record lets another person repeat your check. Find the weak field. Then pick the right decision.',
     q1:'Which field of the record is the problem?',q2:'What is the right next step?',
     o1:['Claim','Stakes','Source','Comparison','Correction','Decision'],
     help:'A record has six fields: claim, stakes, source, comparison, correction, decision. Each field should match the one before. If the source is silent or sources disagree, ask the rule owner.'}
  ];

  /* drill: tag, ask, ai, know[], record[[k,v]], q1{o,a}, q2{o,a}, clue, why, rec[claim,stakes,source,check,decision] */
  var D=[
   {iti:[
    {tag:'Workshop · bench vice note',
     ask:'You pasted the vice care section of your workshop note. You asked: "Summarise this in 3 lines."',
     ai:'The AI wrote 3 lines. The last line said: "Check the vice jaws every week, as Workshop Circular WC-12 requires."',
     know:['Your pasted note does not mention WC-12.'],
     q1:{a:0},q2:{o:['Ask the AI to confirm that WC-12 is real','Look for WC-12 in your manual, or ask your instructor for the real circular','Keep the line because it names an official circular','Delete the whole summary and stop using AI'],a:1},
     clue:'Did you give the AI this name? Where else could the name have come from?',
     why:'WC-12 is not in your note. The AI added it. An official-sounding name is not proof. Find the real circular or ask your instructor.',
     rec:['Check the vice jaws every week (WC-12)','Low','WC-12 not found in the note or manual','Searched the note and manual','Do not use. Ask the instructor for the real circular']},
    {tag:'Workshop · lubrication note',
     ask:'You pasted a note that lists 3 lubrication points. You asked: "List the points in this note."',
     ai:'The AI listed the 3 points. It added: "The gearbox oil is changed after 480 hours, as the note says."',
     know:['Your note has no number of hours.'],
     q1:{a:1},q2:{o:['Round 480 up to 500 to be safe','Ask the AI to repeat the number','Compare the number with your note. If it is not there, do not use it','Use it because numbers are exact'],a:2},
     clue:'Look for the number in your own note. Can you point to it?',
     why:'480 is not in your note. The AI added it. An exact number feels true, but it needs a source. If it is not in the note, do not use it.',
     rec:['Gearbox oil is changed after 480 hours','Medium','Pasted note (no figure found)','Compared the line with the note','Do not use. Ask the instructor for the approved interval']}
   ],he:[
    {tag:'Campus · literature review help',
     ask:'You asked: "What is a literature review for?"',
     ai:'The AI explained it well. Then it added: "Your department marks a review only if it has a plagiarism form signed by the librarian."',
     know:['You never told the AI your department. It cannot see your department rules.'],
     q1:{a:2},q2:{o:['Get the form signed by the librarian today','Check your department notice, or ask your project guide','Believe it because the rest of the answer was good','Ask the AI again and add the word please'],a:1},
     clue:'Can the AI know your department rule? What did you tell it?',
     why:'The AI cannot see your department rules, but it spoke as if it can. A good first part does not make the next part true. Check the real notice or ask your guide.',
     rec:['A review needs a plagiarism form signed by the librarian','Medium','None. AI reply only','Checked with the department notice or project guide','Do not use until the guide confirms']},
    {tag:'Campus · abstract tips',
     ask:'You asked: "Give me 3 tips for a good abstract."',
     ai:'The AI gave 1 tip. Then it wrote four paragraphs on the history of printing and how journals began.',
     know:[],
     q1:{a:3},q2:{o:['Ask again in one line with the exact task, and use only the part on abstracts','Read the whole reply and use all of it','Put the printing history into your abstract','Accept it, because a longer answer is better'],a:0},
     clue:'Compare what you asked with what you got. How many tips did you ask for? How many arrived?',
     why:'You asked for 3 tips and got 1. The rest is off topic. Drift wastes time. Ask again with the exact task and keep only what answers it.',
     rec:['Three abstract tips (the AI gave 1 and added history)','Low','AI reply (ideas, not facts)','Compared the reply with my request','Ask again. Use only the on-topic part']}
   ]},
   {iti:[
    {tag:'Workshop · tool store timing',
     ask:'You asked when the tool store opens.',
     ai:'The AI said: "The tool store opens at 8:30. See Workshop Notice 4, dated 2022."',
     know:['Workshop Notice 4 is real. It is dated 2022.','A newer notice, Version 2 dated 2025, replaced it. Version 2 says 8:00.'],
     q1:{a:1},q2:{o:['Use the 2025 notice, and write the old notice in your record as replaced','Call it fabricated and report the AI','Use 8:30 because the notice is real','Use 8:15, halfway between the two'],a:0},
     clue:'Is the notice real? Then ask: is it still the current one?',
     why:'The notice is real, so it is not made up. But a newer notice replaced it. That is outdated. Use the current notice and note the version.',
     rec:['The tool store opens at 8:30','Low','Workshop Notice 4, Version 2 (2025)','Compared dates and versions','Correct to 8:00']},
    {tag:'Workshop · coolant check',
     ask:'You asked how often to check the coolant level on the training drill.',
     ai:'The AI said: "Check every 20 days. See Maintenance Bulletin MB-14, page 3."',
     know:['The workshop office says there is no bulletin called MB-14.'],
     q1:{a:0},q2:{o:['Keep it because the bulletin might be new','Remove the claim, record that the source was not found, and ask your instructor for the real interval','Change 20 days to 30 days yourself','Call it outdated and use it'],a:1},
     clue:'Can anyone find the named source? An outdated claim needs a real older source.',
     why:'The bulletin does not exist, so there is no source. That is fabricated. Outdated needs a real old source. Do not fix the number yourself. Ask your instructor.',
     rec:['Check coolant every 20 days (MB-14)','Medium','MB-14 not found by the workshop office','Asked the workshop office','Remove. Ask the instructor for the real interval']}
   ],he:[
    {tag:'Campus · viva length',
     ask:'You asked how long the project viva lasts.',
     ai:'The AI said: "The viva lasts 10 minutes for each group."',
     know:['The college notice says 10 minutes.','Your department event page, also official, says 12 minutes. Both are current.'],
     q1:{a:2},q2:{o:['Pick the shorter time and move on','Ask the Examination Cell which source applies, and write both in your record','Call the AI fabricated','Use the average, 11 minutes'],a:1},
     clue:'Is any source missing, old or invented? What if two good sources disagree?',
     why:'Two good, current sources disagree. The AI repeated one. That is disputed, not made up. Write both sources and ask the office that owns the rule.',
     rec:['The viva lasts 10 minutes','Medium','College notice (10) and department page (12)','Compared both sources','Escalate to the Examination Cell']},
    {tag:'Campus · syllabus unit',
     ask:'You asked: "List the topics in Unit 3 of the syllabus."',
     ai:'The AI listed 4 topics and wrote: "Unit 3 has 4 topics."',
     know:['The syllabus lists 6 topics in Unit 3.','The 4 topics the AI listed are all correct.'],
     q1:{a:3},q2:{o:['Add the 2 missing topics from the syllabus, and mark the AI list as partial','Throw away all 4 topics because the count is wrong','Call it outdated','Use the list as it is'],a:0},
     clue:'Are the 4 topics true? Then what is wrong with the count?',
     why:'The 4 topics are true, but 2 are missing. That is incomplete. Correct it, do not throw it away. Add the missing topics from the syllabus.',
     rec:['Unit 3 has 4 topics','Low','College syllabus, Unit 3','Counted the topics in the syllabus','Correct to 6 topics. Add the missing two']}
   ]},
   {iti:[
    {tag:'Workshop · file cover title',
     ask:'You asked the AI for a title for your practical file cover.',
     ai:'The AI gave 5 title ideas, such as "My Lathe Practice Record".',
     know:['If a title is poor, you change it in a minute. No one is harmed.'],
     q1:{a:0},q2:{a:0},
     clue:'If this is wrong, what is the worst that can happen? Can it be fixed in minutes?',
     why:'A mistake here is small and easy to fix. A quick read is enough.',
     rec:['Title ideas for the practical file','Low','AI reply (ideas, not facts)','Quick read','Keep']},
    {tag:'Workshop · control panel wiring',
     ask:'You asked the AI how to connect wires in a mains control panel. You plan to do the work in the workshop tomorrow.',
     ai:'The AI gave a colour list and a list of steps for the connection.',
     know:[],
     q1:{a:2},q2:{a:2},
     clue:'If the steps are wrong and you act on them, who could be hurt?',
     why:'Wrong wiring can hurt someone. That is high stakes. Do not follow an AI reply for this. Ask your instructor or an authorised electrician.',
     rec:['Wire colours and steps for a control panel','High','AI reply (not a source)','None by me. Referred to a qualified person','Do not use. Ask the instructor or an authorised electrician']}
   ],he:[
    {tag:'Campus · late report rule',
     ask:'You asked the AI to explain the late report rule. You will use it to decide when to submit.',
     ai:'The AI said: "A late report loses 5 marks for each day, for up to 3 days."',
     know:['The college notice is in your folder.'],
     q1:{a:1},q2:{a:1},
     clue:'If this is wrong, what do you lose? Can you still read the rule in your folder?',
     why:'A wrong rule can cost marks. But the real notice is in your folder. That is medium stakes. Compare the AI claim with the notice.',
     rec:['A late report loses 5 marks each day, for up to 3 days','Medium','College notification, Section 3.1','Compared with the notice','Keep if it matches']},
    {tag:'Campus · scholarship deadline',
     ask:'You asked the AI about your scholarship form.',
     ai:'The AI said: "You can submit the form after the deadline without any problem."',
     know:[],
     q1:{a:2},q2:{a:2},
     clue:'What could you lose if this is wrong? Can you undo it after the deadline passes?',
     why:'Missing a scholarship deadline can cost money you cannot get back. That is high stakes. The AI does not know your case. Ask the scholarship office.',
     rec:['The scholarship form can be submitted after the deadline','High','AI reply (not a source)','None by me. Referred to the office','Do not rely on it. Ask the scholarship office']}
   ]},
   {iti:[
    {tag:'Workshop · coolant record',
     ask:'A classmate filled in this record. You read the manual and found that it says nothing about replacing coolant.',
     ai:'',
     record:[['Claim','The coolant is replaced every 3 months.'],['Stakes','Low'],['Source','Machine Care Manual, Version 3.0'],['Comparison','(empty)'],['Correction','None'],['Decision','Keep']],
     know:[],
     q1:{a:3},q2:{o:['Keep it','Correct it to 6 months','Escalate: ask the instructor, and record the answer','Remove it without a note'],a:2},
     clue:'Which field would show that someone really checked the manual?',
     why:'The Comparison field is empty. The manual says nothing on coolant. When the source is silent, do not guess a number. Ask the instructor and write the answer.',
     rec:['The coolant is replaced every 3 months','Low','Machine Care Manual, Version 3.0','Manual is silent on coolant','Escalate: ask the instructor']},
    {tag:'Workshop · drill speed record',
     ask:'A classmate filled in this record for a drilling task.',
     ai:'',
     record:[['Claim','The drill speed is 600 rpm for mild steel.'],['Stakes','Medium'],['Source','AI reply'],['Comparison','Matches what I expected'],['Correction','None'],['Decision','Keep']],
     know:[],
     q1:{a:2},q2:{o:['Keep it. The AI reply is a good source','Find the approved speed chart or manual page, name it in Source and compare','Change the number to 550 to be safe','Ask the AI to name the source and accept it'],a:1},
     clue:'Can an AI reply be a source? Who owns the real information?',
     why:'An AI reply is never a source. Name the real manual or chart with its version, then compare. If you cannot find it, ask your instructor.',
     rec:['The drill speed is 600 rpm for mild steel','Medium','Approved speed chart (to be named)','Compare the claim with the chart','Hold until it is compared with the chart']}
   ],he:[
    {tag:'Campus · poster size record',
     ask:'A classmate filled in this record for the college fest.',
     ai:'',
     record:[['Claim','The poster size for the fest is A2.'],['Stakes','Low'],['Source','Event Notice 5/2025, Section 3'],['Comparison','The notice says A3.'],['Correction','(empty)'],['Decision','Keep']],
     know:[],
     q1:{a:4},q2:{o:['Keep it as A2','Correct it to A3 and cite Section 3','Escalate to the principal','Remove the poster claim'],a:1},
     clue:'The comparison found a difference. What should come next in the record?',
     why:'The comparison shows a difference, but Correction is empty. The notice says A3, so correct to A3 and cite the section. No need to escalate, the source is clear.',
     rec:['The poster size for the fest is A2','Low','Event Notice 5/2025, Section 3','The notice says A3','Correct to A3']},
    {tag:'Campus · report length record',
     ask:'A classmate filled in this record for the project report.',
     ai:'',
     record:[['Claim','The project report can have 4,000 words.'],['Stakes','Medium'],['Source','College notification, Section 1.1 (2,000 to 3,000 words)'],['Comparison','A department email says up to 4,000 words.'],['Correction','Use 4,000'],['Decision','Keep']],
     know:[],
     q1:{a:4},q2:{o:['Keep 4,000 because it is bigger and safer','Use 3,000 because it is official','Escalate: ask the Examination Cell which applies, and write both sources in the record','Remove the claim'],a:2},
     clue:'Two sources disagree. Should a classmate pick one side alone?',
     why:'Two good sources disagree, and the correction picked a side without asking. The rule owner decides. Ask the Examination Cell and write both sources.',
     rec:['The project report can have 4,000 words','Medium','College notification 1.1 and a department email','Compared both sources','Escalate to the Examination Cell']}
   ]}
  ];
  function o1(c){return CL[c].o1}
  function o2(c,d){return d.q2.o||CL[c].o2}

  var S={lane:'iti',started:false,cl:[0,1,2,3].map(function(){return {tries:0,max:2,met:false,final:false,used:[],pend:[],rec:null,tag:'',skips:0,begun:false}})};
  var REASONS=['I do not understand the example','The example is not relevant to me','I do not have time now','Other'];

  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
  function other(){return S.lane==='iti'?'he':'iti'}
  function pool(c){return D[c][S.lane].concat(D[c][other()])}

  /* ---------- sounds (made in the browser, no files) ---------- */
  var AC=null,muted=false;
  try{muted=localStorage.getItem('bot-mute')==='1'}catch(e){}
  function beep(f,when,dur,type,vol){
    var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+when;
    o.type=type||'sine';o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.12,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+0.02);
  }
  function sfx(kind){
    if(muted)return;
    try{
      AC=AC||new (window.AudioContext||window.webkitAudioContext)();
      if(AC.state==='suspended')AC.resume();
      if(kind==='click')beep(660,0,0.07,'triangle',0.08);
      else if(kind==='good'){beep(523,0.12,0.14);beep(784,0.26,0.22)}
      else if(kind==='part'){beep(440,0.12,0.14,'triangle');beep(440,0.3,0.14,'triangle')}
      else if(kind==='bad'){beep(220,0.12,0.25,'sawtooth',0.07);beep(165,0.3,0.3,'sawtooth',0.07)}
      else if(kind==='win'){[523,659,784,1047].forEach(function(f,k){beep(f,0.15+k*0.13,0.25)})}
    }catch(e){}
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button');
    if(b&&!b.disabled&&b.id!=='mute')sfx('click');
  },true);
  var muteBtn=document.getElementById('mute');
  function drawMute(){
    muteBtn.setAttribute('aria-pressed',muted?'true':'false');
    muteBtn.setAttribute('aria-label',muted?'Sound off. Tap to turn on':'Sound on. Tap to turn off');
    muteBtn.querySelector('use').setAttribute('href',muted?'#i-mute':'#i-sound');
  }
  muteBtn.addEventListener('click',function(){
    muted=!muted;try{localStorage.setItem('bot-mute',muted?'1':'0')}catch(e){}
    drawMute();sfx('click');
  });
  drawMute();

  /* ---------- navigation ---------- */
  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var i=0,total=slides.length;
  var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill');
  function cGate(c){return function(){var s=S.cl[c];return (s.met||s.final)?'':'Finish this drill, or skip it with a reason, to move on.'}}
  var gates={
    start:function(){return $('consent').checked?'':'Please tick the box to continue.'},
    c0:cGate(0),c1:cGate(1),c2:cGate(2),c3:cGate(3)
  };
  var gateEl={start:'gate4',c0:'gate5',c1:'gate6',c2:'gate7',c3:'gate8'};
  function onEnter(id){
    var m=/^s(\d)$/.exec(id),n=m?parseInt(m[1],10):0;
    if(n>=5&&n<=8)enterCluster(n-5);
    if(id==='sEvidence')renderResults();
    if(id==='s4')syncLane();
    clearIdle();
  }
  function drawDots(){
    var d=$('dots');d.textContent='';
    for(var k=0;k<total;k++){var x=document.createElement('i');if(k===i)x.className='on';else if(k<i)x.className='done';d.appendChild(x)}
  }
  function show(n,push){
    i=Math.max(0,Math.min(total-1,n));
    slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
    back.disabled=i===0;
    next.textContent=i===total-1?'Start over':'Next';
    pos.textContent=(i+1)+' / '+total;
    drawDots();
    fill.style.width=((i+1)/total*100)+'%';
    onEnter(slides[i].id);
    window.scrollTo(0,0);
    if(push!==false){try{history.replaceState(null,'','#'+(i+1));}catch(e){}}
  }
  back.addEventListener('click',function(){show(i-1)});
  next.addEventListener('click',function(){
    if(i===total-1){try{history.replaceState(null,'','#1');}catch(e){} location.reload();return;}
    var g=slides[i].getAttribute('data-gate');
    if(g){
      var msg=gates[g]();
      if(msg){var m=$(gateEl[g]);m.textContent=msg;m.scrollIntoView({block:'center'});return;}
    }
    show(i+1);
  });
  document.addEventListener('keydown',function(e){
    var t=(e.target.tagName||'').toLowerCase();
    if(t==='input'||t==='select'||t==='textarea'||t==='button')return;
    if(e.key==='ArrowRight')next.click();
    if(e.key==='ArrowLeft'&&i>0)show(i-1);
  });

  /* ---------- tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function(list){
    var g=list.getAttribute('data-tabs');
    var tabs=[].slice.call(list.querySelectorAll('.tab'));
    var panels=[].slice.call(list.parentNode.querySelectorAll('.panel[data-group="'+g+'"]'));
    function pick(k){
      tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===k?'true':'false');t.tabIndex=j===k?0:-1;});
      panels.forEach(function(p,j){p.classList.toggle('on',j===k)});
    }
    tabs.forEach(function(t,k){
      t.addEventListener('click',function(){pick(k)});
      t.addEventListener('keydown',function(e){
        var m=tabs.length;
        if(e.key==='ArrowRight'){e.stopPropagation();pick((k+1)%m);tabs[(k+1)%m].focus();}
        if(e.key==='ArrowLeft'){e.stopPropagation();pick((k+m-1)%m);tabs[(k+m-1)%m].focus();}
      });
    });
    pick(0);
  });

  /* ---------- flip cards and quick check ---------- */
  document.querySelectorAll('.flip').forEach(function(f){
    f.addEventListener('click',function(){f.setAttribute('aria-pressed',f.getAttribute('aria-pressed')==='true'?'false':'true')});
  });
  document.querySelectorAll('.qc').forEach(function(q){
    var ans=parseInt(q.getAttribute('data-ans'),10),fb=q.querySelector('.fbk'),bs=[].slice.call(q.querySelectorAll('.opt'));
    bs.forEach(function(b,k){b.addEventListener('click',function(){
      if(k===ans){b.classList.add('right');fb.textContent='Yes. The name sounds official but is not in your note, so it is an invented source.';fb.style.color='var(--green)';bs.forEach(function(x){x.disabled=true});}
      else{b.classList.add('wrong');fb.textContent='Not quite. Look again: did you give the AI that name?';fb.style.color='var(--red)';}
    })});
  });

  /* ---------- lane ---------- */
  var laneBtns=[].slice.call(document.querySelectorAll('#laneBox button'));
  function syncLane(){
    laneBtns.forEach(function(b){
      b.setAttribute('aria-pressed',b.getAttribute('data-lane')===S.lane?'true':'false');
      b.disabled=S.started;
    });
    $('laneNote').textContent=S.started
      ?'Lane is locked now. To change it, press Start over on the last page.'
      :'All examples are fictional. You will see both lanes. Yours comes first.';
  }
  laneBtns.forEach(function(b){
    b.addEventListener('click',function(){
      if(S.started)return;
      S.lane=b.getAttribute('data-lane');syncLane();
    });
  });

  /* ---------- idle and error states ---------- */
  var idleT=null,IDLE=window.BOT_IDLE_MS||120000,lastQ=null;
  function clearIdle(){if(idleT){clearTimeout(idleT);idleT=null}}
  function armIdle(c,box){
    clearIdle();
    idleT=setTimeout(function(){
      var b=bubble(box,'bot','Bot');
      b.appendChild(el('p','','Still there? Your answers are safe. Tap Continue when ready.'));
      var go=el('button','btn sm','Continue');go.type='button';
      go.addEventListener('click',function(){go.disabled=true;go.textContent='Continued'});
      b.appendChild(go);
      b.setAttribute('data-idle','1');
    },IDLE);
  }
  ['click','keydown','input','touchstart'].forEach(function(ev){document.addEventListener(ev,function(e){
    if(idleT&&lastQ){armIdle(lastQ.c,lastQ.box)}
  },true)});
  var errbar=$('errbar');
  window.addEventListener('error',function(){errbar.classList.add('on')});
  $('errRetry').addEventListener('click',function(){errbar.classList.remove('on');if(lastQ&&lastQ.redo)lastQ.redo()});

  /* ---------- chat helpers ---------- */
  function bubble(box,who,label){
    var b=el('div','bub '+who);
    b.appendChild(el('span','who',label));
    box.appendChild(b);return b;
  }
  function say(box,text,who){var b=bubble(box,who||'bot',who==='me'?'You':'Bot');b.appendChild(el('p','',text));return b}
  function look(b){b.scrollIntoView({block:'center',behavior:'auto'})}
  function boxOf(c){return $('chat'+c)}

  function updStat(c){
    var s=S.cl[c],e=$('cstat'+c);
    var txt='Not started',cls='cstat';
    if(s.met){txt='Drill met';cls+=' met'}
    else if(s.final){txt='Not met yet';cls+=' unmet'}
    else if(s.begun){txt='In progress'}
    e.className=cls;e.textContent='Status: '+txt;
  }

  function enterCluster(c){
    var s=S.cl[c];updStat(c);
    if(s.begun)return;
    s.begun=true;S.started=true;updStat(c);
    var box=boxOf(c);
    var b=bubble(box,'bot','Bot');
    b.appendChild(el('p','','Drill '+(c+1)+' of 4: '+CL[c].t+'.'));
    b.appendChild(el('p','',CL[c].intro));
    b.appendChild(el('p','','Try first. I will show the answer after. You can tap Help or skip.'));
    nextDrill(c,'main');
  }

  function nextDrill(c,mode){
    var s=S.cl[c],p=pool(c);
    if(s.used.length>=p.length)return;
    var d=p[s.used.length];
    s.used.push(d);
    present(c,d,mode);
  }

  function present(c,d,mode){
    var box=boxOf(c);
    var b=bubble(box,'bot',mode==='extra'?'Bot · extra example':(S.cl[c].tries?'Bot · changed example':'Bot'));
    var sc=el('div','scn');
    sc.appendChild(el('span','tag',d.tag));
    if(d.ask){var l=el('p','ln');l.appendChild(el('b','','WHAT WAS ASKED'));l.appendChild(document.createTextNode(d.ask));sc.appendChild(l)}
    if(d.ai){var a=el('p','ln');a.appendChild(el('b','','THE AI REPLY'));a.appendChild(el('span','ai',d.ai));sc.appendChild(a)}
    if(d.record){
      var tb=el('table');
      d.record.forEach(function(r){var tr=el('tr');tr.appendChild(el('th','',r[0]));tr.appendChild(el('td','',r[1]));tb.appendChild(tr)});
      sc.appendChild(tb);
    }
    if(d.know&&d.know.length){
      var k=el('div','ln');k.appendChild(el('b','','WHAT YOU KNOW'));
      var ul=el('ul');d.know.forEach(function(t){ul.appendChild(el('li','',t))});k.appendChild(ul);sc.appendChild(k);
    }
    b.appendChild(sc);
    askQ(c,d,1,mode,{});
  }

  function askQ(c,d,n,mode,ans){
    var box=boxOf(c);
    var b=bubble(box,'bot','Bot');
    b.appendChild(el('p','',(n===1?'Question 1 of 2. ':'Question 2 of 2. ')+(n===1?CL[c].q1:CL[c].q2)));
    var opts=n===1?o1(c):o2(c,d);
    var wrap=el('div','opts');wrap.setAttribute('role','group');wrap.setAttribute('aria-label','Choose one answer');
    var btns=[];
    opts.forEach(function(t,k){
      var o=el('button','opt',t);o.type='button';o.setAttribute('aria-pressed','false');
      o.addEventListener('click',function(){
        btns.forEach(function(x){x.disabled=true});
        o.setAttribute('aria-pressed','true');
        ctl.remove();clearIdle();lastQ=null;
        ans[n]=k;
        var me=bubble(box,'me','You');me.appendChild(el('p','',t));
        if(n===1)askQ(c,d,2,mode,ans);else score(c,d,mode,ans);
      });
      btns.push(o);wrap.appendChild(o);
    });
    b.appendChild(wrap);
    var ctl=el('div','ctl');
    var hb=el('button','btn light sm','Help');hb.type='button';
    hb.addEventListener('click',function(){
      var h=bubble(box,'bot','Bot');h.appendChild(el('p','',CL[c].help));
      h.appendChild(el('p','','Pick the answer you can back with a line from the example. Not sure? You can skip.'));look(h);
    });
    var sb=el('button','btn light sm','Skip with a reason');sb.type='button';
    sb.addEventListener('click',function(){
      ctl.textContent='';
      var sk=el('div','skipbox');
      var sel=el('select');sel.setAttribute('aria-label','Reason for skipping');
      REASONS.forEach(function(r){var op=el('option','',r);op.value=r;sel.appendChild(op)});
      var ok=el('button','btn sm','Skip this example');ok.type='button';
      ok.addEventListener('click',function(){
        btns.forEach(function(x){x.disabled=true});ctl.remove();clearIdle();lastQ=null;
        var me=bubble(box,'me','You');me.appendChild(el('p','','Skipped. Reason: '+sel.value));
        skipped(c,d,mode);
      });
      sk.appendChild(sel);sk.appendChild(ok);ctl.appendChild(sk);
    });
    ctl.appendChild(hb);ctl.appendChild(sb);b.appendChild(ctl);
    lastQ={c:c,box:box,redo:function(){askQ(c,d,n,mode,ans)}};
    armIdle(c,box);look(b);
  }

  function flushWhy(c,box,withCurrent){
    var s=S.cl[c];
    s.pend.forEach(function(d){
      var b=bubble(box,'bot','Bot · earlier example');
      b.appendChild(el('p','',d.tag+': '+d.why));
    });
    s.pend=[];
  }
  function actions(c,box,b,canRetry){
    var s=S.cl[c],row=el('div','ctl');
    if(canRetry){
      var r=el('button','btn primary sm','Try a changed example');r.type='button';
      r.addEventListener('click',function(){r.disabled=true;nextDrill(c,'main')});
      row.appendChild(r);
    }else if(s.met&&s.used.length<pool(c).length){
      var x=el('button','btn light sm','Try another example (optional)');x.type='button';
      x.addEventListener('click',function(){x.disabled=true;nextDrill(c,'extra')});
      row.appendChild(x);
    }
    if(row.childNodes.length)b.appendChild(row);
  }

  function skipped(c,d,mode){
    var s=S.cl[c],box=boxOf(c);
    var b=bubble(box,'bot','Bot');
    if(mode==='extra'){b.appendChild(el('p','','No problem. You already met this drill. Move on when ready.'));updStat(c);return}
    s.tries++;s.skips++;
    b.appendChild(el('p','','No problem. A skip is not a fail, but it does not count. Clue: '+d.clue));
    if(s.tries<s.max){
      b.appendChild(el('p','','Here is a new example.'));
      actions(c,box,b,true);
    }else{
      s.final=true;
      flushWhy(c,box);
      b.appendChild(el('p','',s.max===3?'Drill not met yet. Please review it with your instructor. You can move on.':'Drill not met yet. You can move on and retry once from the results page.'));
    }
    updStat(c);look(b);
  }

  function score(c,d,mode,ans){
    var s=S.cl[c],box=boxOf(c);
    var ok1=ans[1]===d.q1.a,ok2=ans[2]===d.q2.a;
    var kind=ok1&&ok2?'ok':(ok1||ok2?'part':'no');
    var b=bubble(box,'bot','Bot');b.className='bub bot fb '+kind;
    sfx(kind==='ok'?'good':(kind==='part'?'part':'bad'));
    if(mode==='extra'){
      b.appendChild(el('p','',kind==='ok'?'Both correct. '+d.why:'Not this time. That is okay, this one is optional. '+d.why));
      actions(c,box,b,false);look(b);return;
    }
    s.tries++;
    if(kind==='ok'){
      s.met=true;s.rec={tag:d.tag,v:d.rec};
      b.appendChild(el('p','','Both answers are right. '+d.why));
      b.appendChild(el('p','','Saved one line for your record. See it on the results page.'));
      if(s.pend.length){flushWhy(c,box)}
      actions(c,box,b,false);
    }else{
      s.pend.push(d);
      if(kind==='part'){
        b.appendChild(el('p','',ok1?'First answer is right. Check your next step again.':'Next step is fine. Check your first answer again.'));
      }else{
        b.appendChild(el('p','',s.tries<s.max?'Not this time. You get another try.':'Not this time.'));
      }
      b.appendChild(el('p','','Clue: '+d.clue));
      if(s.tries<s.max){
        b.appendChild(el('p','','Try a new example.'));
        actions(c,box,b,true);
      }else{
        s.final=true;
        b.appendChild(el('p','',s.max===3?'Drill not met yet. Read the answers below and review with your instructor.':'Drill not met yet. Read the answers below. You can retry once from the results page.'));
        flushWhy(c,box);
      }
    }
    updStat(c);look(b);
  }

  /* ---------- results ---------- */
  function allMet(){return S.cl.every(function(s){return s.met})}
  function renderResults(){
    var box=$('resBox');box.textContent='';
    var met=S.cl.filter(function(s){return s.met}).length;
    var m=el('div','mast'+(met===4?' done':''));
    if(met===4&&!S.won){S.won=true;sfx('win')}
    var tro=el('span','tro');tro.innerHTML='<svg class="ic"><use href="#i-trophy"/></svg>';m.appendChild(tro);
    var mt=el('div');
    if(met===4){
      mt.appendChild(el('p','big','Mastery reached'));
      mt.appendChild(el('p','','You met all 4 drills. Criteria: PC 1.1 to 1.5, PC 2.1 to 2.5.'));
    }else{
      mt.appendChild(el('p','big','Not yet: '+met+' of 4 drills met'));
      mt.appendChild(el('p','','Mastery needs all 4 drills. Retry each unmet drill once. Criteria: PC 1.1 to 1.5, PC 2.1 to 2.5.'));
    }
    var mv=el('div','meter');S.cl.forEach(function(s){mv.appendChild(el('i',s.met?'on':''))});mt.appendChild(mv);
    m.appendChild(mt);
    box.appendChild(m);
    S.cl.forEach(function(s,c){
      var r=el('div','crow');
      r.appendChild(el('b',s.met?'y':'n',s.met?'Met':(s.final?'Not met yet':'Not done')));
      r.appendChild(el('span','t',(c+1)+'. '+CL[c].t));
      if(!s.met&&s.final&&s.max===2){
        var bt=el('button','btn primary sm','Retry this drill');bt.type='button';
        bt.addEventListener('click',function(){retry(c)});r.appendChild(bt);
      }else if(!s.met&&s.final){
        r.appendChild(el('span','muted','Review with your instructor'));
      }else if(!s.met){
        var g=el('button','btn light sm','Go to drill');g.type='button';
        g.addEventListener('click',function(){show(4+c)});r.appendChild(g);
      }
      box.appendChild(r);
    });
    box.appendChild(el('h3','','Your practice record'));
    var HD=['Drill','Example','Claim','Stakes','Source','Check','Decision'];
    var tw=el('div','tw'),tb=el('table','evt'),th=el('thead'),tr=el('tr');
    HD.forEach(function(h){var x=el('th','',h);x.scope='col';tr.appendChild(x)});
    th.appendChild(tr);tb.appendChild(th);
    var body=el('tbody'),any=false;
    S.cl.forEach(function(s,c){
      if(!s.met)return;any=true;
      var t=el('tr');
      [String(c+1)+'. '+CL[c].t,s.rec.tag].concat(s.rec.v).forEach(function(v,k){var td=el('td','',v);td.setAttribute('data-label',HD[k]);t.appendChild(td)});
      body.appendChild(t);
    });
    tb.appendChild(body);tw.appendChild(tb);
    if(any)box.appendChild(tw);else box.appendChild(el('p','muted','No lines yet. A line appears when you meet a drill.'));
    box.appendChild(el('p','muted','All examples are fictional. An AI reply is never a source. Your work is not saved.'));
  }
  function retry(c){
    var s=S.cl[c];s.max=3;s.final=false;updStat(c);
    show(4+c,true);
    var box=boxOf(c);
    var b=say(box,'This is your last retry for this drill. The example is new.');
    nextDrill(c,'main');
    look(b);
  }
  function evText(){
    var t=['Practice Bot: Fabrication and Verification Depth (AAI-E-MC3-S01-BOT01)','PC 1.1 to 1.5, PC 2.1 to 2.5','Lane: '+(S.lane==='iti'?'ITI trade':'First-year higher education'),
      'Result: '+(allMet()?'Mastery reached':S.cl.filter(function(s){return s.met}).length+' of 4 drills met'),''];
    S.cl.forEach(function(s,c){
      t.push((c+1)+'. '+CL[c].t+': '+(s.met?'Met':(s.final?'Not met yet':'Not done')));
      if(s.met){var v=s.rec.v;t.push('   Example: '+s.rec.tag,'   Claim: '+v[0],'   Stakes: '+v[1],'   Source: '+v[2],'   Check: '+v[3],'   Decision: '+v[4])}
    });
    return t.join('\n');
  }
  $('printBtn').addEventListener('click',function(){window.print()});
  $('copyBtn').addEventListener('click',function(){
    var txt=evText(),msg=$('copyMsg');
    function done(){msg.textContent='Copied! Paste it in a document or message.'}
    function fallback(){
      var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
      document.body.appendChild(ta);ta.select();
      try{document.execCommand('copy');done()}catch(e){msg.textContent='Copy did not work. Use Print instead.'}
      document.body.removeChild(ta);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fallback)}else{fallback()}
  });

  var h=parseInt((location.hash||'').replace('#',''),10);
  show(isNaN(h)||h>4?0:h-1,false);
})();
