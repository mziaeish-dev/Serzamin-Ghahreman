const $=id=>document.getElementById(id), KEY='darsyar_full_starter_v1';
const today=()=>new Date().toISOString().slice(0,10), fa=n=>Number(n||0).toLocaleString('fa-IR');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const starter={
 points:0,theme:'light',tasks:[],exams:[],wrong:[],requests:[],
 rewards:[
  {id:uid(),name:'آواتار ستاره‌ای',cost:100,stock:99,type:'virtual',desc:'یک ظاهر تازه برای قهرمان سرزمین قهرمان‌ها',image:''},
  {id:uid(),name:'دفتر نقاشی',cost:250,stock:4,type:'physical',desc:'جایزه واقعی؛ نیازمند تأیید مدیر',image:''}
 ],
 questions:[
  {id:uid(),lesson:'ریاضی',q:'حاصل ۷ × ۸ کدام است؟',opts:['۵۴','۵۶','۶۴','۴۸'],a:1,explain:'۷ ضربدر ۸ برابر ۵۶ است.'},
  {id:uid(),lesson:'علوم',q:'کدام مورد برای تنفس انسان ضروری است؟',opts:['اکسیژن','شن','نمک','روغن'],a:0,explain:'بدن برای تنفس به اکسیژن نیاز دارد.'},
  {id:uid(),lesson:'فارسی',q:'کدام واژه هم‌معنی «شاد» است؟',opts:['غمگین','خسته','خوشحال','آرام'],a:2,explain:'خوشحال با شاد هم‌معنی است.'},
  {id:uid(),lesson:'مطالعات اجتماعی',q:'نقشه برای چه کاری به ما کمک می‌کند؟',opts:['شناخت مکان‌ها','پخت غذا','اندازه‌گیری دما','شنیدن صدا'],a:0,explain:'نقشه نمایش ساده‌شده مکان‌هاست.'}
 ]
};
let state;try{state=JSON.parse(localStorage.getItem(KEY))||starter}catch(e){state=starter}
function save(){localStorage.setItem(KEY,JSON.stringify(state));renderAll()}
function level(){let p=state.points;return p<101?'شروع‌کننده':p<301?'کوشا':p<701?'پرتلاش':p<1501?'قهرمان یادگیری':'استاد یادگیری'}
function go(page){document.querySelectorAll('.page,.nav-btn').forEach(x=>x.classList.remove('active'));$(page).classList.add('active');document.querySelector(`[data-page="${page}"]`).classList.add('active');}
document.querySelectorAll('.nav-btn').forEach(b=>b.onclick=()=>go(b.dataset.page));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('themeBtn').onclick=()=>{state.theme=state.theme==='dark'?'light':'dark';applyTheme();save()};
function applyTheme(){document.documentElement.dataset.theme=state.theme;$('themeBtn').textContent=state.theme==='dark'?'☀️':'🌙'}
function escape(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderHome(){
 $('topPoints').textContent=fa(state.points);$('statPoints').textContent=fa(state.points);$('statLevel').textContent=level();
 $('statExams').textContent=fa(state.exams.length);$('statTasks').textContent=fa(state.tasks.filter(t=>t.done).length);
 let ts=state.tasks.filter(t=>t.date===today());$('todaySummary').textContent=ts.length?`${fa(ts.filter(t=>t.done).length)} از ${fa(ts.length)} فعالیت امروز انجام شده است.`:'هنوز فعالیتی برای امروز ثبت نشده.';
 let badges=['🌟 شروع مسیر'];if(state.exams.length)badges.push('📝 چالش‌گر');if(state.tasks.some(t=>t.done))badges.push('✅ انجام‌دهنده');if(state.points>=500)badges.push('🏆 امتیازآور');
 $('badges').innerHTML=badges.map(x=>`<span class="badge">${x}</span>`).join('');
}
function renderTasks(){
 const list=(arr)=>arr.length?arr.map(t=>`<div class="task ${t.done?'done':''}"><div class="grow"><b class="task-name">${escape(t.title)}</b><small>${escape(t.date)} · ${escape(t.start||'—')} تا ${escape(t.end||'—')} ${t.note?'· '+escape(t.note):''}</small></div><div class="task-actions"><button onclick="toggleTask('${t.id}')">${t.done?'برگرداندن':'انجام شد'}</button><button onclick="editTask('${t.id}')">ویرایش</button><button class="danger" onclick="deleteTask('${t.id}')">حذف</button></div></div>`).join(''):'<div class="empty">فعلاً فعالیتی ثبت نشده است.</div>';
 let d=today(),start=new Date(d+'T00:00:00'),end=new Date(start);end.setDate(end.getDate()+7);let e=end.toISOString().slice(0,10);
 $('todayTasks').innerHTML=list(state.tasks.filter(t=>t.date===d).sort((a,b)=>(a.start||'').localeCompare(b.start||'')));
 $('weekTasks').innerHTML=list(state.tasks.filter(t=>t.date>=d&&t.date<e).sort((a,b)=>a.date.localeCompare(b.date)));
 $('todayDate').textContent=new Date().toLocaleDateString('fa-IR');
}
$('taskDate').value=today();
$('taskForm').onsubmit=e=>{e.preventDefault();let id=$('taskId').value,obj={id:id||uid(),title:$('taskTitle').value.trim(),date:$('taskDate').value,start:$('taskStart').value,end:$('taskEnd').value,note:$('taskNote').value,done:id?(state.tasks.find(t=>t.id===id)?.done||false):false};if(id)state.tasks=state.tasks.map(t=>t.id===id?obj:t);else state.tasks.push(obj);resetTask();save()};
function resetTask(){$('taskForm').reset();$('taskId').value='';$('taskDate').value=today();$('taskSave').textContent='افزودن به برنامه';$('taskCancel').classList.add('hidden')}
$('taskCancel').onclick=resetTask;
window.editTask=id=>{let t=state.tasks.find(x=>x.id===id);if(!t)return;$('taskId').value=id;$('taskTitle').value=t.title;$('taskDate').value=t.date;$('taskStart').value=t.start;$('taskEnd').value=t.end;$('taskNote').value=t.note;$('taskSave').textContent='ذخیره تغییرات';$('taskCancel').classList.remove('hidden');go('planner')};
window.deleteTask=id=>{if(confirm('این فعالیت حذف شود؟')){state.tasks=state.tasks.filter(t=>t.id!==id);save()}};
window.toggleTask=id=>{let t=state.tasks.find(x=>x.id===id);if(!t)return;if(!t.done){t.done=true;state.points+=20}else{t.done=false;state.points=Math.max(0,state.points-20)}save()};
let rewardImage='';
$('rewardImage').onchange=e=>{let f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{let im=new Image();im.onload=()=>{let c=document.createElement('canvas'),s=Math.min(1,850/Math.max(im.width,im.height));c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);rewardImage=c.toDataURL('image/jpeg',.78);$('rewardPreview').innerHTML=`<img src="${rewardImage}" alt="پیش‌نمایش">`};im.src=r.result};r.readAsDataURL(f)};
function resetReward(){$('rewardForm').reset();$('rewardId').value='';rewardImage='';$('rewardPreview').textContent='پیش‌نمایش عکس جایزه';$('rewardSave').textContent='ذخیره جایزه';$('rewardCancel').classList.add('hidden')}
$('rewardCancel').onclick=resetReward;
$('rewardForm').onsubmit=e=>{e.preventDefault();let id=$('rewardId').value,old=state.rewards.find(r=>r.id===id),obj={id:id||uid(),name:$('rewardName').value.trim(),cost:+$('rewardCost').value,stock:+$('rewardStock').value,type:$('rewardType').value,desc:$('rewardDesc').value,image:rewardImage||(old?.image||'')};if(old)state.rewards=state.rewards.map(r=>r.id===id?obj:r);else state.rewards.unshift(obj);resetReward();save()};
window.editReward=id=>{let r=state.rewards.find(x=>x.id===id);if(!r)return;$('rewardId').value=id;$('rewardName').value=r.name;$('rewardCost').value=r.cost;$('rewardStock').value=r.stock;$('rewardType').value=r.type;$('rewardDesc').value=r.desc;rewardImage=r.image||'';$('rewardPreview').innerHTML=rewardImage?`<img src="${rewardImage}" alt="">`:'پیش‌نمایش عکس جایزه';$('rewardSave').textContent='ذخیره تغییرات';$('rewardCancel').classList.remove('hidden')};
window.deleteReward=id=>{if(confirm('این جایزه حذف شود؟')){state.rewards=state.rewards.filter(r=>r.id!==id);save()}};
window.buyReward=id=>{let r=state.rewards.find(x=>x.id===id);if(!r||r.stock<1||state.points<r.cost){alert('امتیاز یا موجودی کافی نیست.');return}if(!confirm(`درخواست «${r.name}» ثبت شود؟`))return;state.requests.unshift({id:uid(),rewardId:id,name:r.name,cost:r.cost,status:'pending',type:r.type});if(r.type==='virtual'){state.points-=r.cost;r.stock--;state.requests[0].status='approved'}save();alert(r.type==='virtual'?'جایزه مجازی باز شد!':'درخواست برای تأیید مدیر ثبت شد.')};
window.decideRequest=(id,yes)=>{let q=state.requests.find(x=>x.id===id);if(!q||q.status!=='pending')return;let r=state.rewards.find(x=>x.id===q.rewardId);if(yes){if(state.points<q.cost||!r||r.stock<1){alert('امتیاز یا موجودی کافی نیست.');return}state.points-=q.cost;r.stock--;q.status='approved'}else q.status='rejected';save()};
function renderRewards(){
 $('shopPoints').textContent=fa(state.points);
 $('rewardGrid').innerHTML=state.rewards.filter(r=>r.stock>0).map(r=>`<article class="reward">${r.image?`<img src="${r.image}" alt="${escape(r.name)}">`:'<div class="no-image">🎁</div>'}<div class="reward-body"><h3>${escape(r.name)}</h3><p>${escape(r.desc||'جایزه ویژه سرزمین قهرمان‌ها')}</p><div class="cost">⭐ ${fa(r.cost)} امتیاز</div><small>${r.type==='physical'?'نیازمند تأیید مدیر':'جایزه مجازی'} · موجودی ${fa(r.stock)}</small><button class="primary" style="width:100%;margin-top:10px" onclick="buyReward('${r.id}')" ${state.points<r.cost?'disabled':''}>دریافت جایزه</button></div></article>`).join('')||'<div class="empty">فعلاً جایزه‌ای موجود نیست.</div>';
 const reqs=state.requests.filter(x=>x.status!=='rejected');$('myRequests').innerHTML=reqs.length?reqs.map(r=>`<div class="task"><div class="grow"><b>${escape(r.name)}</b><small>${fa(r.cost)} امتیاز · ${r.status==='approved'?'تأیید شده':'در انتظار تأیید'}</small></div></div>`).join(''):'<div class="empty">هنوز درخواستی نداری.</div>';
 $('manageRewards').innerHTML=state.rewards.map(r=>`<div class="task"><div class="grow"><b>${escape(r.name)}</b><small>${fa(r.cost)} امتیاز · موجودی ${fa(r.stock)}</small></div><div class="task-actions"><button onclick="editReward('${r.id}')">ویرایش</button><button class="danger" onclick="deleteReward('${r.id}')">حذف</button></div></div>`).join('')||'<div class="empty">جایزه‌ای ثبت نشده است.</div>';
 $('manageRequests').innerHTML=state.requests.map(r=>`<div class="task"><div class="grow"><b>${escape(r.name)}</b><small>${r.status==='approved'?'تأیید شده':r.status==='rejected'?'رد شده':'در انتظار تأیید'} · ${fa(r.cost)} امتیاز</small></div>${r.status==='pending'?`<div class="task-actions"><button onclick="decideRequest('${r.id}',true)">تأیید</button><button class="danger" onclick="decideRequest('${r.id}',false)">رد</button></div>`:''}</div>`).join('')||'<div class="empty">درخواستی وجود ندارد.</div>';
}
let quiz=null,timer=null,selected=null;
function lessons(){let ls=[...new Set(state.questions.map(q=>q.lesson))];$('quizLesson').innerHTML=ls.map(l=>`<option>${escape(l)}</option>`).join('')}
$('quizScope').onchange=()=>{$('quizLesson').disabled=$('quizScope').value!=='lesson'};
function startQuiz(onlyWrong=false){
 let pool=onlyWrong?state.questions.filter(q=>state.wrong.includes(q.id)):state.questions.slice();
 if(!onlyWrong&&$('quizScope').value==='lesson')pool=pool.filter(q=>q.lesson===$('quizLesson').value);
 let count=$('quizCount').value;if(count!=='all')pool=pool.slice(0,+count);
 if(!pool.length){alert('برای این مأموریت هنوز پرسشی ثبت نشده است.');return}
 quiz={items:pool.map(q=>({...q})),i:0,mode:onlyWrong?'learn':$('quizMode').value,started:Date.now(),answers:[],revealed:false,selected:null};
 $('quizSetup').classList.add('hidden');$('quizResult').classList.add('hidden');$('quizRun').classList.remove('hidden');renderQuestion();
 clearInterval(timer);timer=setInterval(()=>$('qTimer').textContent=fmt(Math.floor((Date.now()-quiz.started)/1000)),1000);
}
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
$('startQuiz').onclick=()=>startQuiz();$('retryBtn').onclick=()=>startQuiz(true);
function renderQuestion(){let q=quiz.items[quiz.i];selected=null;quiz.revealed=false;$('qProgress').textContent=`سؤال ${fa(quiz.i+1)} از ${fa(quiz.items.length)} · ${escape(q.lesson)}`;$('progressBar').style.width=((quiz.i+1)/quiz.items.length*100)+'%';$('questionText').textContent=q.q;$('questionChoices').innerHTML=q.opts.map((o,i)=>`<button class="choice" data-choice="${i}">${fa(i+1)}. ${escape(o)}</button>`).join('');document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(quiz.mode==='exam'&&quiz.revealed)return;selected=+b.dataset.choice;document.querySelectorAll('[data-choice]').forEach(x=>x.classList.toggle('selected',+x.dataset.choice===selected))});$('answerPanel').classList.add('hidden');$('revealBtn').classList.toggle('hidden',quiz.mode==='exam');$('nextBtn').classList.add('hidden');$('finishBtn').classList.add('hidden')}
$('revealBtn').onclick=()=>reveal();
function reveal(){if(quiz.revealed)return;let q=quiz.items[quiz.i];quiz.revealed=true;let correct=selected===q.a;quiz.answers[quiz.i]={selected,correct};$('answerPanel').classList.remove('hidden');$('answerPanel').innerHTML=`<b>${correct?'آفرین! پاسخ قلمروت است. 🌟':'پاسخ صحیح: '+escape(q.opts[q.a])}</b><p>${escape(q.explain||'')}</p><p>خودارزیابی: پاسخ تو را چطور ارزیابی می‌کنی؟</p><div class="task-actions"><button onclick="selfRate('correct')">کاملاً قلمروت</button><button onclick="selfRate('partial')">نسبتاً قلمروت</button><button onclick="selfRate('wrong')">نیاز به تمرین</button></div>`;$('revealBtn').classList.add('hidden')}
window.selfRate=rating=>{let q=quiz.items[quiz.i];quiz.answers[quiz.i].rating=rating;if(rating==='correct')state.points+=10;if(rating!=='correct'&&!state.wrong.includes(q.id))state.wrong.push(q.id);if(rating==='correct')state.wrong=state.wrong.filter(x=>x!==q.id);save();$('answerPanel').insertAdjacentHTML('beforeend','<p>ارزیابی ثبت شد. 👏</p>');$('nextBtn').classList.remove('hidden');if(quiz.i===quiz.items.length-1)$('nextBtn').textContent='دیدن نتیجه'};
$('nextBtn').onclick=()=>{if(quiz.i<quiz.items.length-1){quiz.i++;renderQuestion()}else finishQuiz()};
$('finishBtn').onclick=finishQuiz;
function finishQuiz(){clearInterval(timer);let seconds=Math.round((Date.now()-quiz.started)/1000),answers=quiz.answers;let rated=answers.filter(Boolean),correct=rated.filter(a=>a.rating==='correct'||a.correct).length;let record={date:new Date().toLocaleString('fa-IR'),seconds,total:quiz.items.length,correct,answers:rated};state.exams.unshift(record);$('quizRun').classList.add('hidden');$('quizResult').classList.remove('hidden');$('quizResult').innerHTML=`<h3>آفرین قهرمان! مأموریت را به پایان رساندی! 🎉</h3><p>پاسخ‌های ثبت‌شده: ${fa(rated.length)} از ${fa(quiz.items.length)}</p><p>زمان چالش: ${fmt(seconds)}</p><p>خودارزیابی/پاسخ قلمروت: ${fa(correct)}</p><button class="primary" onclick="newQuiz()">بازگشت به مأموریت‌ها</button>`;quiz=null;save()}
window.newQuiz=()=>{$('quizSetup').classList.remove('hidden');$('quizResult').classList.add('hidden')};
$('questionForm').onsubmit=e=>{e.preventDefault();state.questions.push({id:uid(),lesson:$('newLesson').value.trim(),q:$('newQuestion').value.trim(),opts:[0,1,2,3].map(i=>$('opt'+i).value.trim()),a:+$('correct').value,explain:''});e.target.reset();save();alert('سؤال اضافه شد.')};
window.deleteQuestion=id=>{if(confirm('سؤال حذف شود؟')){state.questions=state.questions.filter(q=>q.id!==id);state.wrong=state.wrong.filter(x=>x!==id);save()}};
function renderQuestions(){$('manageQuestions').innerHTML=state.questions.map(q=>`<div class="task"><div class="grow"><b>${escape(q.lesson)}: ${escape(q.q)}</b><small>پاسخ صحیح: ${escape(q.opts[q.a])}</small></div><button class="danger" onclick="deleteQuestion('${q.id}')">حذف</button></div>`).join('')}
function renderReports(){
 $('reportExams').textContent=fa(state.exams.length);let all=state.exams.reduce((a,e)=>a+e.seconds,0);$('reportTime').textContent=fa(Math.round(all/60))+' دقیقه';
 let done=state.tasks.filter(t=>t.done).length,total=state.tasks.length;$('reportPlan').textContent=total?fa(Math.round(done/total*100))+'٪':'۰٪';
 let rates=state.exams.reduce((a,e)=>a+e.correct,0),n=state.exams.reduce((a,e)=>a+e.total,0);$('reportScore').textContent=n?fa(Math.round(rates/n*100))+'٪':'—';
 $('examHistory').innerHTML=state.exams.length?state.exams.slice(0,10).map(e=>`<div class="task"><div class="grow"><b>${escape(e.date)}</b><small>${fa(e.correct)} از ${fa(e.total)} · ${fmt(e.seconds)}</small></div></div>`).join(''):'<div class="empty">هنوز چالشی انجام نشده است.</div>';
 $('wrongHistory').innerHTML=state.questions.filter(q=>state.wrong.includes(q.id)).map(q=>`<div class="task"><div class="grow"><b>${escape(q.lesson)}: ${escape(q.q)}</b><small>پاسخ: ${escape(q.opts[q.a])}</small></div></div>`).join('')||'<div class="empty">سؤال نیازمند مرور نداری. عالیه!</div>';
 $('retryInfo').textContent=state.wrong.length?`${fa(state.wrong.length)} سؤال برای مرور داری.`:'هنوز سؤالی برای مرور ثبت نشده است.';
}
$('pointsSave').onclick=()=>{state.points=Math.max(0,+$('setPoints').value||0);save();alert('امتیاز ذخیره شد.')};
$('resetData').onclick=()=>{if(confirm('همه اطلاعات ذخیره‌شده پاک شود؟ این کار برگشت‌پذیر نیست.')){localStorage.removeItem(KEY);location.reload()}};
function renderAll(){applyTheme();renderHome();renderTasks();renderRewards();renderReports();renderQuestions();lessons();$('setPoints').value=state.points}
applyTheme();$('quizScope').onchange();renderAll();