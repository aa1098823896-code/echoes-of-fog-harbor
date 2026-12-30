// 单一主循环。抽屉与纸页停表，只有现场消耗游戏时间。
const views={title:titlePage,...panels}
if(Object.keys(sunsets).some(id=>!fadeReel[id]))throw Error('尾画不全')
if(sleeperCalls.length!==12||sleeperCalls.some(v=>!intFit(0,v[1],2)||v[2].length!==3||v[3].length!==3)||borrowed.length!==12||Object.keys(handCraft).length!==12||otherSide.length!==48)throw Error('回线登记不全')
if(pocket.count()!==144||ROOM.some((r,c)=>detailsOf(c).length!==3||detailsOf(c).some((q,k)=>!pocket.has(c,k))))throw Error('速写本缺页')
if(oldScenes.count()!==12||fieldRecord.length!==DIST.length||fieldRecord.some(([name,,lines],i)=>name!==DIST[i].area||lines.length!==4))throw Error('街区留音不完整')
if(roads.length!==12||roads.includes(undefined)||streetSeries.length!==roads.length)throw Error('公话街景不完整')
if(partyLines.length!==CASES.length||partyLines.some((q,i)=>q.length!==3||q[2].length!==3||q[0][0]===q[1][0]||!sortedPorts(CASES[i]).every(n=>pathFor(CASES[i],n)<0?inviteKind(i+1,n)>=0:inviteKind(i+1,n)===-1)))throw Error('总机旁线登记缺失')
function running(){return !!(g&&!g.end&&ui.page==='watch'&&ui.on&&ui.playing&&!ui.ask&&!ui.side&&!ui.down&&!document.hidden)}
function compose(){
 langCuts.clear();langHelp=null;langHelpAreas.length=0
 P.ink=ui.contrast?0x150e19:0x332637;P.coffee=ui.contrast?0x482829:0x79534b;P.mark=ui.contrast?0x981b15:0xb32924
 C.light=ui.contrast?0xfff1c9:0xc3b2aa;C.text=ui.contrast?0xfffcf3:0xf3e3c9
 board=frame;windowTo();zones=[];shown=null;ui.hover='';ui.hint='';ui.subtitle='';ui.field=null
 ui.live=running();ui.inDesk=ui.page==='watch'
 if(!ui.inDesk){box(0,0,480,270,C.black);views[ui.page](ui.s)}
 else deskPage()
 if(ui.ask){ui.inDesk=false;confirmCard()}
 lessonHere=onboarding()
 if(lessonHere)trainingCard()
 if(shiftRail())drawShiftRail()
 const current=ui.focus?zones.find(z=>z.id===ui.focus):targetAt()
 if(current&&ui.focus)corners(...current.r,0xff9d3f,4)
 ui.hover=current?.id||''
 if(ui.inDesk&&ui.page==='watch')displayStrip(current)
 else notePanel()
 const pointer=!current?'default':current.kind==='field'?'text':current.kind==='object'?'crosshair':current.kind==='slider'?'ew-resize':current.kind==='wire'||current.kind==='spool'?'grab':'pointer'
 if(stage.style.cursor!==pointer)stage.style.cursor=pointer
 if(langBook)showLangHelp()
 tubeFX.expose()
}
function paint(){
 if(mixing||!screenWords&&!tubeFX.supported)return
 mixing=true
 try{compose();outputStage();soundDesk()}finally{mixing=false}
}
// 时间戳先各自取整到微秒再相减，各帧时长相加仍是首尾之差。
// 半速与消耗率最多再用四位小数。消去浮点尾差，整分报时与磁带停点不因刷新率相差一帧。
function clockSum(value,delta){return R((value+delta)*1e10)/1e10}
// 每次浏览器刷新都可绘制。剧情与动作只用经过的秒数，换屏和可变刷新率无需重置档位。
const animatedPages=new Set(['title','carriage','departures','attic','reveal','borrow','covering','roll','interlude','reverse','wall','last','phone','road','morning','newsstand','city','life','lens','watch','clamp','district','atlas','radio','wire','ending','reelArt','work','puzzle','firstCall','consequence'])
function animatedPage(){
 if(ui.ask)return false
 const {page,s}=ui
 // 胶片和速写有自己的片号。仅在原画换张时刷新，保留单张时长和声音落点。
 if(page==='corner'||page==='sketchBook')return s.last!=null&&s.n==null&&!s.photo&&(!ui.dim||s.animate)&&sketchFrame(s)!==s.last
 if(page==='dayFilm')return s.displayed!=null&&s.move&&!ui.down&&filmFrame(s)!==s.displayed
 if(page==='negativeStory')return s.move&&!ui.down&&scanTime(s)!==s.displayed
 return !ui.dim&&animatedPages.has(page)
}
function tick(now){
 // 输入或恢复前台时可能刚重置过时间，此时不能倒拨。保留原有长卡顿保护。
 if(now>prevTick){
  const dt=min(180000,R(now*1000)-R(prevTick*1000))/1e6
  prevTick=now
  if(!document.hidden){
   const live=running()
   ui.t=clockSum(ui.t,dt)
   if(g&&!ui.inMenu&&!g.end&&ui.on&&(live||ui.t-(ui.inputAt||0)<120))g.real=clockSum(g.real||0,dt)
   let change=false
   if(ui.page==='archiveTape'&&ui.s.play)change=rollTape(ui.s,dt)
   else if(live){playTime(dt);change=true}
   else change=animatedPage()
   if(ui.page==='roll'&&ui.t-ui.turn>13){go('ending',{page:1},true);change=true}
   if(ui.note&&now>ui.until){ui.note='';change=true}
   if(change){paint();ui.frameAt=now}
   if(g&&ui.page==='watch'&&now-ui.last>13000&&running())save()
  }
 }
 requestAnimationFrame(tick)
}
function watchDensity(){
 matchMedia('(resolution: '+devicePixelRatio+'dppx)').addEventListener('change',()=>{watchDensity();resize()},{once:true})
}
function failed(err){
 console.error(err)
 document.body.dataset.error=String(err)
 document.getElementById('status').hidden=false
 document.getElementById('status').textContent='接线中断，请重新打开。'+String(err)
}
async function startEcho(){
 await loadType();restorePrefs();restoreLanguage();getContext();input();resize()
 watchDensity();addEventListener('resize',resize)
 document.getElementById('status').hidden=true
 window.echoReady=true;prevTick=performance.now();requestAnimationFrame(tick)
}
startEcho().catch(failed)

