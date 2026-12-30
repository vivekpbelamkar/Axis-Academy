
const names=['Mathematics','Chemistry','Physics'],days=['Mon & Thu','Tue & Fri','Wed & Sat'],topics=[['Sets, functions, trigonometry, permutations and combinations','Atomic structure, chemical bonding, thermodynamics and equilibrium','Kinematics, laws of motion, work and energy, gravitation'],['Matrices, determinants, calculus, vectors and probability','Solutions, electrochemistry, chemical kinetics and organic reactions','Electrostatics, current electricity, magnetism and optics']]
const atom=[0,60,120].map(a=>'<ellipse transform="rotate('+a+' 30 30)" cx="30" cy="30" rx="27" ry="11"/>').join('')+'<circle cx="30" cy="30" r="3" fill="currentColor"/>'
const icons=['<path d="M5 34h8l8 17L34 9h22M33 29l17 17m0-17L33 46"/>','<path d="M20 6h20M24 6v19L8 49q-2 6 5 6h34q7 0 5-6L36 25V6M17 37q7-4 13 0t13 0"/><circle cx="27" cy="45" r="2"/>',atom]
function icon(i){return '<svg width="55" height="55" viewBox="0 0 60 60" fill="none" stroke="'+['#6642d9','#147964','#ad6107','#211c42'][i]+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+(icons[i]||atom)+'</svg>'}
badge.innerHTML=icon(3)
let g=0
function time(){return g?'6:30 – 7:45 pm':'5:00 – 6:15 pm'}
function render(k){g=k
document.querySelectorAll('.tabs').forEach(t=>t.innerHTML=[0,1].map(i=>'<button class="'+(i===g?'active':'')+'" onclick="render('+i+')">Class '+(11+i)+'</button>').join(''))
cards.innerHTML=names.map((n,i)=>'<article>'+icon(i)+'<button aria-label="Explore '+n+'" onclick="course('+i+')">↗</button><h3>'+n+'</h3><p>'+topics[g][i]+'.</p></article>').join('')
times.innerHTML=names.map((n,i)=>'<div class=row><strong style="width:135px">'+n+'</strong><span>'+days[i]+'</span><span>'+time()+'</span><button onclick="book('+i+')">Free trial ↗</button></div>').join('')
refreshHub();testTitle.textContent='Class '+(11+g)+' PCM test'}

function show(html){inside.innerHTML=html;if(!modal.open)modal.showModal()}
function course(i){show('<small>CLASS '+(11+g)+'</small><h3>'+names[i]+'</h3><p>'+topics[g][i]+'.</p><p>'+days[i]+' · '+time()+'</p><p>Each week includes a concept lesson and a problem-solving session. '+['Learn to sketch graphs and check your answers algebraically.','Work through numerical problems and explain reactions step by step.','Draw diagrams and use them to choose the right equations.'][i]+'</p><button class=primary onclick="book('+i+')">Book a free class →</button>')}
function book(i=0){show('<h3>Book a free class</h3><p>Demo only. Review your request before opening WhatsApp. Use a sample name.</p><form onsubmit="confirmTrial(event)"><label>Class<select onchange="render(+this.value);slot()">'+[0,1].map(k=>'<option value="'+k+'" '+(k===g?'selected':'')+'>Class '+(11+k)+'</option>').join('')+'</select></label><label>Subject<select id=sub onchange="slot()">'+names.map((n,k)=>'<option '+(k===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>Preferred session<select id=session></select></label><label>Student’s first name<input required maxlength=40 pattern=".*\\S.*" placeholder="Use a sample name" autocomplete=off></label><button class=primary>Review request →</button></form>');slot()}
function slot(){session.innerHTML=days[sub.selectedIndex].split(' & ').map(d=>'<option>'+d+' · '+time()+'</option>').join('')}
const qs=[[['If f(x) = 2x² + 1, what is f(3)?',7,13,19,2,'2 × 9 + 1 = 19.'],['How many electrons are in a neutral oxygen atom?',8,16,6,0,'Oxygen has 8 protons. A neutral atom has an equal number of electrons.'],['A body starts from rest and accelerates at 3 m/s² for 4 s. Find its final speed.','7 m/s','12 m/s','24 m/s',1,'v = u + at = 0 + 3 × 4 = 12 m/s.']],[['What is the derivative of sin(2x)?','cos(2x)','2cos(2x)','−2cos(2x)',1,'The chain rule gives cos(2x) × 2.'],['What is the unit of the rate constant for a first-order reaction?','s⁻¹','mol/L','L/(mol·s)',0,'Rate = k × concentration, so k has units of inverse time.'],['Two 6 Ω resistors are connected in parallel. Find the equivalent resistance.','12 Ω','6 Ω','3 Ω',2,'1/R = 1/6 + 1/6 = 1/3, so R = 3 Ω.']]]
function quiz(i=0,s=0){if(i===3)return show('<h3>You scored '+s+' / 3</h3><p>Class '+(11+g)+' · PCM practice</p><button onclick="quiz()">Try again</button>')
let q=qs[g][i];show('<small>'+names[i]+' · '+(i+1)+'/3</small><h3>'+q[0]+'</h3>'+q.slice(1,4).map(a=>'<button class=choice>'+a+'</button>').join('')+'<div id=feedback></div>')
let opts=inside.querySelectorAll('.choice');opts.forEach((o,j)=>o.onclick=()=>{opts.forEach(x=>x.disabled=true);opts[q[4]].style.background='#d5f6dc';let ok=j===q[4];if(!ok)o.style.background='#ffe1dd';feedback.innerHTML='<b>'+(ok?'Correct!':'Correct answer: '+q[q[4]+1])+'</b><p>'+q[5]+'</p><button class=primary onclick="quiz('+(i+1)+','+(s+Number(ok))+')">'+(i===2?'See score':'Next question')+' →</button>'})}

const phone='911234567891'
function chat(msg='Hello Axis Academy, I would like to know about Class '+(11+g)+' admissions and batch availability.'){
show('<h3>WhatsApp enquiry</h3><p>Demo number +91 1234567891. Verify the recipient before sending. Avoid sharing personal details.</p><label>Your message<textarea rows=5 id=draft></textarea></label><div class=actions><a target=_blank rel=noopener class="btn green" id=sendLink>Open WhatsApp ↗</a><button id=copyBtn>Copy message</button></div><p id=copyInfo></p>')
draft.value=msg
draft.oninput=()=>sendLink.href='https://wa.me/'+phone+'?text='+encodeURIComponent(draft.value)
draft.oninput()
copyBtn.onclick=async()=>{draft.select();try{await navigator.clipboard.writeText(draft.value);copyInfo.textContent='Copied'}catch{copyInfo.textContent=document.execCommand('copy')?'Copied':'Select the text and copy it manually.'}}
}
function confirmTrial(e){e.preventDefault();chat('Hello Axis Academy, I’m '+e.target.querySelector('input').value.trim()+'. May I attend a free Class '+(11+g)+' '+sub.value+' demo on '+session.value+' IST? Please confirm the next available date.')}
function doubt(){show('<h3>Ask your teacher</h3><form id=askForm><label>Class '+(11+g)+' subject<select id=subjectChoice>'+names.map(n=>'<option>'+n+'</option>').join('')+'</select></label><label>Where did you get stuck?<textarea id=question required rows=4 maxlength=600></textarea></label><button class=primary>Review message →</button></form>');askForm.onsubmit=e=>{e.preventDefault();chat('Class '+(11+g)+' · '+subjectChoice.value+' question: '+question.value)}}
choices.innerHTML=names.map(n=>'<label><input type=checkbox checked>'+n+'</label>').join('')
let selected
function price(){selected=names.filter((n,i)=>choices.children[i].firstChild.checked);total.textContent=selected.length?'₹'+[0,1500,2800,3900][selected.length].toLocaleString('en-IN')+' / month':'Select at least one subject';enquire.disabled=!selected.length}
choices.onchange=price;price()
function feeChat(){chat('Hello, please confirm the Class '+(11+g)+' fees and admission process for '+selected.join(', ')+'. The sample quote is '+total.textContent+'.')}
const lessons=[
[['Functions','For f(x) = ax + b, multiply the input by a and add b.','If f(x) = 3x − 2, find f(5) and solve f(x) = 19.','13 and x = 7'],['Atomic structure','Mass number = protons + neutrons. A neutral atom has equal numbers of electrons and protons.','Find the protons, neutrons and electrons in neutral sodium-23 (atomic number 11).','11 protons, 12 neutrons and 11 electrons'],['Motion','For constant acceleration, v = u + at and s = ut + at²/2.','A car starts at 4 m/s and accelerates at 2 m/s² for 5 s. Find velocity and displacement.','14 m/s and 45 m']],
[['Differentiation','For a positive integer n, the derivative of xⁿ is nxⁿ⁻¹. Differentiate each term separately.','Find the slope of y = x³ + 2x at x = 2.','3x² + 2 = 14 at x = 2'],['Chemical kinetics','A first-order reaction halves the remaining concentration every half-life.','What percentage of reactant remains after three half-lives?','100 × (1/2)³ = 12.5%'],['Electric circuits','In series, resistances add. For two resistors in parallel, R = R₁R₂/(R₁ + R₂).','Connect 4 Ω and 12 Ω in parallel across 6 V. Find the total current.','Equivalent resistance = 3 Ω. Current = 6/3 = 2 A']]]
const memory={}
function read(k){try{return JSON.parse(localStorage.getItem('axis-'+k))??memory[k]??[]}catch{return memory[k]||[]}}
function save(k,v){memory[k]=v;try{localStorage.setItem('axis-'+k,JSON.stringify(v))}catch{}}
function refreshHub(){
notice.textContent='Class '+(11+g)+' · Bring your completed work to the next subject class. Doubt clinic every Saturday at '+(g?'4 pm':'3 pm')+'.'
papers.innerHTML=names.map((n,i)=>'<div class=row><strong>'+n+'</strong><span>'+lessons[g][i][0]+'</span><span>'+[6,13,20][i]+' June 2027 · '+(g?'11 am':'9 am')+' · 60 min</span><button onclick="sheet('+i+')">Revise topic ↗</button></div>').join('')
tasks.innerHTML=lessons[g].map((l,i)=>'<article><small>'+names[i]+'</small><h3>'+l[0]+'</h3><p>'+l[2]+'</p><button onclick="sheet('+i+')">Revision sheet ↓</button><label><input type=checkbox onchange="progressUpdate()" '+(read('hw'+g)[i]?'checked':'')+'>Homework done</label></article>').join('')
progressUpdate()}
function progressUpdate(){let checks=Array.from(tasks.querySelectorAll('input'),x=>x.checked);save('hw'+g,checks);bar.value=checks.filter(Boolean).length;document.getElementById('count').textContent=bar.value+' of 3 assignments complete'}
function sheet(i){let l=lessons[g][i],title='Class '+(11+g)+' '+names[i];show('<small>'+title+'</small><h3>'+l[0]+'</h3><p>'+l[1]+'</p><b>Try this</b><p>'+l[2]+'</p><details><summary>Check your answer</summary><p>'+l[3]+'</p></details><br><a class="btn primary" style="display:inline-block" id=saveSheet>Download notes (.txt) ↓</a>');saveSheet.download=title+'.txt';saveSheet.href='data:text/plain;charset=utf-8,'+encodeURIComponent(['Axis Academy',title,...l].join('\n\n'))}
const extra=[
[['Solve 2x + 3 = 11.',3,4,5,1,'2x = 8, so x = 4.'],['How many neutrons does carbon-14 have? Its atomic number is 6.',6,7,8,2,'14 − 6 = 8.'],['Find the net force on 3 kg accelerating at 4 m/s².','12 N','7 N','1 N',0,'F = ma = 3 × 4 N.']],
[['Evaluate the integral of 2x from 0 to 3.',6,9,18,1,'The antiderivative is x². Subtract 0² from 3².'],['After two half-lives of a first-order reaction, what fraction remains?','1/4','1/2','1/8',0,'Half of a half is one quarter.'],['A 12 V battery supplies 2 A. Find the power.','6 W','14 W','24 W',2,'P = VI = 12 × 2 W.']]]
let timer,answers,index,bank,deadline
modal.addEventListener('close',()=>clearInterval(timer))
function startExam(){bank=qs[g].concat(extra[g]);answers=Array(6).fill(-1);index=0;deadline=Date.now()+360000;examPage();timer=setInterval(tick,500)}
function tick(){let t=Math.ceil((deadline-Date.now())/1000);if(t<=0)return finishExam();document.getElementById('clock').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' left'}
function examPage(){let q=bank[index];show('<div id=clock></div><p>'+names[index%3]+' · Question '+(index+1)+' of 6</p><h3>'+q[0]+'</h3>'+q.slice(1,4).map((a,j)=>'<button class="choice '+(answers[index]===j?'active':'')+'" onclick="answers[index]='+j+';examPage()">'+a+'</button>').join('')+'<div class=actions>'+(index?'<button onclick="index--;examPage()">Back</button>':'')+(index<5?'<button class=primary onclick="index++;examPage()">Next →</button>':'<button class=primary onclick="finishExam()">Submit exam</button>')+'</div><p>'+answers.filter(x=>x>=0).length+' answered · Closing discards this attempt.</p>');tick()}
function finishExam(){clearInterval(timer);let score=bank.filter((q,i)=>answers[i]===q[4]).length;save('scores'+g,[[new Date().toLocaleString('en-IN'),score],...read('scores'+g)].slice(0,10));show('<small>CLASS '+(11+g)+' MOCK RESULT</small><h3>'+score+' / 6 marks</h3>'+bank.map((q,i)=>'<details><summary>'+(answers[i]===q[4]?'✓ ':answers[i]<0?'Skipped · ':'Incorrect · ')+q[0]+'</summary><p>Answer: '+q[q[4]+1]+'<br>'+q[5]+'</p></details>').join('')+'<br><button onclick="results()">My results</button>');modal.scrollTop=0}
function results(){show('<h3>Class '+(11+g)+' results</h3>'+(read('scores'+g).map(r=>'<p>'+r[0]+' · <b>'+r[1]+' / 6</b></p>').join('')||'<p>No completed mocks on this device yet.</p>')+'<button class=primary onclick="startExam()">Start mock exam</button>')}
render(0)
