(()=>{
const canvas=document.querySelector('#sea'),ctx=canvas.getContext('2d'),W=880,H=562,PI=Math.PI;
const mk=()=>document.createElement('canvas');
let night,ink,rust,paper,skin,sun,swarm=[],points=[],modes=['汉字','ASCII','点阵'],mode=0,clock=0,request=0,visible=true,lastTime=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let running=!reduce.matches,mouse={x:-900,y:-900},rings=[],last=0;
let seed=8422;
const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646;
function colors(){
 night=document.documentElement.dataset.theme==='night';
 ink=night?'#f3ecdb':'#252420';rust=night?'#ed8965':'#c55230';paper=night?'#22231f':'#f8f5ec';
}
const body='M82 241 Q89 223 125 211 C154 198 185 181 243 165 Q263 157 284 161 Q306 151 353 152 C449 153 492 194 556 213 Q582 220 606 205 Q609 206 598 221 Q596 227 614 231 C685 246 709 235 748 189 L763 198 C708 285 668 290 603 297 C513 310 473 365 336 365 Q230 363 150 311 C100 279 69 253 82 241Z';
const fluke='M742 205 C747 177 704 182 677 129 Q664 105 637 91 Q631 85 648 87 C718 95 747 115 760 159 Q793 137 843 149 C824 155 810 167 801 179 Q778 209 748 211Z';
const belly='M82 246 C143 244 176 258 207 277 Q240 305 275 289 C301 279 335 280 364 298 Q415 329 479 306 Q607 272 665 264 L713 255 L660 380 L119 384Z';
const fin='M307 294 Q322 274 364 290 Q392 306 413 335 C442 371 482 404 561 423 Q568 424 557 430 Q474 448 397 403 Q352 376 326 347 Q314 345 313 336 Q305 332 310 324 Q300 319 307 313 Q299 306 307 294Z';
function shape(){
 const s=mk();s.width=W*2;s.height=H*2;
 const c=s.getContext('2d',{willReadFrequently:true});c.scale(2,2);
 const path=(d,t)=>{c.fillStyle=t;c.fill(new Path2D(d))},line=(d,t,w)=>{c.strokeStyle=t;c.lineWidth=w;c.stroke(new Path2D(d))};
 const grey=n=>'rgb('+n+','+n+','+n+')';
 const grad=c.createLinearGradient(0,155,0,362);
 [[0,140],[.24,215],[.56,251],[.84,173],[1,220]].forEach(([x,y])=>grad.addColorStop(x,grey(y)));
 path('M259 338Q249 374 185 411Q185 425 223 418Q279 413 321 345Z',grey(218));
 for(let j=0;j<7;j++)line(`M${267+j*6} 347Q${263+j*5} 382 ${195+j*5} 415`,grey(j%2?185:70),2);
 path(body,grad);path(fluke,grey(217));
 c.save();c.clip(new Path2D(fluke));
 for(let j=0;j<14;j++)line(`M641 ${86+j*4} Q${742-j*2} ${110+j*6} 751 200 M756 195Q${788+j*2} ${140+j*4} 845 149`,grey(j%2?84:206),2);
 c.restore();c.save();c.clip(new Path2D(body));
 path(belly,grey(26));
 for(let j=0;j<16;j++)line(`M${84+j*7} ${248+j*.54}C${200+j*6} ${286+j*7} ${215+j*6} ${447-j*8} ${648+j*4} ${285-j*2}`,grey(198-j*3),3.5);
 line('M82 246 C143 244 176 258 207 277 Q240 305 275 289',grey(247),8);
 line('M83 240 C143 238 176 252 207 271 Q240 299 275 283',grey(35),4);
 line(body,grey(210),7);
 line('M230 233Q280 254 347 230 Q400 216 445 239',grey(186),8);
 for(let j=0;j<98;j++){const x=90+rand()*405,y=175+rand()*58; c.beginPath();c.fillStyle=grey(40+Math.floor(rand()*71));c.arc(x,y,1+rand()*3,0,PI*2);c.fill()}
 c.restore();
 path(fin,grey(238));c.save();c.clip(new Path2D(fin));
 for(let j=0;j<8;j++)line(`M${297+j*6} 293Q${366+j*5} ${420-j*6} 557 427`,grey(56+j*20),3.5);
 line(fin,grey(154),5);c.restore();
 const data=c.getImageData(0,0,s.width,s.height).data;
 const pitch=mode===0?9:mode===1?6:5;points=[];
 for(let y=80;y<455;y+=mode===1?9:pitch)for(let x=70;x<854;x+=pitch){
 let avg=0;
 for(let i=-2;i<=2;i+=2)for(let j=-2;j<=2;j+=2){const off=((y+i)*W*2+(x+j))*8;avg+=data[off]*data[off+3]/585225}
 const v=avg*(.76+rand()*.32);if(v<.056)continue;
 const chars=mode===0?['·','一','三','川','水','学','法','海','题','鲸']:['.',':','-','+','=','*','o','%','#','@'];
 const ch=chars[Math.min(9,Math.floor(v*10))];
 points.push({x,y,v,ch});
 }
 skin=mk();skin.width=W*2;skin.height=H*2;
 const b=skin.getContext('2d');b.scale(2,2);b.textAlign='center';b.textBaseline='middle';b.fillStyle=ink;
 b.font=mode===0?'650 9.3px "Microsoft YaHei",sans-serif':'bold 10.5px monospace';
 for(const {x,y,v,ch} of points){
 b.globalAlpha=Math.min(1,.52+v*.75);
 if(mode===2){b.beginPath();b.arc(x,y,.36+2.25*v,0,2*PI);b.fill()}else b.fillText(ch,x,y);
 }
 b.globalAlpha=1;
 for(const [r,color] of [[8.2,paper],[6,ink],[2,paper]]){b.beginPath();b.fillStyle=color;b.arc(267+(r===2?-2:0),279-(r===2?1.5:0),r,0,PI*2);b.fill()}
 b.strokeStyle=ink;b.lineWidth=1.8;b.stroke(new Path2D('M84 245Q148 240 206 277 Q235 300 259 290'));
 for(let i=0;i<9;i++){const j=i*7;b.lineWidth=1.05;b.stroke(new Path2D(`M${94+j} ${252+j*.12} Q${190+j} ${347-j*.29} ${293+j*.16} ${360-j*.75}`))}
}
function build(){
 seed=1324;colors();shape();
 sun=mk();sun.width=600;sun.height=600;const b=sun.getContext('2d');
 b.beginPath();b.arc(300,300,296,0,2*PI);b.clip();
 b.fillStyle=night?'#b75134':'#df744b';b.fillRect(0,0,600,600);
 b.fillStyle=paper;
 for(let i=0;i<75000;i++){b.globalAlpha=rand()*.4;b.fillRect(rand()*600,rand()*600,rand()*3,.5+rand()*1.8)}
 for(let y=0;y<=600;y+=5){b.globalAlpha=.08+Math.pow(y/600,4)*.67;b.fillRect(0,y,600,.5+Math.pow(y/600,3)*3)}
 swarm=[];
 for(const [x,y,rx,ry,n,angle]of [[125,120,120,57,13,-.32],[695,356,145,55,18,-.43],[121,364,91,33,7,.5]]){
 for(let j=0;j<n;j++){const a=rand()*2*PI,r=Math.sqrt(rand()),dx=rx*r*Math.cos(a),dy=ry*r*Math.sin(a);
 swarm.push({x:x+dx,y:y+dy+angle*dx*.7,l:8+rand()*26,angle:angle+rand()*.2,phase:rand()*6,color:rand()>.77?rust:ink});}}
 prepare();
}
// The same sampled glyphs form the whale, the scattered current and the chapter title.
const tracks=$$('.track'),front=$('.front'),intro=$('.interlude'),plate=$('.whale-box');
const endCanvas=$('#homecoming'),ec=endCanvas.getContext('2d'),first=tracks[0],bar=$('.bar');
const titleNode=$('#form-title'),dst={};
let w=1,h=1,dpr=1,box={},mask,atlas,grain=[],firstRange=1,heroY=0,scatter=0,raf=0,screenH=1,lastEnd=-1,ready=false,layoutTask=0;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const smooth=n=>(n=clamp(n),n*n*(3-2*n));
const phase=(n,a,b)=>smooth((n-a)/(b-a));
const lerp=(a,b,p)=>a+(b-a)*p;
const demos=[
 {id:'grade',steps:['初稿','批注','改稿'],next:'翻译训练室',notes:['写出了“着手实行”和“未得逞”。还差的 4 分，藏在第二句话里。','“只要”漏掉了一个条件。甲是自己停下的，还是被人拦住的？','补上“路人介入制止”，就能看出甲为何没有得逞。停止原因得 4 分。']},
 {id:'translate',steps:['初译','查漏','重译'],next:'知识导图',notes:['初译写出了进步来自哪里，却漏掉了后半句的意思。','漏掉了 not simply，整句就少了一层对比。把它连同原句收藏。','第二次补出“而不只是做更多练习”，两层意思就连起来了。']},
 {id:'map',steps:['搜索','定位','回查'],next:'作品索引',notes:['输入“无权代理”，从五科索引里找到对应的知识点。','展开上级目录。“无权代理”在民法第七章，与“代理权”同级。','原书第 111 页对应 PDF 第 121 页。回到导图仍保留这条分支。']}
];
demos.forEach((d,i)=>{
 d.host=tracks[i];d.wrap=$('.case',d.host);d.nav=$('.chapters',d.wrap);d.current=-1;
 d.nav.innerHTML='<div class="steps" role="group" aria-label="演示步骤">'+d.steps.map((name,j)=>'<button data-step-no="'+j+'">'+name+'</button>').join('')+'</div><button class="next-case" data-seek="'+(demos[i+1]?.id||'archive')+'"><i>'+(i===2?'Index':'Next')+'</i>'+d.next+'</button>';
 d.tabs=$$('.steps button',d.nav);d.tabs.forEach((el,j)=>el.onclick=()=>seek(d.id,j));
 d.wrap.id='case-'+d.id;d.annotation=$('.annotation',d.wrap);d.demo=$('.paper-demo',d.wrap);
 d.answers=$$('.answer>div',d.wrap);showStep(d,0);
});
function showStep(d,n){
 if(n===d.current)return;
 d.current=n;d.wrap.dataset.step=String(n);
 d.tabs.forEach((el,k)=>k===n?el.setAttribute('aria-current','step'):el.removeAttribute('aria-current'));
 d.annotation.textContent=d.notes[n];d.annotation.classList.remove('changed');
 if(running&&!reduce.matches){void d.annotation.offsetHeight;d.annotation.classList.add('changed')}
 const finished=n===2;
 d.answers.forEach((el,i)=>el.setAttribute('aria-hidden',String(i===0?finished:!finished)));
 if(d.id==='grade'){
  $('.total b',d.wrap).textContent=finished?'10':'6';
  $('.rubric span:last-child b',d.wrap).textContent=finished?'4 / 4':'0 / 4';
 }else if(d.id==='translate')$('.version',d.wrap).textContent=['初译示例','漏译定位','重译示例'][n];
 else $('.pages',d.wrap).setAttribute('aria-hidden',String(!finished));
}
function seek(id,n=0){
 const d=demos.find(a=>a.id===id);
 let y;
 if(id==='archive'){resetList();y=$('#archive').getBoundingClientRect().top+scrollY-bar.offsetHeight}
 else if(id==='morph')y=heroY+firstRange*.715;
 else if(d)y=d.start+d.duration*[.06,.5,.93][n];
 if(!Number.isFinite(y))return;
 const shortJump=Math.abs(y-scrollY)<1.95*innerHeight;
 if(id==='morph'&&!shortJump&&running&&!reduce.matches){
   window.scrollTo({top:0,behavior:'instant'});update();
   requestAnimationFrame(()=>window.scrollTo({top:y,behavior:'smooth'}));
   return;
 }
 window.scrollTo({top:y,behavior:reduce.matches||!running||!shortJump?'instant':'smooth'});
}
$$('[data-seek]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();seek(b.dataset.seek)}));
function display(el,on){
 if(el.inert===!on)return;
 el.inert=!on;
}
function resize(){
 layoutTask=0;
 const head=bar.offsetHeight;
 screenH=Math.max(300,Math.floor(innerHeight-head));
 const step=clamp(screenH*.64,285,650);
 firstRange=clamp(screenH*1.58,665,1550);
 document.documentElement.classList.add('probe');
 const natural=demos.map(d=>{
   const sample=d.annotation.cloneNode(true);
   sample.style.cssText='position:absolute;visibility:hidden;inset:auto auto 0 0;margin:0;width:'+d.annotation.offsetWidth+'px;min-height:0;height:auto;animation:none;';
   d.demo.appendChild(sample);
   const max=Math.max(...d.notes.map(text=>{sample.textContent=text;return sample.offsetHeight}));
   sample.remove();d.annotation.style.minHeight=max+'px';
   return Math.ceil(d.wrap.getBoundingClientRect().height)
 });
 const coverHeight=Math.ceil(front.getBoundingClientRect().height);
 document.documentElement.classList.remove('probe');
 demos.forEach((d,i)=>{
  const ph=Math.max(screenH,natural[i],i===0?coverHeight:0);
  const extra=ph-screenH;
  d.travel=(i===0?firstRange:0)+step*2.25;
  d.host.style.setProperty('--panel-h',ph+'px');
  d.host.style.setProperty('--travel',d.travel+'px');
  d.host.style.setProperty('--top',head-extra+'px');
  d.height=ph;
 });
 demos.forEach((d,i)=>{
  d.base=d.host.getBoundingClientRect().top+scrollY-head+d.height-screenH;
  d.start=d.base+(i===0?firstRange:0);d.duration=step*2.25;d.end=d.start+d.duration;
 });
 heroY=demos[0].base;
 front.style.transform='none';
 const frame=canvas.getBoundingClientRect(),a=plate.getBoundingClientRect(),t=titleNode.getBoundingClientRect();
 w=frame.width;h=frame.height;
 const size=Math.min(a.width/W,a.height/H);
 box={left:a.left-frame.left+(a.width-size*W)/2,top:a.top-frame.top+(a.height-size*H)/2,s:size};
 dst.x=t.left-frame.left;dst.y=t.top-frame.top+t.height/2;
 dst.fs=parseFloat(getComputedStyle(titleNode).fontSize);
 dpr=Math.min(devicePixelRatio||1,2,2450/Math.max(1,w));
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 endCanvas.width=Math.round(Math.min(1200,Math.max(750,endCanvas.offsetWidth*2)));
 endCanvas.height=Math.round(endCanvas.width*H/W);
 lastEnd=-1;ready=true;
 update();
}
function prepare(){
 const art=mk();art.width=1480;art.height=284;
 const c=art.getContext('2d',{willReadFrequently:true});
 c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';
 c.font='600 202px Georgia, "Noto Serif SC", "Songti SC", STSong, SimSun, serif';
 const phrase='AI 主观题批改';
 const widths=[164,108,35,222,222,222,222,222];
 let cursor=(art.width-widths.reduce((a,b)=>a+b,0))/2;
 [...phrase].forEach((letter,i)=>{c.fillText(letter,cursor+widths[i]/2,142);cursor+=widths[i]});
 mask=art;
 const image=c.getImageData(0,0,art.width,art.height).data;
 const targets=[];
 for(let x=0;x<art.width;x+=3)for(let y=0;y<art.height;y+=3){
  if(image[(x+y*art.width)*4+3]>110)targets.push({x:x/art.width-.5,y:(y-141)/art.width});
 }
 // Map the same characters to the stems of the title from left to right.
 const letters=[...new Set(points.map(p=>p.ch))];
 const cell=32;atlas=mk();atlas.width=cell*letters.length;atlas.height=cell*2;
 const g=atlas.getContext('2d');
 g.font=mode===1?'bold 28px monospace':'bold 27px "Microsoft YaHei", "PingFang SC",sans-serif';
 g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<2;i++)letters.forEach((ch,k)=>{
  g.fillStyle=i?rust:ink;
  if(mode===2){g.beginPath();g.arc(k*cell+16,i*cell+16,8,0,PI*2);g.fill()}
  else g.fillText(ch,k*cell+16,i*cell+17);
 });
 const sorted=points.slice().sort((a,b)=>a.x-b.x||a.y-b.y);
 grain=sorted.map((p,i)=>{
  const index=Math.floor((i+.5)/sorted.length*targets.length);
  const target=targets[index]||{x:0,y:0};const r=rand(),u=rand(),f=rand(),sh=rand();
  return {x:p.x,y:p.y,k:letters.indexOf(p.ch)*cell,tx:target.x,ty:target.y,shine:sh<.16,drift:rand(),s:.53+.83*r,
    wait:.07*rand()+.115*(1-p.x/W),p:u*6.283,dx:rand()-.5,dy:(rand()-.5),f,alpha:clamp(.36+p.v)};
 });
 lastEnd=-1;
 if(ready)update();
}
function paintWhale(c,t,p){
 c.save();c.globalAlpha=1-phase(p,0,.18);c.translate(Math.sin(t*.55)*10,Math.sin(t*.87)*6+8);
 const tail=Math.sin(t*1.35);
 for(let x=0;x<W;x+=4){
  const k=clamp((x-415)/356),dy=tail*k*k*22+Math.sin(t*1.7-x*.009)*k*5;
  c.drawImage(skin,x*2,0,8,H*2,x,dy,4.12,H);
 }
 c.restore();
}
function ocean(p,t){
 ctx.save();ctx.translate(box.left,box.top);ctx.scale(box.s,box.s);
 const gl=1-phase(p,.025,.57);
 ctx.globalAlpha=gl;
 const r=156*(1-.6*phase(p,0,.6));
 ctx.drawImage(sun,543-r,179-r+p*225,r*2,r*2);
 ctx.lineWidth=.82;ctx.strokeStyle=ink;
 for(let j=0;j<139;j++){
  const x=(j*97.01+189-t*3.3%880)%880,y=50+(j*137%396)+4*Math.sin(t+j);
  ctx.globalAlpha=gl*(.11+(j%6)*.037);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+1.6+j%8,y-.4);ctx.stroke();
 }
 ctx.globalAlpha=1;
 if(p<.18)paintWhale(ctx,t,p);
 for(const f of swarm){
  const b=f.phase+t*.7,x=f.x+Math.cos(b)*14-p*(375+f.l*5),y=f.y+Math.sin(b*1.4)*8+80*p*Math.cos(b);
  const d=Math.hypot(x-mouse.x,y-mouse.y),repel=Math.max(0,1-d/90)**2;
  ctx.save();ctx.translate(x+(x-mouse.x)*repel*2,y+(y-mouse.y)*repel*2);
  ctx.rotate(f.angle+Math.sin(b)*.12);ctx.scale(f.l/28,f.l/28);
  ctx.globalAlpha=.87*(1-phase(p,.14,.54));ctx.fillStyle=f.color;
  const flap=2.7*Math.sin(t*3+f.phase);
  ctx.beginPath();ctx.moveTo(-14,0);ctx.quadraticCurveTo(-7,-6,7,0);ctx.lineTo(14,-4+flap);ctx.lineTo(13,flap);ctx.lineTo(14,4+flap);ctx.lineTo(7,.5);ctx.quadraticCurveTo(-7,6,-14,0);ctx.fill();ctx.restore();
 }
 for(const a of rings){
  const u=(clock-a.t)/1800;if(u>1)continue;
  for(let m=1;m<3;m++){ctx.globalAlpha=gl*(1-u)*.48;ctx.strokeStyle=rust;ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(a.x,a.y,(5+110*u)/m,(4+64*u)/m,-.17,0,2*PI);ctx.stroke()}
 }
 ctx.restore();rings=rings.filter(a=>clock-a.t<1800);
}
function lettering(p,t){
 const collapse=phase(p,.762,.956),vanish=phase(p,.913,.971);
 const full=Math.min(w*(w<741?.93:.78),1060,h*1.48);
 const wide=lerp(full,dst.fs*6.53,collapse);
 const cx=lerp(w*.5,dst.x+dst.fs*3.02,collapse),cy=lerp(h*.5,dst.y,collapse);
 const tide=phase(p,0,.148)*(1-vanish),solid=phase(p,.49,.68);
 const moveX=Math.sin(t*.55)*10,moveY=Math.sin(t*.87)*6+8;
 const hx=box.left+moveX*box.s,hy=box.top+moveY*box.s;
 const rad=Math.min(w*.56,h*.5),endSize=Math.max(2.8,wide*(mode===0?.009:.006));
 ctx.globalAlpha=phase(p,.42,.63)*(1-phase(p,.75,.87));
 const diameter=wide*.184;
 ctx.drawImage(sun,cx+wide*.277,cy-wide*.162,diameter,diameter);
 ctx.globalAlpha=1;
 for(const z of grain){
  const amount=phase(p,z.wait*.72,.56+z.wait*.65);
  const sweep=Math.sin(PI*amount),u=amount*amount*(3-2*amount);
  const mid=w*.49+z.dx*w*.94;
  const flow=Math.sin(z.dx*6+p*5.2+z.f*.92)*rad*.37;
  const my=h*.47+flow+z.dy*Math.min(h*.54,w*.72);
  const x=lerp(hx+box.s*z.x,cx+z.tx*wide,u)+sweep*(mid-lerp(hx+box.s*z.x,cx+z.tx*wide,.5))*.9;
  const y=lerp(hy+z.y*box.s,cy+z.ty*wide,u)+sweep*(my-lerp(hy+z.y*box.s,cy+z.ty*wide,.5))*.9;
  const s=lerp(box.s*(mode===0?10.7:7.7),endSize,u)+sweep*(w<741?6:9)*z.s;
  const a=lerp(z.alpha,.91,u)*(1-sweep*(.12+.68*z.f))*(1-.68*solid);
  ctx.globalAlpha=clamp(a*tide);
  ctx.drawImage(atlas,z.k,z.shine&&p<.58+z.drift*.095?32:0,32,32,x-s/2,y-s/2,s,s);
 }
 const under=solid*(.94+.06*collapse);
 ctx.globalAlpha=under*(1-vanish);
 if(under)ctx.drawImage(mask,cx-wide*.5,cy-wide*141/1480,wide,wide*284/1480);
 ctx.globalAlpha=1;
}
function draw(){
 if(!ready)return;
 const t=clock*.001;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const p=scatter;
 if(p<.58)ocean(p,t);
 if(p>.001&&p<.988)lettering(p,t);
}
function returning(){
 const r=endCanvas.getBoundingClientRect();
 if(r.top>innerHeight||r.bottom<0)return;
 const fromBottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 let p=(!running||reduce.matches||fromBottom)?1:phase((innerHeight-r.top)/Math.max(1,r.height),.05,1.05);
 p=Math.round(p*150)/150;if(p===lastEnd)return;lastEnd=p;
 ec.setTransform(endCanvas.width/W,0,0,endCanvas.height/H,0,0);
 ec.clearRect(0,0,W,H);ec.globalAlpha=p;
 ec.drawImage(sun,398,35,297,297);
 if(p<1)for(const z of grain){
  const a=1-phase(p,.77,.99);
  const x=z.x+z.dx*710*(1-p),y=z.y+(1-p)*(z.dy*440+65*Math.sin(z.p));
  ec.globalAlpha=clamp(a*(.48+p*.55));
  ec.drawImage(atlas,z.k,z.shine&&p<.8?32:0,32,32,x-7,y-7,14,14);
 }
 ec.globalAlpha=phase(p,.72,1);ec.drawImage(skin,0,8,W,H);ec.globalAlpha=1;
}
function update(){
 raf=0;
 if(!ready)return;
 const y=scrollY,progress=clamp((y-heroY)/firstRange);
 document.documentElement.style.setProperty('--read',clamp(y/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
 const motion=running&&!reduce.matches;
 const p=motion?progress:progress<.42?0:progress<.8?.72:1;
 const startFade=phase(p,.018,.23),stage=phase(p,.883,.99);
 front.style.opacity=1-startFade;front.style.transform='translateY('+(-42*startFade)+'px)';
 display(front,p<.21);display(intro,p>.52&&p<.825);intro.style.opacity=(phase(p,.44,.64)*(1-phase(p,.765,.88)));
 const firstDemo=demos[0].wrap;
 firstDemo.style.opacity=stage;display(firstDemo,p>.845);
 titleNode.style.opacity=phase(p,.934,.987);
 for(const d of demos){
  const t=clamp((y-d.start)/d.duration);
  const step=t<.295?0:t<.715?1:2;
  showStep(d,step);
  d.nav.style.setProperty('--progress',.05+.95*t);
  d.demo.style.setProperty('--coverage',100*(motion?phase(t,.295,.485):step>0?1:0)+'%');
  const rise=motion?(1-phase(y,d.base-.66*screenH,d.base))*26:0;
  d.demo.style.setProperty('--lift',(d===demos[0]?32*(1-stage):rise)+'px');
 }
 const old=scatter;scatter=p;
 visible=!$('#detail').open&&p<.986;
 if(old!==p||p<.986)draw();
 returning();start();
}
function queue(){if(!raf)raf=requestAnimationFrame(update)}
function tick(now){
 if(!running||!visible||scatter>.018||document.hidden){request=0;return}
 if(!lastTime||now-lastTime>32){clock+=Math.min(80,now-lastTime);lastTime=now;draw()}
 request=requestAnimationFrame(tick);
}
function start(){if(!request&&running&&visible&&scatter<=.018&&!document.hidden){lastTime=performance.now();request=requestAnimationFrame(tick)}}
function controls(){
 const btn=$('#play'),label=running?'暂停动画':'播放动画';
 btn.innerHTML=icon(running?'pause':'triangle');btn.title=label;btn.setAttribute('aria-label',label);document.documentElement.classList.toggle('still',!running);queue();
}
$('#play').onclick=()=>{running=!running;controls()};
$('#type').onclick=()=>{mode=(mode+1)%3;$('#type span').textContent=modes[mode];build()};
$('#theme').addEventListener('click',build);
reduce.addEventListener('change',()=>{running=!reduce.matches;controls()});
function react(e){
 if(!running||scatter>.04||modal.open)return;
 const r=plate.getBoundingClientRect();
 const x=(e.clientX-r.left-(r.width-W*box.s)/2)/box.s,y=(e.clientY-r.top-(r.height-H*box.s)/2)/box.s;
 if(x<0||x>W||y<0||y>H){mouse.x=-900;return}
 mouse={x,y};
 if(e.type==='pointerdown'||clock-last>320){rings.push({...mouse,t:clock});last=clock}
}
addEventListener('pointermove',react,{passive:true});addEventListener('pointerdown',react,{passive:true});
addEventListener('scroll',queue,{passive:true});document.addEventListener('visibilitychange',queue);
new MutationObserver(queue).observe(modal,{attributes:true,attributeFilter:['open']});
let wasWidth=innerWidth,wasHeight=innerHeight;
function relayout(){
 if(layoutTask)cancelAnimationFrame(layoutTask);
 layoutTask=requestAnimationFrame(resize);
}
addEventListener('resize',()=>{
 if(wasWidth===innerWidth&&innerWidth<740&&Math.abs(innerHeight-wasHeight)<140){queue();return}
 wasWidth=innerWidth;wasHeight=innerHeight;relayout();
});
new ResizeObserver(queue).observe($('#archive'));
build();controls();resize();document.fonts.ready.then(relayout);
})();
