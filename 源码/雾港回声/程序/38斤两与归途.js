function streetCrate(x,y,w,h,c=0x995038){
 panel(x,y,w,h,0x23172c,0xdb8150,c,0x573244)
 for(let i=0;i<3;i++){let b=y+6+7*i;if(b<y+h-3)box(x+2,b,w-4,2,0x4e2936)}
 for(let u of [x+3,x+w-9]){
  box(u,y+1,6,h-2,0x813d31);box(u,y+1,4,h-2,0xbd6745)
  for(let v of [y+4,y+h-6]){box(u+1,v,2,2,plum);p(u+1,v,cream)}
 }
}
function fishStall(x,y,t){
 for(let j=0;j<2;j++){
  let a=x+j*30,b=y+j%2*8
  let c=j?0xdc6947:0x7391ae
  line(a,y-48,a,b-6,ink)
  poly(ink,a-7,b-15,a+6,b-15,a+1,b-8,a+7,b+1,a+5,b+20,a-2,b+27,a-8,b+14,a-6,b,a-2,b-10)
  poly(c,a-5,b-14,a+5,b-14,a,b-9,a+6,b+2,a+4,b+19,a-2,b+25,a-6,b+14,a-5,b)
  box(a-5,b+5,3,10,0xffd5a6);oval(a+1,b+17,2,2,cream);p(a+1,b+18,plum)
  for(let i=0;i<6;i++)box(a+ri(-4,1),b+ri(0,14),2,1,0xdea473)
 }
}
const tinPiece=()=>((g.decisions[9]?.pick??1)*3+4)%8
function balanceNumber(list){
 const a=tinPiece(),v=list.reduce((n,k)=>n+(k===a?9:10),0)
 return v
}
function weighAt(s,a){
 const A=a.bins||[]
 const l=A.map((k,j)=>k===1?j:-1).filter(i=>i>=0),r=A.map((k,j)=>k===2?j:-1).filter(i=>i>=0)
 if(l.length!==r.length||!l.length)return roadNo(s,'两盘放一样多的代币。一次最多三枚，空盘没法比较。')
 const diff=Math.sign(balanceNumber(l)-balanceNumber(r))
 const tag=xs=>xs.map(k=>k+1).join('')
 const msg=tag(l)+(diff>0?' 重于 ':diff<0?' 轻于 ':' 等于 ')+tag(r)
 a.delta=diff;a.done=(a.done||[]).concat(msg)
 roadYes(s,msg+'。'+(a.done.length===2?'两次用完。点“指认”后，选最轻的那枚。':'还有一次。拿下刚才的代币，试试两枚比较。'))
}
function brassScale(s,a,x,y,t,done){
 const [red,steel,sun]=[0xca342b,0x3f465d,0xffc564],f=a.delta||0
 box(x-6,y-27,13,84,ink);box(x-4,y-27,8,84,0x9c5737);box(x-3,y-23,3,74,0xef9656)
 chamfer(x-27,y+49,54,9,3,plum);box(x-21,y+45,42,7,0xa25539)
 panel(x-17,y+27,35,23,ink,amberRoad,0x653941,plum);micro(x-10,y+36,'1947',cream)
 oval(x,y-16,18,14,ink);oval(x,y-16,16,12,puttyRoad)
 for(let i=-3;i<=3;i++)box(x+i*4,y-24+R(i*i/3),1,4,wood)
 box(x-13,y-16,26,1,0xbc6a4e);line(x,y-7,x+10*f,y-22,red)
 for(let i=0;i<7;i++)line(x-87,y+f*8-3+i,x+87,y-f*8-3+i,[ink,0xbd6941,sun,0xe9924b,0x964934,0x563141,ink][i])
 oval(x,y,6,6,ink);oval(x,y,4,4,sun);p(x,y,plum)
 for(let j=0;j<2;j++){
  const d=j*2-1,u=x+d*83,v=y-8*f*d,level=v+35
  oval(u,v,3,3,sun)
  for(let b of [-31,31])line(u,v+1,u+b,level,amberRoad)
  poly(ink,u-34,level,u+34,level,u+22,level+12,u-22,level+12)
  poly(0xb06640,u-31,level+2,u+31,level+2,u+22,level+10,u-22,level+10)
  oval(u,level,34,4,0x39202e);oval(u,level-1,31,3,sun)
  const n=(a.bins||[]).map((k,i)=>k===j+1?i:-1).filter(i=>i>=0)
  n.forEach((v,i)=>{
   let b=u+18*i-9*(n.length-1)
   brassCoin(b,level-8,sun,8);micro(b-1,level-11,String(v+1),0x5d2d2a)
  })
 }
}
roads[2]=(a,s,t,q)=>{
 skyRoad(2,t,267,64,115);paving(2,141,201)
 for(let x of [2,111,212,325]){box(x,0,7,174,ink);box(x+1,0,3,158,wood)}
 for(let j=0;j<18;j++){
  let x=-17+j*21,c=j%2?0xae3034:0xf9c37e
  box(x,-1,21,32,ink);box(x+1,1,19,30,c);oval(x+10,30,10,6,c);box(x+2,30,16,1,0xa2453c)
 }
 wire(0,31,336,35,10,plum)
 fishStall(26,80,t);fishStall(293,80,t)
 roadSign(107,8,109,'南市公秤',0x702b30)
 streetCrate(4,129,60,47);streetCrate(269,126,65,37)
 phoneBox(s,368,13,t)
 mechanic(345,177,t,-1);serviceCase(391,184)
 beam(1,127,317,9,ink,0x9c4a36,0x854333,0xf0a355)
 panel(6,135,318,58,ink,0xe8a759,0x602d35,0x452235)
 const rows=a.done||[],n=rows.length,bins=a.bins||Array(8).fill(0),guess=a.guess
 brassScale(s,a,167,68,t,q.fix)
 for(let j=0;j<8;j++){
  let x=27+28*j,y=152,k=bins[j],c=q.fix&&j===tinPiece()?puttyRoad:k===1?0xd04a32:k===2?0x78a4bd:0xe2a554
  oval(x,y,13,13,ink);oval(x,y,12,12,0x462339);oval(x,y,11,11,c)
  oval(x,y,9,9,mix(c,0x642332,.31));oval(x,y,8,8,c)
  center(x-9,y-6,19,String(j+1),k?C.white:P.ink)
  if(k){box(x+(k===1?-10:6),y-2,4,4,ink);p(x+(k===1?-9:7),y-1,cream)}
  if(guess)corners(x-12,y-12,25,25,C.gold,4)
  roadPart(s,'token'+j,[x-13,y-13,27,27],guess?'认定第 '+(j+1)+' 枚':(j+1)+' 号　'+(k===0&&bins.filter(v=>v===1).length===3?'上右盘':k===1&&bins.filter(v=>v===2).length===3?'取下来':['上左盘','换右盘','取下来'][k]),()=>{
   if(guess){
    if(j===tinPiece())return roadSolved(s)
    roadReset(s,q);roadNo(s,'它跟其它代币一样重。摊主清了秤，再来两次。');return
   }
   const next=(k+1)%3,to=[...bins]
   if(next&&bins.filter(v=>v===next).length>=3){
    if(k===1)to[j]=0
    else if(bins.filter(v=>v===2).length<3)to[j]=2
    else return roadNo(s,'两盘都满了。先取下几枚。')
   }else to[j]=next
   a.bins=to;a.delta=0;fx('tick')
  })
 }
 for(let j=0;j<2;j++){
  const x=16+114*j
  box(x,169,108,17,0x281829)
  center(x,171,108,rows[j]||'第 '+(j+1)+' 次',rows[j]?C.white:0xb58971)
 }
 if(q.fix||s.recall){roadSign(241,152,75,'已找出',0x8d3c32);return}
 key('clearCoins',220,38,53,21,'收回',!guess&&bins.some(Boolean)?()=>{a.bins=Array(8).fill(0);a.delta=0;s.words='';fx('press')}:null,'charcoal','收回两盘代币，保留已称的记录')
 key('weigh',242,139,69,22,'称一次',n<2&&!guess?()=>weighAt(s,a):null,'lit')
 key('guess',242,165,69,22,guess?'取消':'指认',n?()=>{a.guess=!guess;s.words='';s.help=false}:null,'charcoal')
 explain(s,guess?'拿起你认为轻的那枚代币。':n===2?'两次用完了。按指认，再选一枚。':'找出八枚中较轻的一枚，只能称两次。点代币上左盘，再点换右盘。左盘满三枚后会自动放右盘。','先称一二三和四五六。轻的那边挑两枚再比，若一样重则选第三枚。第一轮平衡就比七和八。')
}
function streetSwitch(s,j,x,y,a){
 const down=a[j]
 panel(x-22,y-15,45,30,ink,0xefa56d,0x513043,plum)
 box(x-15,y-5,31,11,ink);oval(x+(down?10:-10),y-1,8,8,down?0xff6835:0xf9c659)
 const u=x+(down?10:-10)
 path(ink,u-4,y+(down?-3:2),u,y+(down?3:-3),u+4,y+(down?-3:2))
 roadPart(s,'lever'+j,[x-22,y-15,45,30],'转动第 '+(j+1)+' 道岔',()=>{let v=[...a];v[j]=1-down;kioskData().action.switches=v;fx('press')})
}
function streetRail(x,y,u,v,on){
 const dark=0x221526
 for(let i=0;i<=10;i++){
  let a=lerp(x,u,i/10),b=lerp(y,v,i/10)
  line(a,b-5,a,b+5,dark)
 }
 for(let j of [-3,3]){
  line(x,y+j,u,v+j,dark);line(x,y+j-1,u,v+j-1,on?0xffc864:0x855264)
 }
 if(on)for(let i=0;i<=8;i++)box(lerp(x,u,i/8)-1,lerp(y,v,i/8)-1,2,2,0xffce73)
}
roads[3]=(a,s,t,q)=>{
 skyRoad(3,t,227,71,114);paving(3,137,295)
 for(let x of [18,136,364,459]){box(x,1,4,148,plum);box(x-11,27,32,4,plum);wire(x,9,491,0,17,ink)}
 railing(0,115,480,33)
 if(!ui.dim)streetCar(480-mod(t*38,900),98,.38)
 phoneBox(s,23,18,t)
 mechanic(147,173,t,-1)
 panel(179,15,288,153,ink,0xc37548,0x46364a,0x321c34)
 panel(184,20,278,107,ink,0x8e6558,0x20172c,0xb17b61)
 let lever=a.switches||[0,1,0]
 const begin=[209,72],top=[286,36],bottom=[286,91],middle=[356,68],off=[353,113],upper=[435,38],end=[418,91]
 const route=[begin,bottom,middle,end]
 let lead=lever[0]?lever[1]?1:lever[2]?3:2:0
 for(let i=0;i<3;i++){
  const bad=[top,off,upper][i]
  streetRail(...route[i],...bad,lead===i)
  streetRail(...route[i],...route[i+1],i<lead)
  let [x,y]=bad
  oval(x,y,9,9,ink);oval(x,y,7,7,0x911f37)
  for(let j=0;j<2;j++){
   line(x-4,y-4+j,x+4,y+4+j,0xffb875);line(x-4,y+4+j,x+4,y-4+j,0xffb875)
  }
  let [d,h]=route[i]
  oval(d,h,6,6,ink)
  oval(d,h,5,5,lead>=i?amberRoad:0x735465)
  micro(d-1,h-2,String(i+1),ink)
 }
 let ok=lead===3
 const step=s.ride!=null&&!ui.dim?clamp(0,(ui.t-s.ride)*2.1,3):3
 const z=min(2,floor(step)),u=q.fix?lerp(route[z][0],route[z+1][0],step-z):begin[0],v=q.fix?lerp(route[z][1],route[z+1][1],step-z):begin[1]
 serviceCase(441,100,q.fix&&step===3)
 panel(u-17,v-15,35,21,ink,0xf6b554,0xb13730,wood)
 for(let j=0;j<4;j++)box(u-13+j*7,v-12,5,8,0xffd594)
 for(let i of [-10,9])oval(u+i,v+6,3,3,ink)
 if(!q.fix&&!s.recall){
  for(let j=0;j<3;j++)streetSwitch(s,j,214+65*j,147,lever)
  key('startCar',373,133,83,27,'倒车',()=>{
   if(ok){s.ride=ui.t;foley('motor',-.3,0,true);foley('brake',.5,.87,true);roadSolved(s)}
   else roadNo(s,!lever[0]?'第一段通向断电的北股。':'灯没连到工具箱。车停回了原来的地方。')
  },'lit')
 }else roadSign(269,136,99,'工具箱收妥')
 explain(s,'拨动板下三道岔，把红车送到右下的工具箱。左档上行，右档下行，不能碰红叉。','第一道往下，第二道往上回到中线，最后一道往下。扳好以后点倒车。')
}

