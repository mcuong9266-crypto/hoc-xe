{
const CATS={'xe-may':{name:'Xe máy',list:MOTO,desc:'Động cơ, côn, nồi, xích, phanh, giảm xóc, điện'},'o-to':{name:'Ô tô',list:CAR,desc:'Động cơ, hộp số, vi sai, ABS, lái, làm mát, turbo'}};
const ALL=[...MOTO.map(p=>({...p,cat:'xe-may'})),...CAR.map(p=>({...p,cat:'o-to'}))];
const byId=Object.fromEntries(ALL.map(p=>[p.id,p]));
const app=document.getElementById('app'),hd=document.getElementById('hd'),ttl=document.getElementById('ttl'),pts=document.getElementById('pts'),toastEl=document.getElementById('toast');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let S={done:{},pts:0,ans:0,ok:0,best:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem('hocxe1')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('hocxe1',JSON.stringify(S))}catch(e){}pts.textContent=S.pts+' điểm'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=m=>{toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>toastEl.classList.remove('show'),1800)};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* vòng lặp hình động */
let live=[],speed=1,paused=RM,last=0,clock=0;
function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
 if(!paused){clock+=dt*speed;live.forEach(l=>{try{l.art.tick(l.el,clock,dt*speed)}catch(e){}})}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
function mount(){live=[];app.querySelectorAll('[data-art]').forEach(h=>{const art=ART[h.dataset.art];if(!art)return;h.innerHTML=art.svg;const el=h.firstElementChild;
 try{art.tick(el,h.dataset.live?clock:1.6,0)}catch(e){}if(h.dataset.live)live.push({art,el})})}

/* điều hướng */
let view='home',quiz=null;
function go(h){if(location.hash.slice(1)===h)render();else location.hash=h}
window.addEventListener('hashchange',render);
document.getElementById('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){quiz=null;go(b.dataset.go)}});
document.getElementById('back').addEventListener('click',()=>{if(quiz){quiz=null;render();return}const p=byId[view];go(p?p.cat:'home')});

function render(){const h=location.hash.slice(1)||'home';view=h;scrollTo(0,0);
 const tab=byId[h]?byId[h].cat:quiz?'hoi-dap':h;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.go===tab));
 if(quiz)renderQuiz();
 else if(CATS[h])renderCat(h);else if(byId[h])renderPart(byId[h]);else if(h==='hoi-dap')renderQA();else renderHome();
 mount();save()}
function setHead(t,sub){ttl.textContent=t;hd.classList.toggle('sub',!!sub)}
const prog=c=>{const l=CATS[c].list,n=l.filter(p=>S.done[p.id]).length;return[n,l.length]};

function renderHome(){setHead('Hiểu xe từ bên trong',false);
 const next=ALL.filter(p=>!S.done[p.id]).slice(0,3);
 app.innerHTML='<section class="hero"><div class="wrap"><h1>Mở nắp máy,<br>xem xe vận hành</h1><p>Mỗi bộ phận có hình chuyển động, giải thích chức năng, cách làm việc, dấu hiệu hư hỏng và câu hỏi kiểm tra.</p><div class="heroart" data-art="hero" data-live="1"></div></div></section>'+
 '<div class="wrap"><div class="cats">'+Object.entries(CATS).map(([k,c])=>{const[n,t]=prog(k);return '<button class="cat" data-to="'+k+'"><div data-art="'+c.list[0].id+'" style="width:96px"></div><div><b>'+c.name+'</b><span>'+c.desc+'</span><div class="bar"><i style="width:'+(n/t*100)+'%"></i></div><span>Đã học '+n+'/'+t+' bài</span></div></button>'}).join('')+'</div>'+
 (next.length?'<section class="sec"><h2>Học tiếp</h2><div class="grid">'+next.map(card).join('')+'</div></section>':'<section class="sec"><h2>Bạn đã học hết các bài!</h2><p>Vào Hỏi đáp để thử thách bản thân.</p></section>')+
 '<section class="sec"><h2>Thử thách 10 câu</h2><div class="picks"><button class="pick" data-quiz="mix"><b>Trộn ngẫu nhiên</b><span>Câu hỏi từ cả xe máy và ô tô</span></button><button class="pick" data-quiz="xe-may"><b>Chỉ xe máy</b><span>'+MOTO.reduce((s,p)=>s+p.quiz.length,0)+' câu trong ngân hàng</span></button><button class="pick" data-quiz="o-to"><b>Chỉ ô tô</b><span>'+CAR.reduce((s,p)=>s+p.quiz.length,0)+' câu trong ngân hàng</span></button></div></section>'+
 '<section class="sec"><h2>Từ điển thợ</h2><dl class="gl">'+GL.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl></section></div>'}
const GL=[['Côn / ly hợp','Bộ phận nối – ngắt lực từ động cơ sang hộp số.'],['Nồi (xe ga)','Cụm puly, dây đai và côn ly tâm của hộp số CVT.'],['Cò mổ','Cần đẩy xupap mở theo vấu cam.'],['Xéc-măng','Vòng kim loại trên piston, làm kín và gạt nhớt.'],['Heo dầu','Cụm piston thủy lực kẹp má phanh vào đĩa.'],['Các-đăng','Trục truyền lực từ hộp số ra cầu sau (xe dẫn động cầu sau).'],['Mô-men xoắn','Lực xoắn của trục — càng lớn xe càng bốc, kéo khỏe.'],['Vòng tua (rpm)','Số vòng quay trục khuỷu mỗi phút.']];
const card=p=>'<button class="part" data-to="'+p.id+'"><div class="th" data-art="'+p.id+'"></div><div class="tx"><b>'+esc(p.name)+'</b><small>'+esc(p.short)+'</small></div>'+(S.done[p.id]?'<span class="done">Đã học</span>':'')+'</button>';

function renderCat(k){const c=CATS[k];setHead(c.name,true);const[n,t]=prog(k);
 app.innerHTML='<div class="wrap"><section class="sec"><h2>Cấu tạo '+c.name.toLowerCase()+'</h2><p style="color:var(--mute);margin:0 0 12px">Đã học '+n+'/'+t+' bài · chạm vào một bộ phận để xem hình động</p>'+
 '<input class="search" id="q" type="search" placeholder="Tìm bộ phận: phanh, xích, turbo…" aria-label="Tìm bộ phận"><div class="grid" id="gr">'+c.list.map(p=>card({...p,cat:k})).join('')+'</div></section></div>';
 const q=document.getElementById('q');q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();app.querySelectorAll('#gr .part').forEach(b=>{const p=byId[b.dataset.to];b.style.display=!v||(p.name+' '+p.short+' '+p.lead).toLowerCase().includes(v)?'':'none'})})}

function renderPart(p){setHead(p.name,true);const l=CATS[p.cat].list,i=l.indexOf(p),prev=l[i-1],nx=l[i+1];
 app.innerHTML='<div class="stage"><div class="wrap"><div data-art="'+p.id+'" data-live="1"></div><div class="ctl"><button class="btn pri" id="pp">'+(paused?'▶ Chạy':'❚❚ Dừng')+'</button><div class="seg" id="sp">'+[.5,1,2].map(v=>'<button data-v="'+v+'" class="'+(v===speed?'on':'')+'">'+(v===.5?'Chậm':v===1?'Vừa':'Nhanh')+'</button>').join('')+'</div></div></div></div>'+
 '<div class="wrap"><h2 style="margin-top:18px">'+esc(p.name)+'</h2><p class="lead">'+esc(p.lead)+'</p>'+
 '<div class="box"><h3>Các bộ phận chính</h3><p style="margin:0 0 10px;color:var(--mute);font-size:14px">Chạm để xem chức năng</p><div class="comp">'+p.comps.map(([a,b],j)=>'<button class="'+(j?'':'on')+'"><b>'+esc(a)+'</b><span>'+esc(b)+'</span></button>').join('')+'</div></div>'+
 '<div class="box"><h3>Cách hoạt động</h3><ol class="steps">'+p.steps.map(s=>'<li><div>'+esc(s)+'</div></li>').join('')+'</ol></div>'+
 '<div class="two"><div class="box warn"><h3>Dấu hiệu hư hỏng</h3><ul class="dot">'+p.signs.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div><div class="box"><h3>Mẹo bảo dưỡng</h3><ul class="dot">'+p.tips.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div></div>'+
 '<div class="box fact"><h3>Bạn có biết?</h3>'+esc(p.fact)+'</div>'+
 '<div class="ctl" style="margin:18px 0 6px"><button class="btn pri" data-quiz="part:'+p.id+'">Kiểm tra bài này ('+p.quiz.length+' câu)</button><button class="btn '+(S.done[p.id]?'on':'')+'" id="dn">'+(S.done[p.id]?'✓ Đã học':'Đánh dấu đã học')+'</button></div>'+
 '<div class="ctl" style="justify-content:space-between;margin-bottom:10px">'+(prev?'<button class="btn" data-to="'+prev.id+'">‹ '+esc(prev.name)+'</button>':'<span></span>')+(nx?'<button class="btn" data-to="'+nx.id+'">'+esc(nx.name)+' ›</button>':'')+'</div></div>';
 document.getElementById('pp').onclick=e=>{paused=!paused;e.currentTarget.textContent=paused?'▶ Chạy':'❚❚ Dừng'};
 document.getElementById('sp').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;speed=+b.dataset.v;document.querySelectorAll('#sp button').forEach(x=>x.classList.toggle('on',x===b));if(paused){paused=false;document.getElementById('pp').textContent='❚❚ Dừng'}};
 app.querySelector('.comp').onclick=e=>{const b=e.target.closest('button');if(b)b.classList.toggle('on')};
 document.getElementById('dn').onclick=e=>{S.done[p.id]=!S.done[p.id];if(S.done[p.id])toast('Tuyệt! Đã lưu tiến độ');e.currentTarget.classList.toggle('on',!!S.done[p.id]);e.currentTarget.textContent=S.done[p.id]?'✓ Đã học':'Đánh dấu đã học';save()}}

function renderQA(){setHead('Hỏi đáp',false);const rate=S.ans?Math.round(S.ok/S.ans*100):0;
 app.innerHTML='<div class="wrap"><section class="sec"><h2>Thử thách kiến thức</h2><div class="stat"><div><b>'+S.pts+'</b><span>Điểm</span></div><div><b>'+S.ans+'</b><span>Câu đã trả lời</span></div><div><b>'+rate+'%</b><span>Tỉ lệ đúng</span></div></div>'+
 '<div class="picks"><button class="pick" data-quiz="mix"><b>Trộn 10 câu</b><span>Cả xe máy và ô tô</span></button><button class="pick" data-quiz="xe-may"><b>Xe máy</b><span>10 câu ngẫu nhiên</span></button><button class="pick" data-quiz="o-to"><b>Ô tô</b><span>10 câu ngẫu nhiên</span></button><button class="pick" data-quiz="sai"><b>Ôn câu hay sai</b><span>'+(S.wrong?S.wrong.length:0)+' câu đang chờ ôn</span></button></div></section>'+
 '<section class="sec"><h2>Theo từng bài</h2><div class="picks">'+ALL.map(p=>'<button class="pick" data-quiz="part:'+p.id+'"><b style="font-size:17px">'+esc(p.name)+'</b><span>'+(S.best[p.id]!=null?'Cao nhất '+S.best[p.id]+'/'+p.quiz.length:p.quiz.length+' câu')+'</span></button>').join('')+'</div></section></div>'}

/* hỏi đáp */
const QS=ALL.flatMap(p=>p.quiz.map((q,i)=>({...q,pid:p.id,key:p.id+':'+i})));
function startQuiz(kind){let pool;
 if(kind.startsWith('part:'))pool=QS.filter(q=>q.pid===kind.slice(5));
 else if(kind==='sai')pool=QS.filter(q=>(S.wrong||[]).includes(q.key));
 else pool=QS.filter(q=>kind==='mix'||byId[q.pid].cat===kind);
 if(!pool.length){toast('Chưa có câu nào cần ôn — giỏi lắm!');return}
 pool=shuffle(pool).slice(0,kind.startsWith('part:')?99:10).map(q=>{const o=shuffle(q.a.map((t,i)=>({t,ok:i===q.c})));return{...q,o}});
 quiz={kind,list:pool,i:0,score:0,picked:null};render()}
function renderQuiz(){const Q=quiz;setHead('Hỏi đáp',true);
 if(Q.i>=Q.list.length){const n=Q.list.length,pc=Q.score/n;if(Q.kind.startsWith('part:')){const id=Q.kind.slice(5);S.best[id]=Math.max(S.best[id]||0,Q.score);if(pc>=.6)S.done[id]=true}
  app.innerHTML='<div class="wrap"><div class="qcard" style="text-align:center"><div class="score">'+Q.score+'/'+n+'</div><h2 style="margin-top:8px">'+(pc===1?'Xuất sắc! Thợ cả đây rồi':pc>=.6?'Tốt lắm! Bạn nắm khá chắc':'Ôn lại một chút nhé')+'</h2><p style="color:var(--mute)">Mỗi câu đúng +10 điểm. Câu sai được lưu vào mục “Ôn câu hay sai”.</p><div class="ctl" style="justify-content:center"><button class="btn pri" data-quiz="'+Q.kind+'">Làm lại</button><button class="btn" data-go2="hoi-dap">Về Hỏi đáp</button></div></div></div>';return}
 const q=Q.list[Q.i],p=byId[q.pid];
 app.innerHTML='<div class="wrap"><div class="qcard"><div class="qprog"><span>Câu '+(Q.i+1)+'/'+Q.list.length+'</span><span>'+esc(p.name)+'</span><span>Đúng '+Q.score+'</span></div><div class="bar"><i style="width:'+(Q.i/Q.list.length*100)+'%;background:var(--red)"></i></div>'+
 '<div data-art="'+p.id+'" data-live="1" style="margin-top:12px;background:var(--stg);border-radius:12px;max-width:420px"></div>'+
 '<div class="qq">'+esc(q.q)+'</div><div id="ops">'+q.o.map((o,i)=>'<button class="opt" data-i="'+i+'">'+esc(o.t)+'</button>').join('')+'</div><div id="ex"></div></div></div>';
 document.getElementById('ops').onclick=e=>{const b=e.target.closest('.opt');if(!b||Q.picked!=null)return;Q.picked=+b.dataset.i;const ok=q.o[Q.picked].ok;
  app.querySelectorAll('.opt').forEach((x,i)=>{if(q.o[i].ok)x.classList.add('ok');else if(i===Q.picked)x.classList.add('no')});
  S.ans++;S.wrong=S.wrong||[];if(ok){Q.score++;S.ok++;S.pts+=10;S.wrong=S.wrong.filter(k=>k!==q.key)}else if(!S.wrong.includes(q.key))S.wrong.push(q.key);save();
  document.getElementById('ex').innerHTML='<div class="expl"><b style="color:'+(ok?'var(--ok)':'var(--bad)')+'">'+(ok?'Chính xác! +10 điểm':'Chưa đúng')+'</b><br>'+esc(q.e)+'</div><div class="ctl" style="margin-top:12px"><button class="btn pri" id="nx">'+(Q.i+1<Q.list.length?'Câu tiếp ›':'Xem kết quả')+'</button><button class="btn" data-to="'+p.id+'">Xem lại bài</button></div>';
  document.getElementById('nx').onclick=()=>{Q.i++;Q.picked=null;render()}}}

app.addEventListener('click',e=>{const t=e.target.closest('[data-to],[data-quiz],[data-go2]');if(!t)return;
 if(t.dataset.quiz)return startQuiz(t.dataset.quiz);quiz=null;go(t.dataset.to||t.dataset.go2)});
render();
try{if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
