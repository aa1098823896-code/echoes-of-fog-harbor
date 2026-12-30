// 开场沿用当班的证物、人物、线索、票孔、金钱和结局。将可选工具留在完整桌面。
// 首次办理、存档续接、办完后看回执，均从已有记录重建，不另存教学步骤。
function firstCaseOver(){return g?.day===1&&answered(1)}
function canGuideFirst(){
 return !!g&&normal()&&g.mode!=='hard'&&g.day===1&&!g.end&&!g.final&&!g.report&&!g.work&&!g.threat&&!answered(1)
}
function firstCallStage(){
 if(!g.seen[0])return 0
 if(!g.seen[1])return g.cam===2&&g.m>=F(1).m?2:1
 if(!g.folders[1])return 3
 if(!g.listened[1])return 4
 if(!g.puzzles[1]?.solved)return 5
 return 6
}
function enterFirst(){
 if(!canGuideFirst())return
 ui.intro=null;ui.review=null;ui.playing=false;ui.side=null;ui.quad=false;ui.on=true
 go('watch');go('firstCall',{since:ui.t})
 g.network.shortDesk=true
}
function fullStation(){
 g.network.shortDesk=false
 toWatch()
}
function firstPractice(){
 ui.drill={prior:ui.apprentice};ui.apprentice=true
 begin('normal',null,true,true)
}
// 机头，三盏走带灯。只数实际办结的案子。串线或私事提前修好录音时也如实显示。
const tapeRemaining=i=>openSecrets(i)?0:max(0,3-checked(i))
function tapeMeter(i,x,y,newLight=false){
 const done=checked(i),all=openSecrets(i),left=tapeRemaining(i)
 const col=0xffb45b
 for(let j=0;j<3;j++){
  const a=x+j*13,on=all||done>j
  oval(a,y,5,5,0x715156);oval(a,y-1,5,5,0x120e1d)
  if(on){
   oval(a,y-1,4,4,0xa84124);oval(a,y-2,3,3,col);box(a-2,y-4,3,2,0xfff7c9)
   if(newLight&&j===min(2,done-1))lampBloom(a,y-1,13,13,0xff9338,.44)
  }else{oval(a,y-1,3,3,0x533843);box(a-2,y-3,3,1,0x926253)}
 }
 const s=all?'已找回 '+recordShelf().length+'/12 段母亲的留音':done?'再办 '+left+' 案，听母亲的留音':'办完 3 案，听母亲的留音'
 type(x+39,y-7,cut(s,173),col)
}
function lineFrame(title,i,finish=false){
 deskWood()
 chamfer(11,11,462,256,7,0x140f1a)
 chamfer(8,6,463,255,7,0x110c19)
 chamfer(9,7,461,252,6,0xaa7760)
 chamfer(10,8,459,250,5,0x573b40)
 chamfer(12,10,455,246,4,0x2c2434)
 box(14,11,451,1,0x805651)
 box(16,37,447,1,0x160f1c);box(16,38,447,1,0x664955)
 for(let x of [17,462])for(let y of [17,248])screwAt(x,y)
 panel(24,15,118,19,0x171421,0xffdfa7,finish?0xffbb5b:0xe8b376,0x915042)
 center(24,18,118,title,0x421d27,1)
 tapeMeter(i,157,25,finish)
 panel(20,43,258,181,0x130e1c,0x171420,0x080814,0x896156)
 outline(23,46,252,175,0x4f3c46)
 sheetOf(288,46,169,178,0x95553b,7)
 sheetOf(285,44,171,179,0xffe7bb,1)
 for(let n=0;n<22;n++)box(286+n*8,221,4,2,0x854334)
 tapeOn(346,40,47)
}
function linePaper(s,t){
 const tail=t?cut(t,65):''
 type(296,54,cut(s,tail?143-tw(tail):148),P.mark,isSourceLang()?1:0);if(t)right(446,54,tail,P.coffee)
 dotted(295,72,150,P.faint)
}
function lineText(s,y=81,col=P.ink,len=4){
 if(langBook&&textRows(s,149,len).length>len){
  const room=({80:len===2?39:18,81:39,116:22,122:27,130:62,143:42,150:62,159:26})[y]||len*12
  return text(296,y,s,149,col,max(len,floor(room/12)),12)
 }
 text(296,y,s,149,col,len,16)
}
function punchDots(x,y,code,ink,lit=false){
 for(let i=1;i<=7;i++){
  let a=x+(i-1)*18,on=code.includes(''+i)
  if(on){oval(a,y+1,5,5,lit?0xfff3ce:0xffeac8);oval(a,y,5,5,ink);box(a-2,y-4,5,1,lit?0xffba6a:0x654144)}
  else{oval(a,y,4,4,ink);oval(a,y,3,3,lit?0x5e4650:0xe8cc92)}
 }
}
function ferryStamp(x,y,show=true){
 box(x+2,y+2,143,53,0xc78b64)
 panel(x,y,143,53,0x322839,0xe4f4dc,0x93c4e0,0x50678c)
 for(let k=0;k<6;k++)for(let a of [x,x+142])oval(a,y+7+k*8,1,2,P.coffee)
 box(x+5,y+5,133,20,0x344369)
 type(x+10,y+9,'七号泊位',0xfff5cd,0,57)
 micro(x+71,y+8,'NO.18',0xffdfa5);micro(x+104,y+13,'18:10',0xfffac6)
 dotted(x+6,y+29,131,P.blue)
 if(show)punchDots(x+17,y+40,caseOf(1).puzzle[1],0x232137)
}
function quickCapture(n){
 const f=F(n)
 if(!anytime(g.m,f)||g.cam!==f.cam){
  if(anytime(g.m,f))g.cam=f.cam
  else moment(1,f.m+.03,f.cam)
 }
 capture(f)
 ui.side=null;ui.review=null;ui.intro=null;ui.playing=false
 go('firstCall',{since:ui.t},true)
 fx('clue',.04)
}
function meetPunch(){
 const f=F(1)
 g.cam=f.cam
 if(g.m<f.m)advance(f.m+.03-g.m,'wait')
 go('firstCall',{since:ui.t},true)
 fx('tick')
}
function connectOwner(s){
 if(!g.folders[1]&&!fileIndex(1,[0,1]))return
 s.no=ROOM[0].number
 dial(s)
}
function giveStub(s,idx){
 const c=caseOf(1),q=c.puzzle
 const v=g.puzzles[1]??={...benches.teeth.init(q,c),miss:0,hint:0,solved:false}
 if(v.solved)return
 v.holes=[...q[2][idx]].map(Number)
 if(!benches.teeth.ok(v,q,c)){
  s.wrong=idx;v.miss++;fx('fail');return
 }
 s.wrong=null
 testObject(1)
}
function firstView(s,st){
 const id=st===2||st===3?1:0,q=F(id),cam=q.cam
 const dt=ui.dim?0:max(0,ui.t-(s.since??ui.t))
 // 证物在回放时仍可提取；动作只在这一小段原录像内播放，不让玩家等候。
 const film=st===0||st===2?(anytime(g.m,q)?g.m:q.m):st>=4?g.m:g.seen[id]?.m??q.m
 const tick=st>=4?min(endAt(1)-.01,film+min(10,dt)):clamp(q.start,film+min(11.5,dt),q.end-.01)
 const shot=studio.drawCamera(cam,1,tick)
 blit(shot.image,250,24,47,250,173)
 const label=feedName(cam)+'  '+hm(film)
 shadeBox(29,52,tw(label)+18,16,0x1a1222,.91)
 oval(35,60,2,2,0xff6333);type(41,54,label,0xffedc4)
 if(st===0||st===2){
  let [a,b,w,h]=shot.objects.find(z=>z.q.id===id)?.r||q.place
  const x=24+a,y=47+b,m=st===0?7:4
  const hot=hit('fact'+id,x-m,y-m,w+m*2,h+m*2,q.name,()=>quickCapture(id),'object')
  const pad=hot?1:ui.dim?3:3+R(1.2*sin(dt*4))
  corners(x-pad-1,y-pad-1,w+2*pad+2,h+2*pad+2,0x562122,7)
  corners(x-pad,y-pad,w+2*pad,h+2*pad,0xffe692,6)
  if(!hot)paperHand(x+w+22+pad,y+floor(h/2)-5,-1)
 }
 if(st===4||st===6){
  const a=st===4?'“你见过票？说说它是什么颜色。”':'“那盘录音里，有我爸的声音。”'
  const w=min(250,tw(a)+16)
  shadeBox(149-floor(w/2),192,w,21,0x140e1c,.89)
  center(24,196,250,a,0xffe9bc)
 }
}
function callLineChoice(s,k){
 const b=callBill(1,k,s.aux)
 const line=['邢岚把原带交还沈禾，保留她的号码。','请晚报匿名登出录音，寻找听过它的人。','封存录音，注销沈禾的号码。'][k]
 const when=ui.drill?'练习不会影响已有存档。':'确定后，这一案就办完了。'
 ask(caseOf(1).ways[k].text+'？',line+'\n'+callShortBill(b)+'\n'+when,()=>handleDecision(1,k,s.aux),'确认接通','再想想')
}
panels.firstCall=s=>{
 const st=firstCallStage()
 lineFrame(ui.drill?'练习 · 不存档':'接线员　小满',0)
 key('desk',377,14,79,21,st===6?'完整总机':'完整桌面',()=>{
  fullStation();if(st===6)openWire(1)
 },'charcoal')
 firstView(s,st)
 const btn=(id,txt,fn,y=185,style='red')=>key(id,296,y,149,26,txt,fn,style)
 let hint
 if(st===0){
  linePaper('老家来电','17:36')
  lineText('母亲失踪七年了。\n我却听见了她的声音。',81,P.ink,2)
  dotted(296,120,147,P.line)
  lineText('“小满，窗下有张蓝票。\n替妈找到拿票的人。”',130,P.blue,3)
  box(296,193,148,15,0xf3cd95)
  center(296,195,148,'第一案　谁的船票？',P.mark)
  hint='点窗下的蓝船票，看看上面写了什么。'
 }else if(st===1){
  linePaper('找到蓝票','01')
  ferryStamp(299,81)
  lineText('票上有四个孔。渡口的\n机器还在打这种票吗？',143,P.ink,2)
  btn('go','去渡口看打孔机',meetPunch)
  hint=(g.m<F(1).m?'快进 '+waitSpan(F(1).m)+'，':'回放录像，')+'去看傍晚六点十分的渡口。'
 }else if(st===2){
  linePaper('渡口票厅','18:10')
  ferryStamp(299,81)
  lineText('左墙的机器响了。\n它打的孔能对上吗？',150,P.ink,3)
  hint='点左墙上那台旧打孔机。'
 }else if(st===3){
  linePaper('票孔吻合','查号')
  lineText('窗下的蓝票',80,P.blue,1)
  punchDots(315,104,caseOf(1).puzzle[1],P.ink)
  lineText('渡口打孔机',116,P.blue,1)
  punchDots(315,140,caseOf(1).puzzle[1],P.ink)
  lineText('能查到领票人的号码了。',159,P.mark,1)
  btn('go','查号，打给领票人',()=>connectOwner(s))
  hint='两件物证互相印证，查号台就能找到人。'
 }else if(st===4){
  linePaper('沈禾接听',ROOM[0].number)
  lineText('查到了。蓝票是沈禾的，\n可她怕我来销号。',81,P.ink,2)
  lineText(s.bad?'机子说不出票的颜色。':'拿什么证明我见过票？',122,P.mark,1)
  btn('show0','给她看蓝船票',()=>testify(s,1,0),149,'blue')
  btn('show1','给她看打孔机',()=>testify(s,1,1),182,'blue')
  hint='听清对方的问题，选一件能回答她的证物。'
 }else if(st===5){
  linePaper('她相信你了','领物')
  lineText('选出和蓝票一样的票根。',80,P.ink,1)
  box(296,98,149,21,0x99c3d9)
  punchDots(315,108,caseOf(1).puzzle[1],0x18253c)
  for(let i=0;i<3;i++){
   const y=127+i*29,wrong=s.wrong===i
   const hot=hit('stub'+i,296,y,149,25,'第 '+(i+1)+' 张票根',()=>giveStub(s,i))
   panel(296,y,149,25,wrong?P.mark:P.coffee,0xfff1c4,hot?0xffb362:wrong?0xe4a37e:0xf4ca87,0xb07753)
   punchDots(315,y+12,caseOf(1).puzzle[2][i],P.ink)
   if(wrong)type(431,y+6,'×',P.mark)
  }
  hint=s.wrong!=null?'没对上。看实心黑点的位置，选另一张。':'蓝票其实是领物条。找对票根，才能取回失物。'
 }else{
  linePaper('领到了录音带','接线')
  lineText('卷芯刻着我家的旧号码。\n这盘带子要交给谁？',80,P.ink,2)
  for(let [i,a] of caseOf(1).ways.entries()){
   const y=119+i*32,n=callBill(1,i,s.aux).price,label=['船长送还','晚报寻人','电话局封存'][i]
   const hot=hit('route'+i,296,y,149,28,a.text,()=>callLineChoice(s,i))
   box(296,y,149,28,hot?0x262032:0x394061)
   oval(307,y+14,6,6,0x1f1122);oval(307,y+14,5,5,0xe99449);oval(307,y+14,3,3,0x5f1924)
   if(langBook)langPair(319,y+8,119,label,'+'+n+'元',0xffeed1,0xffc273)
   else{type(319,y+8,label,0xffeed1);right(438,y+8,'+'+n+'元',0xffc273)}
  }
  hint='由你决定她的录音去哪。确认接通，第一案就完成。'
 }
 if(ui.drill)key('quit',382,231,74,20,'退出练习',exitDrill,'charcoal')
 else metalIcon('config',431,230,22,20,'settings',()=>go('settings'),'设置')
 type(27,235,cut(hint,ui.drill?349:396),C.gold)
}


// 回执从 decisions 读数。重播画面绝不重复收款、记人情或补发录音。
function closedStamp(x,y){
 const red=0xad2720,w=74,h=32
 outline(x,y,w,h,red);box(x+2,y+2,w-4,h-4,red)
 const c=0xffedbd
 if(!isSourceLang())return languageStamp(x,y,w,h,c,red)
 function hbar(u,v,l){box(x+u,y+v,l,2,c)}
 function vbar(u,v,l){box(x+u,y+v,2,l,c)}
 // 三枚手刻印字，按实格画，边缘留出盖印不匀的纸纹。
 hbar(7,7,15);vbar(20,7,10);hbar(7,14,15);vbar(7,12,12);hbar(9,23,14);vbar(22,20,5)
 hbar(29,10,15);vbar(42,10,14);hbar(38,23,5)
 for(let j=0;j<20;j++)box(36+x-floor(j*j/45),y+5+j,2,1,c)
 for(let j=0;j<6;j++){box(x+29-floor(j/2),y+14+j,2,1,c);box(x+45+floor(j/2),y+14+j,2,1,c)}
 for(let j=0;j<8;j++)box(x+54-floor(j*.58),y+5+j,2,1,c)
 hbar(51,11,6)
 for(let j=0;j<8;j++)box(x+55-floor(j*.6),y+10+j,2,1,c)
 hbar(51,17,6);hbar(50,23,7)
 hbar(58,8,11);vbar(62,5,9);hbar(58,13,11);hbar(58,17,11)
 vbar(58,17,9);vbar(67,17,9);hbar(58,23,11)
 for(let j=0;j<29;j++)p(x+mod(29*j+11,w),y+mod(7*j+19,h),0xf1c59d)
}
function turnInView(s){
 const d=s.d,v=g.decisions[d],c=caseOf(d),i=district(d),a=c.ways[v.pick]
 const t=ui.dim||!s.just?3:ui.t-(s.at??=ui.t)
 const reveal=s.reveal==null?t:s.reveal==='old'?0:3
 const time=compareTime(c,v),change=studio.remnants[c.lead],r=change.rects[v.pick]
 if(!s.shots)s.shots=[-1,v.pick].map(j=>studio.drawCamera(c.lead,time.day,time.m,j).image.slice())
 lineFrame(ui.drill?'练习已完成':'第 '+zero(d)+' 案办结',i,true)
 key('detail',378,14,78,21,'回执详情',()=>{ui.history.push(['consequence',s]);go('consequence',{d,detail:true},true)},'charcoal')
 const n=clamp(0,R(250*(reveal-.28)/.68),250)
 if(n<250)blit(s.shots[0],250,24+n,47,250-n,173,n,0)
 if(n>0)blit(s.shots[1],250,24,47,n,173)
 if(n>0&&n<250){box(23+n,47,2,173,0x3b1e29);box(23+n,47,1,173,C.gold)}
 const [u,w,rw,rh]=r
 const turn=hit('visit',24,47,250,173,'重看接线前后',()=>{s.reveal=n>125?'old':'new';fx('tick')})
 if(n===250){
  const pad=ui.dim?2:2+R(sin(5*ui.t))
  corners(24+u-pad-1,47+w-pad-1,rw+2*pad+2,rh+2*pad+2,0x5a191c,7)
  corners(24+u-pad,47+w-pad,rw+2*pad,rh+2*pad,0xffe875,6)
 }
 const markOnRight=w<34&&u<125,x=markOnRight?172:29
 shadeBox(x,52,97,18,0x170f21,.92);box(x,52,3,18,C.red)
 center(x+3,55,94,n>=125?'接通后 · 看之前':'接通前 · 看之后',turn?C.gold:C.white)
 const msg=n===250?change.notes[v.pick]:n>0?'正在对照接线前后…':RNAME(c.lead)+' · 接通前的现场',rows=textRows(msg,224,4)
 const ah=rows.length*14+7,ty=w+rh>162-ah?74:215-ah
 shadeBox(31,ty,236,ah,0x170f21,.91)
 rows.forEach((a,j)=>center(32,ty+3+14*j,234,a,C.white))
 // 印章落下、钱入账和灯亮属于同一次提交。动画可直接点过。
 const offset=t<.16?-3:t<.23?2:0
 closedStamp(294,53+offset)
 right(446,56,'+'+v.paid+' 元',P.mark,75)
 right(446,73,ui.drill?'模拟到账':'已入账',P.coffee,75)
 dotted(296,91,148,P.faint)
 type(296,98,cut(a.text,149),P.mark)
 text(296,115,a.reply,149,P.ink,4,14)
 const ready=recordShelf().includes(i)
 dotted(296,174,148,P.faint)
 if(ready){
  key('shelf',295,181,151,29,'听母亲的第 '+(i+1)+' 段留音',()=>recallTape(i),'red')
 }else{
  type(296,182,cut(DIST[i].area+'　留音 '+checked(i)+' / 3',149),P.blue)
  type(296,200,cut(checked(i)===2?'领物条已送到信箱':d===1&&g.day===1?'明天，去追闻叔的冷箱。':'本区第一盏灯亮了。',149),P.mark)
 }
 key('match',24,229,91,22,'仔细对照',()=>seeChange(d),'charcoal')
 key('backHome',120,229,99,22,answered(g.day)?'再看看别处':'回到今天',toWatch,'charcoal')
 if(ui.drill){
  type(228,234,'没动正式存档',C.gold)
  key('go',320,228,136,24,'结束练习，回标题',()=>go('title'),'lit')
 }else{
  right(315,234,g.day>d?'补办成功':('余额 '+g.purse+' 元'),C.gold,91)
  key('go',322,228,134,24,answered(g.day)?'吃饭，准备交班':'接着办今天的案',()=>answered(g.day)?go('life'):go('journal',{d:g.day}),'lit')
 }
}
// 在桌面顶沿保持一条可操作的当班线。不会替玩家选证物和接线对象。
function shiftRail(){
 return ui.on&&ui.apprentice&&normal()&&g.mode!=='hard'&&!ui.inMenu&&!g.end&&!g.report&&!g.final&&!ui.ask&&!ui.capture&&ui.page==='watch'&&!ui.quad&&!ui.inspect&&(!ui.review||ui.review.day===g.day)&&(!ui.side||(g.day>1&&F(ui.side.id).link==='main'))&&(answered(g.day)||g.day>1)
}
function drawShiftRail(){
 const d=g.day,c=caseOf(d),i=district(d),act=shiftAction(d),done=answered(d),ready=recordShelf().includes(i)
 const p=act.p
 let label,verb,run=act.next,read=()=>openDuty(),point=null
 if(done){
  label='第 '+zero(d)+' 案已办结　+'+g.decisions[d].paid+' 元　看结果'
  verb='吃饭交班';run=()=>go('life');read=()=>go('consequence',{d,recap:true})
 }else if(p===0){
  label=found(d).length?'已找到 '+found(d).length+' 件　再找相关物证':shiftQuestions[d-1]
  if(g.folders[d])label='对方还需要一件证物'
  verb=act.verb
  const q=act.q
  if(q&&episode().cam===q.cam&&anytime(episode().m,q)&&!ui.side){
   point=signAt('fact'+q.id)
   if(point){
    label='在'+feedName(q.cam)+'发现物证，点画面留底'
    verb='记下物证';run=()=>capture(q)
   }
  }else if(ui.side&&F(ui.side.id).link==='main'){
   label='已记下'+F(ui.side.id).name+'，去找旁证'
  }
 }else{
  label=['','把两件证物放在一起查号','听对方提问，出示证物','按通话里的线索动手复原','决定接给谁，确认后办结'][p]
  verb=act.verb
 }
 if(point&&!ui.dragging){
  const [x,y,w,h]=point.r
  corners(x-1,y-1,w+2,h+2,0x512337,6);corners(x,y,w,h,0xffda78,5)
 }
 const goal=ready?'听留音':('留音 '+checked(i)+'/3')
 const left=hit('goal',54,0,88,18,ready?'播放母亲的录音':'每区办完三案就可以听母亲的留音',()=>ready?recallTape(i):openDuty())
 const main=hit('currentCase',142,0,198,18,done?'重看接线结果':c.title+'　'+c.words,read)
 const next=hit('shiftNext',340,0,86,18,verb,run)
 box(54,0,372,18,0x170f1d);box(55,0,370,17,0x8a5940)
 box(56,0,85,16,left?0xa4432f:0x49303b)
 for(let j=0;j<3;j++){
  let on=ready||checked(i)>j
  box(60+7*j,5,5,7,on?0xc4662f:0x281821)
  if(on)box(61+7*j,5,3,5,0xffdd84)
 }
 center(80,2,61,goal,0xffdeb0)
 box(142,0,198,16,main?0xffefc8:0xf7d599)
 center(142,2,198,cut(label,193),done?P.mark:P.ink)
 box(341,0,83,16,next?0xffe9b3:0xa42f28)
 center(341,2,83,cut(verb,80),next?P.mark:P.light)
}


// 每班的问题要在旧机壳上完整读完。案卷保留原有长句。
const shiftQuestions=[
 '蓝船票在等谁来领？','闻叔用冷箱送的到底是什么？','渡口告示比塔钟慢了多久？','第十八个乘客的声音在哪？',
 '穿制服上船的真是林鹭吗？','谁把离港的镜头剪进了电影？','无声的唱片怎么帮人找孩子？','小衣服上的名字是给谁留的？',
 '没卖出的鱼为何记了七年账？','谁用十七个空碗买了一通电话？','鸟笼旁边的第三个声音是谁？','谁替没有户口的孩子签了名？',
 '车没出过库，轮上的盐哪来的？','两张午夜的罚单，哪张先开？','祝雪删了站名，大家为何谢她？','吊桥没开，他们怎么过河的？',
 '空病房每天为什么要送两壶水？','两个床号的床单属于谁？','鸽子为什么每次都绕过戏园？','林鹭名下为什么还有一个女儿？',
 '镜子里的观众坐在哪一排？','空荡荡的舞台上是谁先拍了手？','阮叔为何要剪断最灵活的线？','画上去的门也能关住一个人吗？',
 '一千枚花不掉的硬币有何用？','船腹上的哪道刻痕最早？','吊车没动，地上的圈为何缩小？','荣姨为何每天煮四十七份饭？',
 '同一天怎么盖了四个邮戳？','漏水的包裹为什么要算足斤？','她反复拆织的围巾里有字吗？','退信送到了，车门为什么不开？',
 '谁连点了七首空白的歌？','谁从海上发出了呼叫？','收音机又坏了，为何给两次钱？','雨量仪里哪来的熟米？',
 '为什么一停水，电话就通了？','九升米如何分给同门牌的三家？','方格纸上的房子，门在哪儿？','旅社哪位客人每晚都被借走？',
 '会议无人到场，谁留下了鞋印？','速记员凭什么按空格领工资？','为何只拍到客人却看不见脸？','你在电话局究竟干了多久？',
 '盐工在退潮处画了什么路？','十九岁为什么只点十二根蜡烛？','同一碗粥为什么要热三次？','最后一个孔归谁？'
]

