// 桌上的工具按案件取出。输入保存在本班的物件里，翻去看原件再回来仍是你放下时的样子。
const benches={}
function machine(k,name,init,draw,ok,help,fail){benches[k]={k,name,init,draw,ok,help,fail}}
function openPuzzle(d){
 if(!g.listened[d])return talkTo(d)
 const c=caseOf(d),q=c.puzzle,kit=benches[q[0]]
 if(!g.puzzles[d])g.puzzles[d]={...kit.init(q,c),miss:0,hint:0,solved:false}
 go('puzzle',{d})
}
function testObject(d){
 const v=g.puzzles[d],c=caseOf(d),q=c.puzzle,kit=benches[q[0]]
 if(v.solved)return openWire(d)
 if(!kit.ok(v,q,c)){
  v.miss++;fx('fail')
  tell(typeof kit.fail==='function'?kit.fail(v,q,c):kit.fail,4)
  return
 }
 v.solved=true;v.at=now();fx('win');fx('press',.19)
 log('复原'+(q[0]==='jugs'&&q[4]==='rice'?'分斗量米':kit.name)+'　'+c.title,2)
 if(!v.miss)g.counts.first=(g.counts.first||0)+1
 ui.s.done=true
}
function taskRef(d,n=0){
 const k=caseOf(d).ids[n],q=F(k)
 if(g.seen[k])return inspectFact(k)
 rewindFor(q)
}
function toolPage(x=303,y=46,w=143,h=194){
 sheetOf(x,y,w,h,0xf5deb4)
 tapeOn(x+47,y-6,44);dotted(x+6,y+24,w-12,P.faint)
}
function bronzeKnob(x,y,r,t,c=0xd7975d){
 oval(x,y+2,r+1,r+1,0x110e1c);oval(x,y,r+1,r,0x39212c)
 oval(x,y,r-1,r-1,c);oval(x,y,r-3,r-3,0x422a30)
 for(let j=0;j<16;j++){
  let a=TAU*j/16
  line(x+(r-4)*sin(a),y-(r-4)*cos(a),x+(r-1)*sin(a),y-(r-1)*cos(a),0x80514a)
 }
 oval(x,y,r-4,r-4,mix(c,C.black,.21))
 line(x,y,x+(r-4)*sin(t),y-(r-4)*cos(t),0xffefbc)
 line(x+1,y,x+1+(r-4)*sin(t),y-(r-4)*cos(t),0xffefbc)
}
function lampEye(x,y,on,color=C.red,r=4){
 oval(x,y,r+1,r+1,0x0b0b19);oval(x,y,r,r,on?color:mix(color,C.base,.24))
 if(on){oval(x-1,y-1,max(0,r-3),max(1,r-3),0xffedb7);p(x+1,y-2,0xffebc4)}
 else line(x-1,y-2,x+1,y-2,mix(color,C.base,.5))
}
function numberRoll(x,y,value,hot=false,w=24){
 panel(x,y,w,25,0x0d0915,0x231323,hot?0xffb558:0xffdeb0,0x5f3844)
 box(x+2,y+2,w-4,3,hot?0xf9a54b:0xe1b17d)
 box(x+2,y+20,w-4,3,hot?0xcc6b35:0xc8976b)
 center(x,y+6,w,String(value),P.ink,1)
}
function adjust(id,x,y,w,h,txt,run,tip='',c=0x926355){
 const a=hit(id,x,y,w,h,tip||txt,()=>{run();fx('tick')})
 panel(x,y,w,h,C.black,mix(c,0xffefa2,.54),a?C.gold:c,mix(c,C.base,.7))
 center(x,y+floor((h-12)/2),w,txt,a?P.ink:C.text)
 return a
}
panels.puzzle=s=>{
 const d=s.d,c=caseOf(d),v=g.puzzles[d],q=c.puzzle,kit=benches[q[0]]
 deck(q[0]==='jugs'&&q[4]==='rice'?'分斗量米':kit.name,'第 '+zero(d)+' 户　'+c.title,0x322633)
 toolPage(295,51,155,188)
 // 左侧工作面 x32..285 y52..205
 kit.draw(v,q,c)
 if(v.solved){
  stampMark(304,58,'已核实')
  text(305,89,c.truth,135,P.ink,8)
  key('go',305,205,135,25,'到总机接线',()=>openWire(d),'red')
  deckKey('journal',35,215,108,'案卷',()=>go('journal',{d}))
  deckKey('phone',151,215,126,'再听一遍',()=>talkTo(d))
  return
 }
 type(306,60,v.hint?'提示 '+v.hint+' / 3':'电话那头',P.mark,0,v.hint===3?76:135)
 if(v.hint===3)key('coach',384,55,58,21,s.answer?'指一步':'看解法',()=>{s.answer=!s.answer},'ghost')
 const guide=v.hint===2?masterNotes[d]:v.hint?kit.help(v,q,c)[v.hint-1]:c.reply
 for(let k=0;k<3;k++){
  let n=c.ids[k],f=F(n),seen=g.seen[n]
  pencil(302,167+21*k,140,seen?f.name:ROOM[f.cam].spot,seen?'原件':'去找',()=>taskRef(d,k),'ref'+k,false,P.coffee)
 }
 deckKey('hint',31,215,72,v.hint===3?'重听':'提示',()=>{
  s.answer=false;v.hint=(v.hint+1)%4;g.hints[d]=max(g.hints[d]||0,v.hint)
 })
 deckKey('reset',107,215,68,'复位',()=>{
  let {miss,hint}=v;g.puzzles[d]={...kit.init(q,c),miss,hint,solved:false}
 })
 deckKey('go',179,215,102,'核实',()=>testObject(d),true)
 const cue=v.hint===3&&!s.answer?nextTool(v,q,c):null
 // 铅字和纸带上的字是机关部件。解法页同时印出实物上的符号，避免翻译后的字长改变孔位。
 const literal=langBook&&v.hint===3&&s.answer?originalMarks(q):''
 const shownGuide=cue?cue[1]:v.hint===3&&s.answer?solutionNote(v,q,c,guide):guide
 text(304,81,shownGuide,136,P.blue,literal?4:6,14)
 if(literal){
  box(304,141,136,19,0xe1ba92)
  centerZH(304,144,136,literal,P.mark,1)
 }
 if(cue)lampCorners(cue[0])
}
machine('teeth','黄铜检票钳',()=>({holes:[]}), (v,q,c)=>{
 const ink=0x302337
 panel(36,54,240,144,0x190f20,0x997661,0x594043,0x251321)
 for(let i=0;i<3;i++)box(48,64+i*4,203,2,0x291725)
 for(let x of [45,266])for(let y of [62,189])screwAt(x,y)
 const x=49,y=80
 let k=c.day===1?0xabc3d6:0xf5c176
 sheetOf(x,y,214,73,k,6)
 for(let i of [x,x+214])for(let j=0;j<7;j++)oval(i,y+j*10+6,2,3,0x5b4546)
 outline(x+7,y+5,200,57,P.ink)
 type(62,89,c.day===1?'七号泊位　/　领物联':'通行凭条　/　存根',P.ink)
 micro(218,93,'N.'+zero(c.day+17),P.mark)
 dotted(x+8,105,199,P.ink)
 for(let i=1;i<=7;i++){
  const dx=48+27*i-1,on=v.holes.includes(i)
  const over=hit('tooth'+i,dx-12,110,25,67,'第 '+i+' 孔',()=>{
   if(on)v.holes.splice(v.holes.indexOf(i),1)
   else v.holes.push(i)
   fx('press')
  })
  if(over)box(dx-10,109,21,26,0xffd589)
  center(dx-10,113,21,String(i),on?P.mark:P.ink)
  if(on){
   oval(dx,141,8,8,0xf7f3d6);oval(dx,140,8,8,0x291821)
   box(dx-5,143,11,11,0x452736)
  }else dotted(dx-7,134,15,P.ink)
  box(dx-7,154,14,16,0x160f1c)
  panel(dx-6,on?146:157,12,15,0x392330,0xfac477,on?0xd64124:0x90654d,0x6e3843)
  lampEye(dx,178,on)
 }
 center(36,184,238,'按票底数字打孔，再按可撤销',C.text)
},(v,q)=>[...v.holes].sort().join('')===q[1],(v,q)=>[
 '从左往右数七个孔位。不是七个都要打。','把右侧的票据或机子打开，找写过的几处缺口。','按下 '+q[1].split('').join('、')+'。只亮这些灯，再核实。'],
 (v,q)=>v.holes.length!==q[1].length?'孔的数量对不上。看看原件。':'孔打偏了。原件从左边开始数。')
machine('order','还原去路',()=>({order:[]}), (v,q,c)=>{
 const items=q[1],map=q[2]
 if(langBook)langPair(38,56,236,'按先后贴上地名','再按可撤下',C.text,C.light)
 else{type(38,56,'按先后贴上地名',C.text);right(274,56,'再按可撤下',C.light)}
 for(let i=0;i<3;i++){
  let u=40+80*i
  panel(u,82,72,54,C.black,0x967264,0x241827,0x65494d)
  const n=v.order[i]
  micro(u+6,88,zero(i+1),C.gold)
  if(i!==2)angle(u+74,108,1,C.red)
  if(n!==undefined){
   sheetOf(u+5,98,62,29,0xffdeaa,i)
   center(u+5,107,62,items[n],P.ink);tapeOn(u+20,93,22)
   if(hit('remove'+i,u,81,72,55,'撤下',()=>v.order.splice(i,1)))corners(u,82,72,54,C.gold)
  }
  let a=map[i],used=v.order.includes(a)
  let over=hit('step'+i,u,151,72,42,items[a],()=>{
   if(!used)v.order.push(a)
   else v.order.splice(v.order.indexOf(a),1)
   fx('key')
  })
  sheetOf(u+1,153,70,36,over?0xffb36d:used?0xb18c6f:0xf8e6b8,a)
  for(let k=0;k<2;k++)dotted(u+6,158+k*25,61,P.coffee)
  center(u,165,72,items[a],P.ink)
  if(used)line(u+9,176,u+63,162,P.mark)
 }
},(v,q)=>v.order.join('')==='012',(v,q,c)=>['不要按档案的顺序，找原件上发生的时刻。','先放「'+q[1][0]+'」，再想谁接手。',q[1].join('　→　')+'。'],v=>v.order.length<3?'还有空位。':'前后接不上。把纸条拿下来改换次序。')
const clockGoal=q=>mod(q[1]*60+q[2]+q[3],1440)
machine('clock','校对副钟',q=>({n:q[1]*60+q[2]}),(v,q)=>{
 const x=100,y=121
 oval(x,y+3,62,62,0x100d17)
 for(let [r,c] of [[61,0x805344],[60,0xffcc83],[58,0x6b433f],[55,0x241828],[53,0xe6b979],[50,0xf7e2b3]])oval(x,y,r,r,c)
 for(let i=0;i<60;i++){
  let a=i*TAU/60,r=i%5?45:42
  line(x+sin(a)*r,y-cos(a)*r,x+48*sin(a),y-48*cos(a),P.ink)
  if(i%5===0)center(x+34*sin(a)-9,y-6-34*cos(a),18,String(i/5||12),P.coffee)
 }
 micro(x-9,y+14,'QUAY',P.faint)
 for(let [n,r,col] of [[v.n/720,24,P.ink],[v.n/60,39,P.mark]]){
  const s=sin(n*TAU),b=cos(n*TAU)
  poly(col,x-3*b,y-3*s,x+r*s,y-r*b,x+3*b,y+3*s,x-5*s,y+5*b)
 }
 oval(x,y,4,4,P.ink);oval(x,y,2,2,0xd48a42)
 const h=floor(v.n/60),m=mod(v.n,60)
 adjust('h+',172,64,46,23,'+ 时',()=>v.n=mod(v.n+60,1440))
 adjust('m+',225,64,46,23,'+ 分',()=>v.n=mod(v.n+5,1440))
 numberRoll(172,93,zero(h),false,46);numberRoll(225,93,zero(m),false,46)
 adjust('h-',172,124,46,23,'- 时',()=>v.n=mod(v.n-60,1440))
 adjust('m-',225,124,46,23,'- 分',()=>v.n=mod(v.n-5,1440))
 type(175,159,'每格五分钟',C.light)
 center(32,190,245,'原始时刻　'+hm(60*q[1]+q[2]),C.gold)
},(v,q)=>q&&v.n===clockGoal(q),(v,q)=>['这是二十四小时制，先确定白天还是夜晚。','从 '+hm(q[1]*60+q[2])+' 开始，'+(q[3]<0?'向前拨':'往后推')+abs(q[3])+' 分钟。','校准到 '+hm(clockGoal(q))+' 再核实。'],(v,q)=>v.n%720===clockGoal(q)%720?'差十二小时。检查是上午还是下午。':'副钟与证词对不上。')
const dialNum=n=>floor(n/10)+'.'+mod(n,10)
function tunerPanel(v,target,lo,hi,off=0){
 panel(37,54,238,146,0x110c1b,0xce8755,0x784438,0x491f29)
 for(let i=0;i<48;i++)box(40+floor((i*71)%210),57+i*3,ri(1,21),1,0x6b3636)
 panel(45,64,221,67,C.black,0x462632,0x1c1727,0xd99561)
 for(let i=lo;i<=hi;i++){
  let x=54+R(202*(i-lo)/(hi-lo))
  if(i%2===0||i%5===0)box(x,76,1,i%10?i%5?4:7:i%20?9:12,i%10?0xae6d50:0xf4b878)
  if(i%20===0)micro(x-(i<1000?4:6),92,String(floor(i/10)),C.gold)
 }
 const x=54+R(202*(v.n-lo)/(hi-lo)),dy=abs(v.n-target)
 box(x,70,1,32,0xff582d);box(x-2,69,5,3,0xff8742)
 hit('tune',50,71,211,32,'拖动指针',()=>{
  let k=clamp(lo,lo+R((ui.mx-54)*(hi-lo)/202),hi)
  if(k!==v.n&&k%2===0)fx('tick')
  v.n=k
 },'slider')
 seed=v.n*31
 let t=ui.dim?0:ui.t*30
 for(let i=0;i<206;i++){
  let z=sin(i*.4-t)*7+sin(i*.22+t)*2,noise=ri(-7,7),h=R(lerp(z,noise,min(1,dy/8)))
  box(52+i,114+min(0,h),1,abs(h)+1,dy===0?0xffe6ae:0xb57263)
 }
 adjust('mhz-',46,139,37,23,'- 1',()=>v.n=max(lo,v.n-10))
 adjust('mhz+',89,139,37,23,'+ 1',()=>v.n=min(hi,v.n+10))
 adjust('tick-',46,167,37,23,'- .1',()=>v.n=max(lo,v.n-1))
 adjust('tick+',89,167,37,23,'+ .1',()=>v.n=min(hi,v.n+1))
 bronzeKnob(159,165,23,v.n*.153)
 lampEye(193,149,dy<5,C.gold);lampEye(207,149,dy<2);lampEye(221,149,!dy,C.gold)
 box(188,163,69,22,0x251827);center(188,168,69,dialNum(v.n),C.gold,2)
}
machine('radio','调频收听',q=>({n:q[2]}),(v,q)=>tunerPanel(v,q[1],880,1080),(v,q)=>v.n===q[1],(v,q)=>['左列降低频率，右列提高。先粗调，再微调。','先对准 '+floor(q[1]/10)+' 的长刻度，留意三个信号灯。','调到 '+dialNum(q[1])+'，三盏灯会一起亮。'],(v,q)=>abs(v.n-q[1])<=2?'听到人声了，再小幅调整。':'底噪很重。找台里留下的频率。')

