'use strict';
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const glyphs={
moon:'M21 14a9.5 9.5 0 0 1-11-11 9.5 9.5 0 1 0 11 11Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4',
pause:'M9 5v14m6-14v14',type:'M3 7V4h18v3M12 4v16M8 20h8',

download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
grid:'M4 3h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM15 3h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 14h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z',
triangle:'M7 5Q7 3 9 4l11 7q1.5 1 0 2L9 20q-2 1-2-1Z',
play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM10 8.5l5.5 3.5-5.5 3.5Z',
pointer:'M8 8l13 5-5.3 2L14 21 8 8ZM5 5 3 3m6 1V1M4 9H1m12-4 2-2M5 13l-2 2',
spark:'M10 3c-1.2 6-2 7-8 8.5 6 1.5 7 2.5 8 8.5 1.3-6 2-7 8-8.5C12 10 11.2 9 10 3Zm9-1v5m-2.5-2.5h5M19 16v5m-2.5-2.5h5',
language:'M2 5h12M8 2v3M12 5Q10 13 3 16M5 9q2 4 6 6M12 21l5-12 5 12m-8-4h6',
network:'M10 3h4q1 0 1 1v3q0 1-1 1h-4q-1 0-1-1V4q0-1 1-1ZM12 8v4m-8 4v-3q0-1 1-1h14q1 0 1 1v3m-8-4v4M2 16h4v5H2Zm8 0h4v5h-4Zm8 0h4v5h-4Z',
search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5',
close:'M6 6 18 18M18 6 6 18',menu:'M3 5h18M3 12h18M3 19h18',plus:'M5 12h14M12 5v14',
check:'M8 12l3 3 6-7m5 4a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z',
scan:'M3 8V5q0-2 2-2h3M16 3h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3M2 12h20M8 8h8M8 16h8',
book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
layers:'m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5',
timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 2h4m-2 4V2m0 12 3-4m4-1 2-2',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M7 3v4m10-4v4m-9 8 3 3 5-5',
split:'M6 4v16M18 4v16M3 7l3-3 3 3M15 17l3 3 3-3',
pen:'M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1ZM14 6l4 4M13 21h8',
mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0Zm-4 6a7 7 0 0 0 14 0m-7 7v4',
link:'M10 14l4-4M8 10l-4 4q-3 3 0 6t6 0l4-4m2-2 4-4q3-3 0-6t-6 0l-4 4',
mail:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 6l9 7 9-7',
archive:'M3 3h18v5H3ZM5 8v13h14V8m-9 5h4',
code:'m7 6-5 6 5 6m10-12 5 6-5 6M14 4l-4 16'
};
const svg=id=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="${id==='triangle'?'currentColor':'none'}" stroke="currentColor" stroke-width="${id==='triangle'?0:1.6}" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[id]}"/></svg>`;
const icon=(id,cls='')=>`<i class="${cls}">${svg(id)}</i>`;
$$('[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));

const nav=$('#nav'),menu=$('#menu');
function showMenu(on){
 nav.classList.toggle('open',on);
 menu.setAttribute('aria-expanded',on);
 menu.setAttribute('aria-label',on?'收起导航':'展开导航');
 menu.innerHTML=icon(on?'close':'menu');
}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!event.composedPath().includes(menu)&&nav.classList.contains('open'))showMenu(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}});
const anchors=$$('a',nav);
function activeSection(){
 const y=scrollY+innerHeight*.3;
 let current=y>=$('#archive').offsetTop?2:y>=$('#overview').offsetTop?0:(scrollY>innerHeight*.38?1:-1);
 if(y>=$('#about').offsetTop||scrollY+innerHeight>=document.documentElement.scrollHeight-4)current=3;
 anchors.forEach((a,i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',activeSection,{passive:true});
addEventListener('resize',activeSection);


const theme=$('#theme'),root=document.documentElement;
function setTheme(n){root.dataset.theme=n?'night':'day';theme.innerHTML=icon(n?'sun':'moon');theme.title=n?'切换浅色主题':'切换深色主题';theme.setAttribute('aria-label',theme.title)}
setTheme(root.dataset.theme==='night');
theme.onclick=()=>{setTheme(root.dataset.theme!=='night');try{localStorage.setItem('yy-theme',root.dataset.theme)}catch{}};
const modal=$('#detail'),work=$('#work'),screenBox=$('#screen'),story=$('#story');
const esc=x=>String(x??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const captions={
 grade:'分解评分点，批量核对作答，标记二刷',
 translate:'定位漏译，回到原句重译并对照两次答案',
 map:'按关键词展开章节，同时查看原书和 PDF 页码',
 hub:'在一个网页集中打开题库，保留各站进度',
 scan:'识别扫描题册，重号题按章节匹配答案',
 recall:'对照原文逐项勾选，让漏背的内容一目了然',
 base:'按学科和资料筛选题目，回练薄弱章节',
 civil:'对照母题和变式，找出改变答案的事实',
 past:'在整卷计时和分题型训练之间切换',
 two:'分开基础题与提高题，按专题开启新一轮',
 history:'连续练习选择题，导出带解析的错题',
 juris:'把母题、考点和衍生题放在一起辨析',
 daily:'整理多位老师的题册，核对缺号和漏答',
 dailycrim:'带着章节和题型筛选条件进入错题复习',
 models:'按命题方式串起解题方法、练习与真题',
 politics:'做完原题后回到材料，核对每个选项的依据',
 bagua:'成对比较事实变化，检验罪名判断',
 criminal:'分别默写罪名定义和构成要件，再逐项核对',
 repeat:'先口头复述，再展开提纲检查条件和例外',
 long:'按小问练习论证，对照材料检查漏点',
 mind:'在原图上补写笔记，记录背诵进度',
 mistakes:'把作答记录整理成带解析和复习重点的错题卡',
 contract:'按条文编号互查法条和复习笔记',
 library:'转换扫描资料，搜索片段并定位原页',
 visual:'画出多方合同关系，追踪当事人角色变化',
 lookup:'按主观要件、数额和竞合等专题检索',
 case:'拆开案情和裁判说理，遮住结论练习复述',
 historynotes:'核对重复原稿，整理成可自学的逐课讲义',
 lecture:'校订逐字稿，再按专题串联不同课次',
 essay:'拆解 17 篇范文，逐句看换词的理由，再动笔仿写',
 mail:'分任务练习书信，对照原文逐段默写',
 phrases:'归并同义逻辑表达，保留真题例句和出处',
 templates:'把作文模板拆成短句，按中文提示默写',
 vocab:'将手写词条放回阅读文章，结合语境自测',
 plan:'用固定标识关联表格和 Notion 的打卡任务',
 backup:'分开归档程序、学习数据与运行环境'
};
if(projects.some(p=>!captions[p.id]))throw Error('缺少项目简介');


const filters=$('.filters'),results=$('#results'),search=$('#search');
let group=0,expanded=false,project,depart,prior,navStack=[];
filters.innerHTML=groups.map((g,i)=>`<button data-f="${i}">${g} <small>${projects.filter(p=>i===0||p.g===i).length}</small></button>`).join('');
const list=()=>{
 const words=search.value.trim().toLowerCase().split(/\s+/);
 const matches=projects.filter(p=>(!group||p.g===group)&&words.every(w=>[...Object.values(p),captions[p.id]].join(' ').toLowerCase().includes(w)));
 $$('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',group===i));
 $('.count').textContent=matches.length;$('#status').textContent=matches.length+' 项作品';
 const part=!expanded&&!group&&!search.value&&matches.length>8;
 results.innerHTML=matches.slice(0,part?8:matches.length).map(p=>`<button class="item" data-open="${p.id}"><strong>${p.title}</strong><em class="outline">${captions[p.id]}</em><em class="field">${groups[p.g]}</em><small>${p.stat}</small><span>${icon('play')}试用</span></button>`).join('')||'<div class="empty">未找到相关项目。<button id="clear">清除筛选</button></div>';
 $('.more').innerHTML=part||expanded&&!group&&!search.value?`<button id="more">${part?'展开其余 28 项':'收起作品'}</button>`:'';
 activeSection();
};
filters.onclick=e=>{const t=e.target.closest('[data-f]');if(t){expanded=false;group=+t.dataset.f;list()}};
search.oninput=()=>{expanded=false;list()};
function resetList(){group=0;expanded=true;search.value='';list()}
$$('a[href="#archive"]').forEach(a=>a.onclick=resetList);
function showLive(live){
 work.hidden=!live;story.hidden=live;
 $('#live').setAttribute('aria-pressed',live);$('#why').setAttribute('aria-pressed',!live);
 screenBox.scrollTop=0;
}
function openDetails(id,view){
 const p=projects.find(v=>v.id===id);if(!p)return;
 if(!modal.open){prior=document.activeElement;modal.showModal()}else if(depart)depart();
 project=p;$('#dt').textContent=p.title;
 story.innerHTML=`<div class="kicker"><u></u>${groups[p.g]}　/　${p.stat}</div><h2>${p.title}</h2><h3>为什么做</h3><p>${p.issue}</p><h3>设计取舍</h3><p>${p.design}</p><p>${p.iteration}</p><h3>原项目记录</h3><p>${p.result}</p><p>${p.stack}</p><div class="line"><button class="primary" id="again">回到项目体验</button></div>`;
 showLive(view!=='design');$('#again').onclick=()=>showLive(true);work.replaceChildren();depart=null;
 if(['map','grade'].includes(id)){
  const frame=document.createElement('iframe');frame.title=p.title;
  frame.srcdoc=originals[id];work.append(frame);
  frame.onload=()=>frame.contentDocument?.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!frame.contentDocument.querySelector('dialog[open],.mm-large'))closeDemo()});
 }else depart=startDemo(p,work,view);
 $('.close span').textContent=navStack.length?'返回项目':'作品集';
}
function closeDemo(){if(navStack.length){openDetails(navStack.pop());return}modal.close()}
modal.oncancel=e=>{e.preventDefault();closeDemo()};
modal.onclose=()=>{depart?.();depart=null;work.replaceChildren();prior?.focus({preventScroll:true});navStack=[]};
$('#live').onclick=()=>showLive(true);$('#why').onclick=()=>showLive(false);$('.close').onclick=closeDemo;
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-open]');
 if(btn){if(modal.open)navStack.push(project.id);openDetails(btn.dataset.open)}
 if(e.target.closest('#clear')){resetList();search.focus()}
 if(e.target.closest('#more')){expanded=!expanded;list();if(!expanded)$('#archive').scrollIntoView();else $$('.item')[8].focus({preventScroll:true})}
});
list();


const shared=new URLSearchParams(location.search);
const entry=projects.find(p=>p.id===shared.get('project'));
if(location.hash==='#archive'||entry)resetList();
if(entry)openDetails(entry.id,shared.get('view'));
const sourceNote=$('#evidence-note');
$('a[href="#evidence-note"]').addEventListener('click',()=>{sourceNote.open=true});
window.addEventListener('hashchange',()=>{if(location.hash==='#evidence-note')sourceNote.open=true});
