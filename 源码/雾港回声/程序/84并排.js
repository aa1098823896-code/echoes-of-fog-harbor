// 一块蓝呢衬底，左右两份原件。细棉线可以就地换落点。低动态和键盘也能直接按两件原件。
const pinU=j=>23+258*j,pinV=70
function thumbTack(x,y,warm=true){
 const c=warm?0xd53626:0x5582ae
 line(x,y,x+2,y-5,0x150d18);line(x+1,y-1,x+3,y-6,C.light)
 oval(x+3,y-6,5,5,0x281724);oval(x+3,y-7,4,4,c);oval(x+2,y-8,2,2,mix(c,C.white,.55))
 p(x+1,y-9,C.white);box(x+1,y-3,4,1,0x68232a)
}
function silkLine(a,b,t=0){
 const [x,y]=a,[u,v]=b,n=max(1,abs(u-x),abs(v-y))
 let prev=y,ax=x,k=min(16,abs(x-u)*.075)
 for(let i=0;i<=n;i++){
  const z=i/n,m=R(lerp(x,u,z)),r=R(lerp(y,v,z)+4*min(k,max(0,185-max(y,v)))*z*(1-z))
  line(ax,prev+2,m,r+2,0x25131e);line(ax,prev+1,m,r+1,0x8b201f);line(ax,prev,m,r,mod(floor(i/2)+t,4)?0xee442d:0xff9b56)
  prev=r;ax=m
 }
}
function threadSpool(count){
 const x=240,y=121
 oval(x,y+25,25,7,0x1a1420)
 for(let i=0;i<2;i++){
  const a=y+23-42*i
  oval(x,a,22,7,0x542428);oval(x,a-2,22,7,0xcd8042);oval(x,a-3,22,6,0xf2b766)
  oval(x,a-4,7,3,0x472433)
  if(i)break
  for(let j=0;j<38;j++){
   let k=R(2*cos(j*.5))
   oval(x,y+17-j,16+k,4,j%3?0xbd302a:0x6c1f24)
   line(x-7+k,y+19-j,x-2+k,y+18-j,j%3?0xec5630:0xfb6e49)
   box(x+12+k,y+18-j,2,2,0x811f24)
  }
 }
 center(208,50,64,count+' / 48',C.gold)
}
function dragAnchor(s){
 if(!s.pull)return null
 return [clamp(20,ui.mx,458),clamp(pinV,ui.my,pinV+115)]
}
function threadHot(s,j,id,x){
 let m=folio.get(id),[a,b,w,h]=m.rect
 const pin=()=>ui.focus==='pin'+j?[a+floor(w/2),b+floor(h/2)]:[clamp(0,R(ui.mx-x),175),clamp(0,R(ui.my-pinV),115)]
 const hot=hit('pin'+j,x,pinV,176,116,F(id).name+'　选取一处',()=>placePin(s,j,pin()),'spool',{
  start(){s.pull={j,p:pin()}},move(){},
  release(){
   const from=s.pull;s.pull=null
   let target=targetAt()
   if(!from||!['pin0','pin1'].includes(target?.id))return
   let k=Number(target.id.at(-1))
   if(k!==j)placePin(s,j,from.p)
   placePin(s,k,[clamp(0,R(ui.mx-pinU(k)),175),clamp(0,R(ui.my-pinV),115)])
  },
  cancel(){s.pull=null}
 })
 if(s.lit||ui.focus==='pin'+j)corners(x+a,pinV+b,w,h,C.gold,6)
 if(hot){
  let [u,v]=pin()
  if(ui.focus!=='pin'+j)corners(x,pinV,176,116,C.gold,4)
  if(!ui.press||ui.press.kind!=='spool')corners(x+u-5,pinV+v-5,11,11,C.white,3)
 }
}
panels.thread=s=>{
 const d=s.d,done=sewn(d),stop=done||!canSew(),seen=found(d),c=caseOf(d)
 const {ids,pins}=done?matched(d):s
 deskWood()
 chamfer(10,9,460,251,8,C.black);chamfer(11,8,458,250,8,0xb57853);chamfer(13,10,454,246,7,0x593849)
 chamfer(15,12,450,242,7,0x292337)
 box(18,15,77,28,0x8b3533);box(18,15,77,1,0xe58652)
 center(18,23,77,'对照　'+zero(d),C.white)
 const intro=registerCues[d].question
 text(105,16,intro,320,C.text,2,14)
 leaveX(435,15)
 for(let j=0;j<2;j++){
  const n=ids[j],u=pinU(j),f=F(n)
  panel(u-3,67,182,122,C.black,0xaf7756,0x423245,0x6e4f47)
  if(n==null){
   type(u+4,50,'缺一份原件',C.light)
   const list=c.ids.filter(i=>!g.seen[i])
   center(u,80,176,'回看当天动静',C.text)
   list.forEach((id,i)=>{
    const q=F(id)
    key('find'+i,u+12,100+27*i,152,23,g.mode==='hard'?'未查　第 '+(q.order+1)+' 份':'去'+ROOM[q.cam].spot,()=>taskRef(d,q.order),'charcoal')
   })
   if(d>1&&!g.folders[d])key('vouch',u+12,157,152,21,'找引路人',()=>openGuide(d),'lit')
   continue
  }
  const allow=!stop&&seen.length===3
  if(canSew()&&hit('read'+j,u,46,allow?119:176,20,'翻看原件和证词',()=>inspectFact(n)))box(u,46,allow?119:176,20,C.low)
  type(u+2,50,f.name,C.text);micro(u+tw(f.name)+7,54,hm(g.seen[n].m),C.gold)
  if(allow)key('swap'+j,u+120,45,56,20,'换一件',()=>pinNext(s,j),'charcoal')
  folio.draw(n,u,pinV)
  if(!stop)threadHot(s,j,n,u)
  const yes=done||isNeedle(s,j)
  center(u,194,176,pins[j]?yes?folio.get(n).caption:'针落在了别处':'在相应位置落针',pins[j]?yes?C.gold:C.red:C.light)
 }
 threadSpool(threadCount())
 const pts=pins.map((p,j)=>p&&[pinU(j)+p[0],pinV+p[1]])
 if(s.pull){
  const j=s.pull.j,p=s.pull.p,start=[pinU(j)+p[0],pinV+p[1]],end=dragAnchor(s)
  silkLine(start,end);thumbTack(...start)
 }else{
  if(pts[0])silkLine(pts[0],[226,125])
  if(pts[1])silkLine([254,123],pts[1])
 }
 for(let j=0;j<2;j++)if(pts[j]&&s.pull?.j!==j)thumbTack(...pts[j],done||!!isNeedle(s,j))
 dotted(24,212,432,0x8d6a58)
 if(done){
  text(25,219,sideLines[d],305,C.gold,2,14)
  key('go',339,221,117,24,canSew()?'读查号剪报':'回到住户簿',canSew()?()=>threadTest(s):back,'lit')
 }else if(s.error){
  text(25,218,s.error,318,C.text,2,14)
  const target=s.pins.every(Boolean)?indexPair(d).find(id=>!g.seen[id]):null
  if(target!=null)key('trace',350,221,106,24,'去找另一件',()=>taskRef(d,F(target).order),'lit')
  else key('check',350,221,106,24,'再对照',()=>{s.error=''},'lit')
 }else{
  key('light',22,221,68,24,s.lit?'收起提示':'照一照',stop?null:()=>{s.lit=!s.lit},'charcoal')
  key('undo',94,221,53,24,'拔针',stop?null:()=>{s.pins=[null,null];setThread(s)},'charcoal')
  text(156,218,'两边各点一下，或从一处拉到另一处。点名称读原件。',180,C.text,2,14)
  key('go',346,221,111,24,stop?'放回去':ids[1]==null?'回去找':g.folders[d]?'比对两处':'牵线查号',()=>threadTest(s),'lit')
 }
}
