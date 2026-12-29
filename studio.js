function startDemo(p,host,view){
 const id=p.id,key='yy-tide-2.'+id, local=(()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}})();
 const initial=()=>({i:0,saved:[],attempts:[],drafts:{},notes:{},marks:{},done:{},star:[],review:{},log:[]});
 let d={...initial(),...local},tab=0,tabs=[],notice='',paused=true,elapsed=0,stamp=0,run,keyboard=null;
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(d))}catch{notice='当前只保存到页面关闭'}};
 const date=()=>new Date().toLocaleString('zh-CN',{hour12:false});
 const click=(f,a='')=>{const uid='e'+events.length;events.push(f);return `data-action="${uid}" ${a}`};
 const btn=(s,f,c='',a='')=>`<button class="${c}" ${click(f,a)}>${s}</button>`;
 const active=(name,f,on)=>btn(name,f,'pill',`aria-pressed="${on}"`);
 const choose=(i,t=0)=>{d.i=i;tab=t;notice='';save();render();screenBox.scrollTop=0};
 const go=t=>{tab=t;notice='';render();screenBox.scrollTop=0};
 const stay=msg=>{notice=msg||'';save();render()};
 const toggle=(arr,v)=>{const idx=arr.indexOf(v);idx<0?arr.push(v):arr.splice(idx,1);save()};
 const select=(choices,i=d.i,cb=choose)=>`<div class="choices">${choices.map((q,k)=>active(q,()=>cb(k),i===k)).join('')}</div>`;
 const note=(s)=>`<p class="sub">${s}</p>`;
 const rail=(title,c)=>`<div class="board"><aside><h3>${title}</h3>${c}</aside>`;
 const box=(s)=>`<section class="pad">${s}</section>`;
 const main=(s)=>box(s)+'</div>';
 const empty=(s,label='开始练习')=>box(`<p>${s}</p>${btn(label,()=>go(0),'primary')}`);
 const area=(k,label,placeholder,n=5)=>`<label class="writing">${label}<textarea rows="${n}" data-field="${k}" placeholder="${placeholder}" maxlength="5000">${esc(d.drafts[k]||'')}</textarea></label>`;
 const line=s=>`<div class="line">${s}</div>`;
 const latest=i=>d.attempts.find(a=>a.i===i);
 const book=(i=d.i)=>btn(d.star.includes(i)?'★ 已收藏':'☆ 收藏',()=>{toggle(d.star,i);stay()},'save');
 const exportFile=(obj,name,ext='json')=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([typeof obj==='string'?obj:JSON.stringify(obj,null,2)],{type:ext==='json'?'application/json':'text/plain;charset=utf-8'}));a.download=name+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 };
 const dl=(obj,name=p.title+'-体验记录')=>btn('导出记录',()=>exportFile(obj,name),'quiet');
 const example=(k,v)=>btn('填入示例',()=>{if(!d.drafts[k]||confirm('用示例替换本题当前输入？')){d.drafts[k]=v;stay()}});
 const flash=s=>{const x=$('.notice',host);x.textContent=s;x.hidden=!s};
 const blank=v=>!String(v||'').trim();
 const requireText=(k,t)=>{if(blank(d.drafts[k])){flash(t);host.querySelector('[data-field="'+k+'"]')?.focus();return false}return true};
 const times=()=>elapsed+(paused?0:Date.now()-stamp);
 const timer=()=>{const v=Math.floor(times()/1000);return String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')};
 const watch=()=>line(`<strong id="timer">${timer()}</strong>`+btn(paused?'开始计时':'暂停计时',()=>{if(paused)stamp=Date.now();else elapsed=times();paused=!paused;stay()},'quiet')+btn('归零',()=>{paused=true;elapsed=0;stay()},'quiet'));
 const logshow=(a,title,extra='')=>box(`<div class="row"><h3>${title}</h3><small>${a.time}</small></div>${extra}<p class="written">${esc(a.text)}</p>`+btn('重新练习',()=>choose(a.i)));
 const pager=(n,next='下一题')=>line((d.i?btn('上一题',()=>choose(d.i-1)):'')+btn(d.i===n-1?'回到第一题':next,()=>choose((d.i+1)%n)));
 let events=[];
 host.onclick=e=>{const b=e.target.closest('button[data-action]');if(b&&host.contains(b))events[Number(b.dataset.action.slice(1))]?.(b)};
 host.oninput=e=>{if(e.target.dataset.field!=null){d.drafts[e.target.dataset.field]=e.target.value;save();flash('');if($('#wc',host))$('#wc',host).textContent=wc(e.target.value)+' 词'}};
 const wc=x=>(x||'').trim().split(/\s+/).filter(Boolean).length;
 function render(){
  events=[];keyboard=null;
  const content=run();
  const sub=`<div class="appline"><div class="applabel"><strong>${p.title}</strong>${note('独立体验版　/　'+(id==='hub'?'19 个工具入口':id==='backup'?'仅操作本页演示数据':'自拟样例')+'　/　进度保存在当前浏览器')}</div><div class="row">${dl(d)}${btn('重置体验',()=>{if(confirm('清除这个项目的体验记录和草稿？')){d=initial();tab=0;elapsed=0;paused=true;notice='';save();host.onchange=null;init() }},'quiet')}</div></div>`;
  host.innerHTML=`<div class="studio" data-project="${id}">${sub}<div class="tabs">${tabs.map((v,i)=>active(v,()=>go(i),tab===i)).join('')}</div><div class="notice" role="status" ${notice?'':'hidden'}>${esc(notice)}</div><div class="desk">${content}</div></div>`;
 }
 const interval=setInterval(()=>{const t=$('#timer',host);if(t&&!paused)t.textContent=timer()},500);
 function handleKey(e){if(keyboard&&!work.hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['TEXTAREA','INPUT','SELECT'].includes(e.target.tagName)&&!e.repeat)keyboard(e)}
 document.addEventListener('keydown',handleKey);
 function translator(){
  tabs=['逐句练习','错句重译','错词本','历次译文'];
  let reveal=-1;
  const tuples=i=>sentences[i].slice(4).map(e=>e.split(':'));
  const annotate=(i,text)=>tuples(i).map(([en,cn])=>({en,cn:cn.split('|')[0],hit:cn.split('|').some(w=>text.includes(w))}));
  const one=i=>{reveal=-1;choose(i)};
  function renderLog(a){
   return logshow(a,sentences[a.i][0],`<p class="english">${sentences[a.i][1]}</p>${note('命中 '+a.hits+' / 3 组提示词 · 参考译文：'+sentences[a.i][2])}`);
  }
  run=()=>{
   const i=d.i,q=sentences[i],k='s'+i;
   if(tab===3)return d.attempts.length?d.attempts.map(renderLog).join(''):empty('写下第一句译文后，可以在这里对照每次修改。');
   if(tab===2)return d.saved.length?d.saved.map(token=>{const [a,j]=token.split('-'),[en,cn]=tuples(a)[j];return box(`<h3>${en}</h3><p class="english">${sentences[a][1]}</p><details><summary>回忆后查看词义</summary><p>${cn.replaceAll('|',' / ')}</p></details>`+line(btn('回到原句',()=>one(+a),'primary')+btn('移出错词本',()=>{toggle(d.saved,token);stay()})))}).join(''):empty('在译文对照表中，点“收进错词本”保存想复习的表达。');
   if(tab===1){const todo=sentences.map((_,j)=>j).filter(j=>latest(j)&&latest(j).hits<3||d.star.includes(j));return todo.length?todo.map(j=>box(`<h3>${sentences[j][0]}</h3><p class="english">${sentences[j][1]}</p>`+note(latest(j)?'上次匹配 '+latest(j).hits+' / 3 组提示词':'已收藏')+line(btn('重新翻译',()=>{d.drafts['s'+j]='';one(j)},'primary')+book(j)))).join(''):empty('有未匹配提示词的句子和收藏的句子，会出现在这里。')}
   const left=rail('单句目录',note('已练 '+sentences.filter((q,j)=>latest(j)).length+' / '+sentences.length)+select(sentences.map((a,j)=>(latest(j)?'✓ ':'')+a[0]),i,one)+watch());
   const last=latest(i),text=d.drafts[k]||'';
   if(reveal===i&&last&&text===last.text){
    const history=d.attempts.filter(a=>a.i===i);
    return left+main(`<div class="row"><h3>译文对照</h3>${book()}</div><p class="english">${q[1]}</p><p class="written">${esc(last.text)}</p><p class="feedback">${q[2]}</p>`+note('本地匹配 '+last.hits+' / 3 组提示词。请对照语境自评，同义译法也可能正确。')+annotate(i,text).map(({en,cn,hit},j)=>`<div class="pair"><b>${en}</b><span>${cn}</span><small class="${hit?'ok':'miss'}">${hit?'已匹配':'待核对'}</small>${btn(d.saved.includes(i+'-'+j)?'已收录 · 移除':'收进错词本',()=>{toggle(d.saved,i+'-'+j);stay()})}</div>`).join('')+(history[1]?`<details><summary>上一次的译文</summary><p>${esc(history[1].text)}</p></details>`:'')+line(btn('修改译文',()=>{reveal=-1;stay()})+btn('下一句',()=>one((i+1)%sentences.length),'primary')));
   }
   return left+main(`<div class="row"><small>ENGLISH I　/　${i+1} OF 6</small>${book()}</div><p class="english" lang="en">${q[1]}</p>`+area(k,'你的译文','先试着翻译这句话，提交后对照逻辑词与表达。')+line(example(k,q[3])+btn('提交并对照',()=>{if(!requireText(k,'可以自己写一句，也可以先填入示例。'))return;const raw=d.drafts[k];d.attempts.unshift({i,text:raw,hits:annotate(i,raw).filter(a=>a.hit).length,time:date()});reveal=i;stay()},'primary'))+(last?`<details><summary>查看上一次译文</summary><p>${esc(last.text)}</p></details>`:'')+note('译文只保存在本机。这里使用词组匹配和人工对照，原项目另接入批改服务。'));
  };
 }
 function quiz(){
  const bank=quizzes[id].split(' ').map(k=>law[k]);
  const scan=id==='scan'||id==='daily',pairs=id==='bagua';
  let val=-1,show=false,subject='',wrongOnly=false;
  tabs=[pairs?'变式练习':'开始练习','错题重做','我的收藏','作答记录'];
  const reset=()=>{val=-1;show=false};
  const pick=i=>{reset();choose(i)};
  const marked=(i)=>latest(i)&&!latest(i).ok;
  run=()=>{
   const i=d.i,q=bank[i],self=scan&&i===1;
   const numbers=bank.map((q,j)=>j);
   if(tab===3)return d.attempts.length?d.attempts.map(a=>box(`<div class="row"><h3>${bank[a.i][1]}</h3><small>${a.time}</small></div><p>${bank[a.i][2]}</p>${note((a.self?'自行核对':'自动判分')+' · '+(a.ok?'答对':'需重练')+' · 选择 '+String.fromCharCode(65+a.val))}`+btn('再做一遍',()=>{wrongOnly=false;subject='';pick(a.i)}))).join(''):empty('提交后可在这里回看作答与时间。');
   if(tab===1||tab===2){
    const nums=tab===1?numbers.filter(marked):d.star;
    return nums.length?nums.map(j=>box(`<h3>${bank[j][1]}</h3><p>${bank[j][2]}</p>`+line(btn('重做此题',()=>{wrongOnly=tab===1;subject='';pick(j)},'primary')+book(j)))).join(''):empty(tab===1?'暂时没有错题。重做答对后，题目会从这里移出。':'点题干旁的星号，就可以把这题留下来。')
   }
   const filtered=numbers.filter(j=>(!subject||bank[j][0]===subject)&&(!wrongOnly||marked(j)||i===j));
   const list=[...new Set(bank.map(q=>q[0]))];
   const next=()=>{const n=filtered.indexOf(i);if(n===filtered.length-1){if(show){reset();wrongOnly=false;subject='';go(3)}else pick(filtered[0])}else pick(filtered[n+1])};
   const result=(ok)=>{d.attempts.unshift({i,val,ok,self,time:date()});show=true;stay()};
   const submit=()=>{if(show)return next();if(val<0)return flash('请先选择一个选项。');if(self){show=true;stay()}else result(q[6]===val)};
   keyboard=e=>{let j='abc'.indexOf(e.key.toLowerCase());if(j>=0&&!show){val=j;stay()}else if(e.key==='Enter'&&(!self||!show)&&e.target.tagName!=='BUTTON'){e.preventDefault();submit()}else if(e.key==='ArrowRight'&&!(self&&show)){e.preventDefault();next()}else if(e.key==='ArrowLeft'&&filtered.indexOf(i)>0){e.preventDefault();pick(filtered[filtered.indexOf(i)-1])}};
   const chooser=list.length>1?`<div class="choices">${['',...list].map(s=>active(s||'全部',()=>{subject=s;wrongOnly=false;pick(numbers.find(j=>!s||bank[j][0]===s))},s===subject)).join('')}</div>`:'';
   const left=rail(wrongOnly?'错题重做':'练习目录',note('已练 '+numbers.filter(j=>latest(j)).length+' / '+bank.length+'　错题 '+numbers.filter(marked).length)+chooser+`<div class="choices">${filtered.map(j=>active((latest(j)?latest(j).ok?'✓ ':'× ':'')+bank[j][1],()=>pick(j),i===j)).join('')}</div>`+btn('全部重练',()=>{wrongOnly=false;subject='';pick(0)},'quiet')+watch());
   
   const answerHTML=show?`<div class="feedback"><h3>${self?'题号重复，改为自行核对':q[6]===val?'回答正确':'再看一下判断依据'}</h3><p>${self?'示例原页同时出现两道同号题。请先核对题干，再对照下方答案。':''}参考选项 ${'ABC'[q[6]]}　${q[7]}</p>${note(q[8])}</div>`:'';
   return left+main(`<div class="row"><small>${q[0]}　/　${q[1]}　·　单选</small>${book()}</div><h3 class="question">${q[2]}</h3>`+q.slice(3,6).map((s,j)=>btn(`<b>${'ABC'[j]}</b>${s}`,()=>{val=j;stay()},'option '+(show&&j===q[6]?'right':show&&j===val?'incorrect':''),`aria-pressed="${val===j}" ${show?'disabled':''}`)).join('')+answerHTML+
    line(!show?btn(self?'查阅原页核对':'提交答案',submit,'primary'):self?btn('自评 · 答对',()=>{result(true);next()},'primary')+btn('自评 · 需要重练',()=>{result(false);next()}):btn(filtered.at(-1)===i?'看作答记录':'下一题',next,'primary')+btn('重新作答',()=>pick(i)))+
    (scan?note('示例第 1 题有唯一匹配，第 2 题模拟重号。原项目保留扫描图，本页以自拟文字代替。'):'')+
    (pairs?`<details><summary>对照两道题的关键变化</summary><p>机主始终握住手机，或允许对方独自带走。比较谁控制手机、授权到哪一步。</p></details>`:'')+note('键盘 A / B / C 选择，Enter 提交，方向键切换。'));
  };
 }
 function recall(){
  const bank=recallCards[id].split(' ').map(k=>law[k]);let reveal=false,checks=[];
  tabs=[id==='repeat'?'口头复述':'默写核对','复习安排','练习记录'];
  const pick=i=>{reveal=false;checks=[];choose(i)};
  run=()=>{
   if(tab===1){const q=Object.keys(d.review).sort((a,b)=>d.review[a]-d.review[b]);return q.length?q.map(i=>box(`<h3>${bank[i][1]}</h3><p>${new Date(d.review[i]).toLocaleDateString()}　安排复习</p>`+btn('现在重练',()=>pick(+i)))).join(''):empty('对照参考内容并自评，系统会安排下次复习。')}
   if(tab===2)return d.attempts.length?d.attempts.map(a=>logshow(a,bank[a.i][1],note('核对 '+a.hits+' / 3 项 · '+a.rate))).join(''):empty('完成一次自评后可查看记录。');
   const i=d.i,q=bank[i],k='d'+i,targets=[q[1],q[q[6]+3],q[7]];
   const left=rail('背诵清单',select(bank.map((r,j)=>(latest(j)?'✓ ':'')+r[1]),i,pick)+note('自评后会按熟练度安排下次复习。'));
   return left+main(`<small>${q[0]}　/　${q[8]}</small><h3 class="question">${q[2]}</h3>`+
    (id==='mind'?`<div class="scheme"><b>${q[0]}</b><span>${q[1]}</span><b>${reveal?targets[1]:'回忆要点'}</b></div>`:'')+
    (reveal?`<p class="written">${esc(d.drafts[k]||'本次为口述自测')}</p><h3>对照核对　${checks.length} / 3</h3>`+targets.map((t,j)=>btn((checks.includes(j)?'☑　':'☐　')+t,()=>{toggle(checks,j);stay()},'option highlight','aria-pressed="'+checks.includes(j)+'"')).join('')+
    note('勾选记住的部分，再选择下一次复习时间。')+line(['没记住 · 明天','有遗漏 · 3 天后','掌握 · 7 天后'].map((s,j)=>btn(s,()=>{d.review[i]=Date.now()+[1,3,7][j]*86400000;d.attempts.unshift({i,text:d.drafts[k]||'口述自测',time:date(),rate:s,hits:checks.length});d.drafts[k]='';save();reveal=false;checks=[];go(1)},j===1?'primary':'')).join('')+btn('继续修改',()=>{reveal=false;stay()})):
    area(k,'回忆内容','可以写下你的答案，也可以口头复述后直接核对。')+line(btn('展开核对',()=>{reveal=true;stay()},'primary')+btn('下一题',()=>pick((i+1)%bank.length))))+
    (id==='mind'?area('note'+i,'节点批注','在这里补充自己的理解。',2):''));
  }
 }
function reader(){
  const items=readings[id],blind=['case','lecture','vocab','phrases','historynotes'].includes(id);
  tabs=[id==='case'?'案例复习':id==='visual'?'关系图':'查阅资料','收藏夹','我的批注'];let query='',flipped=false,revealed=!blind;
  const pick=i=>{flipped=false;revealed=!blind;choose(i)};
  run=()=>{
   if(tab){const selected=items.map((q,j)=>j).filter(j=>tab===1?d.star.includes(j):d.drafts['note'+j]);return selected.length?selected.map(j=>box(`<h3>${items[j][0]}</h3><p class="written">${esc(d.drafts['note'+j]||items[j][1])}</p>`+line(btn('定位资料',()=>{query='';pick(j)})+book(j)))).join(''):empty(tab===1?'收藏的条目会保留在这里。':'在条目下添加自己的批注后再回来。','打开资料')}
   const i=d.i,q=items[i],key='note'+i;
   const hits=items.map((r,j)=>j).filter(j=>query.toLowerCase().split(/\s+/).every(w=>items[j].join(' ').toLowerCase().includes(w)));
   const seek=()=>{query=$('#reader-search',host).value.trim();const j=items.findIndex(r=>query.toLowerCase().split(/\s+/).every(w=>r.join(' ').toLowerCase().includes(w)));if(j>=0)pick(j);else stay()};
   const left=rail('资料目录',`<input id="reader-search" type="search" placeholder="输入关键词" aria-label="检索资料" value="${esc(query)}">`+line(btn('检索',seek)+btn('全部',()=>{query='';stay()}))+note('找到 '+hits.length+' 条资料')+`<div class="choices">${hits.map(j=>active(items[j][0],()=>pick(j),j===i)).join('')}</div>`);
   keyboard=e=>{if(e.key==='Enter'&&e.target.id==='reader-search')seek()};
   let vis='';
   if(id==='visual'){
    const [a,b,c]=q[1].split('|');vis=`<div class="scheme"><b>${flipped?c:a}</b><span>${flipped?['回应要约','支付价款','归还书籍'][i]:b}</span><b>${flipped?a:c}</b></div>`+btn('切换关系方向',()=>{flipped=!flipped;stay()});
   }
   const title=id==='contract'&&flipped?q[1]:q[0];
   return left+main(hits.length?`<div class="row"><small>${id==='visual'?'双方关系':id==='contract'&&flipped?q[0]:q[1]}</small>${book()}</div><h3 class="question">${title}</h3>${vis}<p class="written">${flipped&&id==='contract'?q[3]:q[2]}</p>`+
   (revealed?`<p class="feedback">${flipped&&id==='contract'?q[2]:q[3]}</p>`:'')+
   line((blind?btn(revealed?'遮住内容':'查看对照',()=>{revealed=!revealed;stay()},'primary'):'')+(id==='contract'?btn(flipped?'按条文查看':'反查笔记',()=>{flipped=!flipped;stay()},'primary'):'')+btn('下一条',()=>pick(hits[(hits.indexOf(i)+1)%hits.length])))+
   area(key,'我的批注','批注自动保存，切到“我的批注”集中复习。',3):'<p>没有匹配内容，试试较短的关键词。</p>')
  }
 }
 function writer(){
  const items=writing[id],essay=id==='essay';
  tabs=essay?['写作练习','范文表达','逐句默写','存稿对照']:['写作练习','逐句默写','存稿对照'];
  const recallTab=tabs.indexOf('逐句默写'),historyTab=tabs.indexOf('存稿对照');
  let shown=false,idx=0;
  // 自拟节选与写作提示、默写共用同一组目标句。
  const examples=[
   {bridge:'In the margin she has written just one word, “Why?”',lines:[
    ['描写画面','画中，一位读者正在安静的图书馆里做笔记。','模板改写','In the drawing, … 交代画面。把 is reading 换成 is making notes，读者手上的动作就更具体了。','In the drawing, two students are comparing their notes.'],
    ['展开观点','养成提问的习惯，能让阅读变成主动思考的过程。','紧扣题意','页边那句“为什么”把画面和观点连在了一起。换个话题，可以沿用 The habit of … makes …，写清一种习惯带来的变化。','The habit of keeping a diary makes small changes easier to notice.']
   ]},
   {lead:'The chart shows how many students review their notes each week.',lines:[
    ['描述变化','学生人数从 20 人增加到了 45 人。','模板改写','rose from … to … 写出起点和终点。若只想强调增加了多少，可以改成 rose by 25。','The number of members rose from 30 to 50.'],
    ['解释原因','一种可能的解释是，即使日程很满，也容易抽出一点时间复习。','紧扣题意','图表只给出了人数变化。用 One possible explanation is that … 代替 The reason is that …，提醒读者这只是推测。','One possible explanation is that the library now stays open later.']
   ]}
  ];
  run=()=>{
   const i=d.i,q=items[i],k='w'+i,ref=q[2+idx],memo='m'+i+'-'+idx;
   const left=rail('写作任务',select(items.map(q=>q[0]),i,j=>{shown=false;idx=0;choose(j,tab)})+watch());
   const add=s=>{d.drafts[k]=((d.drafts[k]||'')+' '+s).trim();if(tab===0)return stay();save();go(0)};
   const ex=essay&&examples[i],pick=j=>{shown=false;idx=j;stay()};
   if(tab===historyTab)return d.attempts.length?d.attempts.map(a=>logshow(a,items[a.i][0],note(a.mode+' · '+wc(a.text)+' 词'))).join(''):empty('完成写作或默写后，可在这里比较多个版本。');
   if(essay&&tab===1){
    const [,cn,kind,reason,example]=ex.lines[idx];
    const sentence=j=>j===idx?'<mark>'+q[j+2]+'</mark>':q[j+2];
    const paragraph=[ex.lead,sentence(0),ex.bridge,sentence(1)].filter(Boolean).join(' ');
    return left+main(`<h3>${q[0]}</h3>`+note('自拟范文节选 · 选一句看它在文中的作用')+
     select(ex.lines.map(v=>v[0]),idx,pick)+
     `<p lang="en" class="written">${paragraph}</p><p>${cn}</p><div class="feedback"><h3>${kind} · 为什么这样写</h3>${reason}</div>`+
     note('换个话题试一试')+`<p lang="en">${example}</p>`+
     line(btn('默写这句',()=>{shown=false;go(recallTab)},'primary')+btn('原句加入草稿',()=>add(ref))+btn('回去仿写',()=>go(0))))
   }
   if(tab===recallTab){
    const txt=d.drafts[memo]||'',norm=x=>x.toLowerCase().replace(/[^a-z]/g,'');
    const vals=txt.split(/\s+/).map(norm);
    return left+main(`<h3>${q[0]}</h3>${note(q[1])}`+select(essay?ex.lines.map(v=>v[0]):['第一句','第二句'],idx,pick)+
     (essay?`<p class="written">${ex.lines[idx][1]}</p>`:'')+
     (shown?`<p class="english">${ref.split(' ').map(w=>vals.includes(norm(w))?w:'<mark>'+w+'</mark>').join(' ')}</p>`:essay?'':'<p class="written">回忆句子，再对照原句。可以先在“写作练习”查看两句提示。</p>')+
     area(memo,'默写句子','写下刚才看到的句子。',3)+line(btn(shown?'遮住原句':'对照原句',()=>{shown=!shown;stay()},'primary')+btn('保存默写',()=>{if(!requireText(memo,'写下句子后再保存。'))return;d.attempts.unshift({i,time:date(),text:d.drafts[memo],mode:'句子默写'});save();go(historyTab)}))+note('标黄显示本次没有写出的参考词，不判断语法和词序。'))
   }
   return left+main(`<h3>${q[0]}</h3><p>${q[1]}</p>`+area(k,'英文草稿','写下你的段落，或在下方点选句子加入草稿。',7)+`<small id="wc">${wc(d.drafts[k])} 词</small>`+
    line(btn('保存本次版本',()=>{if(!requireText(k,'先写下内容或插入下方例句。'))return;d.attempts.unshift({i,time:date(),text:d.drafts[k],mode:'写作稿'});save();go(historyTab)},'primary')+(essay?btn('查看范文表达',()=>go(1)):'')+btn('去默写',()=>{shown=false;go(recallTab)}))+note('点击表达，将句子插入草稿末尾。')+q.slice(2).map(s=>btn('+　'+s,()=>add(s),'option')).join(''))
  }
 }
 function notebook(){
  tabs=['整理错题','复习卡片'];let hide=true;
  run=()=>{
   if(tab===1)return d.attempts.length?line(btn(hide?'显示答案':'遮住答案',()=>{hide=!hide;stay()})+btn('导出复习稿',()=>exportFile(d.attempts.map(a=>a.parts.join('\n')).join('\n\n'),'错题复习稿','txt')))+d.attempts.map((a,j)=>box(`<small>${a.time}</small><h3>${esc(a.parts[0])}</h3><p>${esc(a.parts[1])}</p>`+(hide?'':`<p class="feedback">${esc(a.parts[2])}</p><p class="written">${esc(a.parts[3])}</p>`)+btn('已掌握，移出',()=>{d.attempts.splice(j,1);stay()}))).join(''):empty('生成一张复习卡，试试遮住答案重新回忆。','添加错题');
   const prompts=['考点','题干或问题','答案与依据','我的误区'];
   return box('<h3>把一道错题变成复习卡</h3>'+prompts.map((s,j)=>area('e'+j,s,'填写'+s,j===0?1:2)).join('')+line(btn('填入示例',()=>{if(Object.values(d.drafts).some(Boolean)&&!confirm('替换本页输入？'))return;['犯罪未遂','认定未遂要看哪三个方面？','着手、未得逞、本人意志以外的原因。','只记结果，漏写停止原因。'].forEach((s,i)=>d.drafts['e'+i]=s);stay()})+btn('生成复习卡',()=>{if(!prompts.every((s,j)=>requireText('e'+j,'请填写'+s)))return;d.attempts.unshift({parts:prompts.map((s,j)=>d.drafts['e'+j]),time:date()});d.drafts={};save();hide=false;go(1)},'primary')))
  }
 }
 function planner(){
  const tasks=['词汇回顾','刑法背诵','民法默写','法理学导图','宪法复述','法制史对照','英语翻译','政治练习','错题回看','今日总结'];tabs=['每日打卡','进度总览'];
  run=()=>{
   const i=d.i,tally=k=>tasks.filter((s,j)=>d.done[k+'-'+j]).length;
   const total=Object.values(d.done).filter(Boolean).length;
   if(tab===1)return box(`<h3>70 天总览　${total} / 700</h3><progress value="${total}" max="700"></progress>`+note('格子上方为天数，下方为当日完成项数。点击日期可回看打卡。')+'<div class="days">'+Array.from({length:70},(_,k)=>btn(`<b>${k+1}</b><br>${tally(k)} / 10`,()=>choose(k),tally(k)?'picked':'')).join('')+'</div>');
   return box(`<div class="row"><h3>第 ${i+1} 天</h3><b>${tally(i)} / 10</b></div><progress value="${tally(i)}" max="10"></progress>`+
    note('示例计划，保留 70 天与 700 个固定任务编号。此处不连接 Notion。')+line((i>0?btn('前一天',()=>choose(i-1)):'')+(i<69?btn('后一天',()=>choose(i+1)):'')+btn('查看总览',()=>go(1),'primary'))+
    '<div class="todos">'+tasks.map((s,j)=>btn((d.done[i+'-'+j]?'☑':'☐')+'　'+s,()=>{d.done[i+'-'+j]=!d.done[i+'-'+j];stay()},'option highlight','aria-pressed="'+!!d.done[i+'-'+j]+'"')).join('')+'</div>'+area('day'+i,'今日总结','记录需要调整的任务。',2))
  }
 }
 function archiveDemo(){
  tabs=['创建快照','恢复演练'];let copy=null;
  const keys=Object.keys(quizzes).concat(['translate','plan','recall','essay','mail','mistakes']);
  const collect=()=>{const list={};for(const k of keys){try{const v=localStorage.getItem('yy-tide-2.'+k);if(v)list[k]=JSON.parse(v)}catch{}}return list};
  run=()=>{
   const records=collect();
   if(tab===1)return !d.log.length?empty('先选择创建快照，生成一次演示备份。','创建快照'):d.log.map((a,j)=>box(`<h3>${a.time}</h3><p>${Object.keys(a.snapshot).length} 份练习状态</p>`+line(btn('在隔离区试恢复',()=>{copy=JSON.parse(JSON.stringify(a.snapshot));stay('已在内存中新建副本，未覆盖浏览器记录。')},'primary')+dl(a.snapshot,'学习记录快照'))+(copy&&JSON.stringify(copy)===JSON.stringify(a.snapshot)?`<p class="feedback">内容比对一致。${Object.keys(copy).map(k=>projects.find(x=>x.id===k)?.title||'演示进度').join('、')}</p>`:''))).join('');
   return box(`<h3>当前浏览器中的体验记录</h3><p>${Object.keys(records).length?Object.keys(records).map(k=>projects.find(x=>x.id===k).title).join('、'):'还没有可备份的练习记录，将使用一条自拟进度演练。'}</p>`+note('仅备份本作品集的选择题、翻译、计划、五科默写、写作和错题卡体验数据。恢复只在隔离区比对。')+line(btn('保存快照',()=>{d.log.unshift({time:date(),snapshot:Object.keys(records).length?records:{sample:{completed:3,remaining:7}}});d.log=d.log.slice(0,3);save();go(1)},'primary'))+note('本地保留最近 3 个快照。导出的文件会包含你在本页写下的内容。'))
  }
 }
 function hub(){
  const entries='base civil past two history juris daily dailycrim models scan long recall mind criminal bagua politics essay mail translate'.split(' ').map(k=>projects.find(x=>x.id===k));
  tabs=['所有入口','最近打开'];
  run=()=>{
   const items=tab?d.log.map(k=>entries.find(x=>x.id===k)):entries;
   return items.length?'<div class="hublist">'+items.map(x=>btn(`<small>${groups[x.g]}</small><h3>${x.title}</h3>${note(x.stat)}`,()=>{d.log=[x.id,...d.log.filter(k=>k!==x.id)];save();navStack.push(id);openDetails(x.id)},'pad')).join(''):empty('点开一个入口后，最近使用的项目会排在这里。','浏览入口')
  }
 }
 function init(){
  if(quizzes[id])quiz();else if(recallCards[id])recall();else if(readings[id])reader();else if(writing[id])writer();else ({translate:translator,plan:planner,backup:archiveDemo,mistakes:notebook,hub})[id]();
  render()
 }
 if(id==='essay'&&view==='expressions')tab=1;
 init();
 const formKey=e=>{if(e.key==='Enter'&&e.target.id==='reader-search'){e.preventDefault();e.stopPropagation();keyboard?.(e)}};
 host.addEventListener('keydown',formKey);
 return ()=>{clearInterval(interval);document.removeEventListener('keydown',handleKey);host.removeEventListener('keydown',formKey);host.onclick=null;host.oninput=null;host.onchange=null}
}

