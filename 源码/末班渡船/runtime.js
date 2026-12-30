// 画面和输入共享一个像素坐标系；渲染器不拥有案件、账本或日期。
let stage=document.getElementById('console'),ctx=null
const ime=document.getElementById('ime'),statusLine=document.getElementById('announce'),motionMedia=matchMedia('(prefers-reduced-motion: reduce)')
const ui={
 page:'title',inTitle:true,cam:0,playing:true,rate:1,mx:-500,my:-500,down:'',focus:'',afterglow:0,on:true,lamp:true,audio:false,notes:[],
 filter:2,dim:motionMedia.matches,inDesk:false,t:0,live:false,last:0,lastFrame:0,notice:'',expires:0,
 pg:0,tab:0,review:null,hover:'',stack:[],pick:null,input:'',field:'',fieldArea:null,locks:[],dragging:false,ask:null,anim:0
}
let imageBuffer,screenWords,mul=1,prevTick=performance.now(),ambient=0,mixing=false,rendered=null
function getContext(){
 const optical=tubeFX.create()
 if(optical){
  for(const attr of stage.attributes)optical.setAttribute(attr.name,attr.value)
  stage.replaceWith(optical);stage=optical
  stage.addEventListener('webglcontextlost',e=>{
   e.preventDefault();saveGame();document.getElementById('status').textContent='显卡连接中断，进度已保留。点击或刷新重新接入。'
   document.getElementById('status').hidden=false
   document.addEventListener('click',()=>location.reload(),{once:true})
  })
 }else{
  ctx=stage.getContext('2d',{alpha:false})
  if(ui.filter===2)ui.filter=1
 }
}

function snappedAxis(ideal,extent,span,d){
 let best=R(ideal),score=Infinity
 const edge=v=>abs(v*d-R(v*d))
 for(let k=-3;k<=3;k++){
  let x=R(ideal)+k
  if(x<0||x>max(0,extent-span))continue
  const e=max(edge(x),edge(x+span))
  const penalty=abs(x-ideal)+(e>.48?10:0)+e*.7
  if(penalty<score){score=penalty;best=x}
 }
 return best
}
function resize(){
 const d=window.devicePixelRatio||1
 mul=max(1,floor(min(innerWidth/W,innerHeight/H)*d+1e-7))
 const cw=Math.ceil(W*mul/d-1e-6),ch=Math.ceil(H*mul/d-1e-6)
 stage.style.width=cw+'px';stage.style.height=ch+'px'
 stage.style.left=stage.style.top='0px'
 const r=stage.getBoundingClientRect()
 const x=snappedAxis(r.x+scrollX,innerWidth,cw,d),y=snappedAxis(r.y+scrollY,innerHeight,ch,d)
 stage.style.left=(x-r.x-scrollX)+'px';stage.style.top=(y-r.y-scrollY)+'px'
 stage.style.touchAction=(cw>innerWidth||ch>innerHeight)?'pan-x pan-y':'none'
 const sw=max(W*mul,R((x+cw)*d)-R(x*d)),sh=max(H*mul,R((y+ch)*d)-R(y*d))
 stage.width=sw;stage.height=sh
 if(ctx){
  imageBuffer=ctx.createImageData(sw,sh)
  screenWords=new Uint32Array(imageBuffer.data.buffer)
  screenWords.fill(0xff180e09)
 }
 paint()
}
function outputStage(){
 if(tubeFX.show(stage,mul,ambient))return
 const sw=stage.width,k=mul
 for(let y=0;y<H;y++){
  const row=y*sw*k
  let n=row
  for(let x=0;x<W;x++){
   const rgb=frame[y*W+x],c=0xff000000|((rgb&255)<<16)|(rgb&0xff00)|(rgb>>16)
   for(let i=0;i<k;i++)screenWords[n++]=c
  }
  for(let j=1;j<k;j++)screenWords.copyWithin(row+j*sw,row,row+sw)
 }
 ctx.putImageData(imageBuffer,0,0)
}

function sceneTime(minute){
 let a=0,b=duration
 for(let i=0;i<23;i++){
  let m=(a+b)*.5
  if(hourAt(m)*60<minute)a=m;else b=m
 }
 return min(duration-.0001,(a+b)/2)
}
const episode=()=>ui.review||{day:g.day,min:g.min,cam:g.cam}
const FULL_PAGES=Object.values(spaces.整屏程序).flat()
function isRunning(){
 return !!(g&&ui.on&&ui.playing&&ui.page==='watch'&&!ui.pick&&!g.ended&&!g.closed&&!ui.down&&!ui.dragging&&!document.hidden&&!ui.ask)
}
function compose(){
 C.text=ui.contrast?0xffffed:0xdaf1d6
 C.mid=ui.contrast?0xa2dbc5:0x5c9c93
 C.mint=ui.contrast?0xb0ffee:0x7edabb
 zones=[];ui.hover='';ui.fieldArea=null;rendered=null
 board=frame;windowTo();ui.live=isRunning()
 ui.inDesk=!ui.inTitle&&!FULL_PAGES.includes(ui.page)&&!(ui.page==='help'&&FULL_PAGES.includes(ui.helpFrom?.page))
 if(!ui.inDesk)fullPage()
 else{
  const moment=episode(),m=moment.min,t=sceneTime(m),L=daylight(m/60)
  ui.sceneCam=moment.cam
  ambient=L.day;ui.notes=g?.notes||[]
  apartment(L,t);surroundings(t,L);cabinet()
  if(ui.on){box(...glass,C.black);programs(moment,t)}
  else darkGlass()
  objects(t,L);deskExtras(t);lightRoom(null,L,t)
  deskRegions()
 }
 if(ui.ask)drawAsk()
 const hot=ui.focus?zones.find(z=>z.id===ui.focus):targetAt()
 if(hot&&ui.focus)outline(...hot.r,0xffdd79)
 if(ui.inDesk)feedback(hot)
 else if(ui.notice&&performance.now()<ui.expires)toast()
 const cursor=!hot?'default':hot.kind==='field'?'text':hot.kind==='object'?'crosshair':hot.kind==='slider'?'ew-resize':hot.kind==='pin'?'grab':'pointer'
 if(stage.style.cursor!==cursor)stage.style.cursor=cursor
 tubeFX.expose()
}
function paint(){
 if(mixing)return
 mixing=true
 try{compose();outputStage();soundDesk()}finally{mixing=false}
}
function tick(now){
 let dt=(now-prevTick)/1000
 if(dt>=.031){
  prevTick=now
  dt=min(dt,.14)
  if(!document.hidden){
   ui.t+=dt
   if(ui.page==='sail'&&ui.t-ui.anim>10)go('ending')
   let update=false
   if(isRunning()){advancePlay(dt);update=true}
   else if(['title','sail','ending','city','work','reel','modes'].includes(ui.page)&&!ui.ask&&!ui.dim&&now-ui.lastFrame>58)update=true
   else if(ui.page==='paired'&&!ui.dim&&now-ui.lastFrame>60)update=true
   else if(ui.page==='exchange'&&ui.wheel>=0&&ui.t-ui.dialAt<.78)update=true
   else if(ui.page==='puzzle'&&['wave','light'].includes(ui.puzzle?.type))update=true
   else if(ui.page==='watch'&&ui.pick&&now-ui.lastFrame>180)update=true
   if(ui.notice&&now>=ui.expires){ui.notice='';update=true}
   if(ui.afterglow>0){ui.afterglow=max(0,ui.afterglow-dt*3);update=true}
   if(update){paint();ui.lastFrame=now}
   if(g&&ui.page!=='title'&&now-ui.last>7000&&isRunning())saveGame()
  }
 }
 requestAnimationFrame(tick)
}
function watchDensity(){
 matchMedia('(resolution: '+devicePixelRatio+'dppx)').addEventListener('change',()=>{watchDensity();resize()},{once:true})
}
async function setup(){
 await loadType();prepGlass();restorePrefs();getContext();initInput();resize()
 watchDensity();addEventListener('resize',resize)
 document.getElementById('status').hidden=true
 window.voyageReady=true;prevTick=performance.now();requestAnimationFrame(tick)
}
function failed(err){document.body.dataset.error=String(err);document.getElementById('status').textContent='载入失败　'+err;console.error(err)}

