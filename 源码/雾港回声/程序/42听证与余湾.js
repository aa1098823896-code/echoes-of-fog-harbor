// 审定本。遮掉能单独找出孩子的个人字段，钱款去向和负责的机构必须留在纸上。
const expenseRows=[
 ['代收人','柯枣',1,'领款的孩子会被认出来。'],['支付','赡养费',0,'“赡养费”是钱款去向。'],
 ['学籍号','乙 194',1,'凭学籍号就能去学校找人。'],['经手处','检修班',0,'检修班是负责拨款的部门。'],
 ['金额','十七元',0,'费用必须公开。'],['住址','堤街九号',1,'这行住址会把孩子交出去。'],
 ['领款点','公话亭',0,'领款凭证必须有领款点。'],['家电','41732',1,'只要拨这个号码，就知道谁家了。']
]
function hearingSteps(x,y){
 const red=0x793847
 for(let j=0;j<4;j++){
  let a=x+j*65
  box(a,y,19,112,0x41263a);box(a,y,13,112,red)
  for(let b of [a+1,a+6,a+11])box(b,y,2,112,0xb56653)
  for(let v of [y,y+102]){box(a-5,v,28,10,0x46283a);box(a-3,v+1,25,3,0xcb7054)}
 }
 for(let i=0;i<4;i++)beam(x-18,y+111+i*6,235+i*7,7,ink,0x714157,0x55283a,0xd97c55)
 poly(0x361c30,x-17,y,x+106,y-47,x+230,y)
 poly(0x803642,x-10,y-4,x+105,y-44,x+220,y-4)
 path(amberRoad,x-12,y-3,x+106,y-44,x+224,y-3)
 beam(x-20,y-3,256,8,ink,red,0x472534,0xe88f6e)
}
roads[10]=(a,s,t,q)=>{
 skyRoad(10,t,163,55,128,27);paving(10,148,131)
 hearingSteps(-8,33);phoneBox(s,18,14,t,true)
 mechanic(139,177,t,1,q.fix)
 serviceCase(100,182,true)
 let X=178,Y=6,w=284
 panel(X,Y,w,183,ink,0xef8454,0x834339,0x471d30)
 panel(X+8,Y+6,w-16,170,0x341835,0xffecbf,0xffdda8,0xb46742)
 box(255,12,126,6,0xd9a377);panel(261,2,114,15,ink,0xd99776,0x72414a,plum)
 for(let x of [266,368]){oval(x,9,2,2,amberRoad);p(x+1,9,ink)}
 type(198,23,'雾港公话维修费',P.mark,1)
 right(442,23,'听证副本',P.coffee)
 box(196,40,247,1,0x522133);box(196,42,247,1,0xbc6347)
 let mask=a.mask||Array(8).fill(0)
 for(let j=0;j<8;j++){
  let x=196+j%2*126,y=48+floor(j/2)*25
  let [tag,n,k]=expenseRows[j]
  type(x,y+5,tag,P.coffee)
  box(x+42,y,78,21,0xf6c58a);center(x+42,y+5,78,n,P.ink)
  if(mask[j]){
   box(x+42,y+1,78,19,0x261a2b)
   for(let d=0;d<17;d++)box(x+ri(42,104),y+ri(1,18),ri(3,12),1,0x3e2b35)
  }
  box(x+41,y+21,79,1,0xb87253)
  roadPart(s,'ink'+j,[x+41,y,80,22],mask[j]?'揭开　'+tag:'涂去　'+tag+'　'+n,()=>{let v=[...mask];v[j]=1-v[j];a.mask=v;fx('key')})
 }
 box(197,148,246,1,P.coffee)
 type(197,156,q.fix?'已隐去个人记录':'需遮去四栏',P.coffee)
 if(!q.fix&&!s.recall){
  type(272,156,mask.reduce((a,b)=>a+b)+' / 4',P.mark)
  key('confirm',339,151,101,22,'送审',()=>{
   let n=mask.findIndex((k,i)=>k!==expenseRows[i][2])
   if(n===-1)roadSolved(s)
   else roadNo(s,'柜台退回了副本。'+expenseRows[n][3])
  },'red')
 }else{
  box(351,152,84,20,0x9f352b);center(351,156,84,'已核印',cream)
 }
 explain(s,'替十二岁的小孩遮去能认出他的四项资料，保留是谁在何处、为哪件事付了多少钱。点字条涂黑，再点揭开。','遮掉代收人的姓名、学籍号、住址和家里电话。四项单位和账目都要保留。')
}
const portLinks=[[0,1],[1,2],[2,3],[0,4],[1,5],[2,6],[3,7],[4,5],[5,6],[6,7],[4,8],[5,9],[6,10],[7,11],[8,9],[9,10],[10,11]]
const portTo=(a,b)=>portLinks.some(([u,v])=>a===u&&b===v||a===v&&b===u)
const portRoute=[8,4,0,1,5,9,10,6,2,3,7,11]
function blockLamp(x,y,id,lot,on,t,active){
 const c=[0xffb345,0xa1c3fa,0xc58c81,0x9b7e9d,0xffcd7a][lot],hi=on?0xffefb2:0xae795d
 oval(x+4,y+8,22,5,0x291124)
 // 熄灯后的亭子留下底座，旧式铜座依然可以借路。
 if(lot===2||lot===3){
  box(x-9,y+3,19,6,0x361526);box(x-9,y+3,18,2,0xbc664b)
  box(x-1,y-7,2,11,ink);box(x-4,y-8,8,7,0x512234)
  oval(x,y-7,2,2,c);p(x,y-8,cream)
 }else{
  let b=lot===1?0x4766a4:0xb4312f
  box(x-9,y-16,19,26,ink);box(x-7,y-14,15,23,b);box(x-4,y-8,9,13,on?0xffb653:0x49253f)
  box(x-5,y-13,11,3,c);box(x-1,y-7,2,8,0x462039)
  if(lot===1)poly(c,x-10,y-15,x,y-22,x+10,y-15)
  if(lot===4){oval(x,y-19,2,2,0xff6330);p(x,y-20,cream)}
 }
 box(x-21,y+9,43,15,0x1c1123)
 center(x-21,y+10,43,DIST[id].area,on?C.white:0xe3b7a5)
 if(on){
  lampBloom(x,y-6,32,23,c,active?.52:.32)
  box(x-17,y+7,35,2,c)
 }
 if(active)corners(x-19,y-17,39,25,C.gold,4)
}
roads[11]=(a,s,t,q)=>{
 const path0=a.walk||[8],tail=path0.at(-1),X=n=>192+77*(n%4),Y=n=>37+54*floor(n/4)
 skyRoad(11,t,289,68,116,32);quay(t,11,289,116,194)
 for(let i=0;i<3;i++)gantry(98+i*33,87+i*6,41,120)
 for(let j=0;j<4;j++)wire(-6,3+j*11,191,52,8,ink)
 paving(11,160,74);railing(0,128,143,34)
 phoneBox(s,10,13,t,q.fix||tail===8)
 mechanic(126,181,t,-1,true)
 panel(153,5,310,181,ink,0xc07248,0x552b44,0x231424)
 panel(158,10,300,170,0x2e142f,0x8d474d,0x241529,0x683246)
 for(let i=0;i<125;i++){
  let x=ri(160,455),y=ri(12,177)
  box(x,y,ri(1,4),1,0x43263b)
 }
 for(let [from,to] of portLinks){
  let x=X(from),y=Y(from),u=X(to),v=Y(to),flow=path0.includes(from)&&path0.includes(to)&&abs(path0.indexOf(from)-path0.indexOf(to))===1
  for(let z=-2;z<=2;z++)line(x,y+z,u,v+z,0x73364a)
  for(let z=-2;z<=2;z++)line(x+z,y,u+z,v,0x73364a)
  const dx=path0.indexOf(from)>path0.indexOf(to)?-1:1
  line(x,y,u,v,flow?0xffb64f:0xaa5d4e)
  if(flow)for(let k=0;k<4;k++){
   let i=mod(t*.33*dx+k*.25,1)
   oval(lerp(x,u,i),lerp(y,v,i),1,1,0xffdf91)
  }
 }
 for(let k=0;k<12;k++){
  const i=portRoute.indexOf(k),x=X(k),y=Y(k),lot=kioskData(i)?.pick??4
  blockLamp(x,y,i,lot,path0.includes(k),t,k===tail)
  if(k===11&&!q.fix)corners(x-23,y-18,47,43,0xff7653)
  roadPart(s,'town'+k,[x-25,y-22,51,47],(path0.includes(k)?'退到':'接往')+DIST[i].area+'　'+(streetNames[lot]||'这头'),()=>{
   if(path0.includes(k)){a.walk=path0.slice(0,path0.indexOf(k)+1);fx('tick');return}
   if(!portTo(tail,k))return roadNo(s,'铜线够不着。只接横竖相邻的两个区。')
   if(k===11&&path0.length<11)return roadNo(s,'余湾是最后一站。还有些灯没亮，得先替他们接回来。')
   a.walk=path0.concat(k);fx('tick')
   if(a.walk.length===12)roadSolved(s)
  })
 }
 explain(s,'已接 '+path0.length+' / 12。从左下海岬亮灯处出发，横竖接遍每一站，最后到右下余湾。点已亮的灯退回。','从左下起，在每一竖列走到底，再向右换一列。铜座是已经空下来的亭子，蓝顶是搬上山的机芯。')
}
