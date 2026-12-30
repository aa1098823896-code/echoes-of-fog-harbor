// 两边的录像使用同一天的港区时刻。拨动走带盘只改观察位置，不让当前的班快进。
const shiftMarks=i=>[6+i*7%12,26+i*11%17,49+i*13%18]
const shiftSign=i=>joinedBy(i)?.used?.sign
const signedHours=(kind=-1)=>DIST.filter(z=>Number.isInteger(shiftSign(z.id))&&(kind<0||shiftSign(z.id)===kind)).length
const shiftWays=[
 ['填我的名字','我来作保。街坊信任加一。','留下自己的名字'],
 ['递回街坊','原件还给对方。代班人对你的好感加一。','从簿子上撕下'],
 ['交局归档','送去总局。领取十元。','让电话局接手']
]
function openSeat(i){
 const v=joinedBy(i)
 if(!v?.used)return
 const k=v.used.sign==null?-1:sleeperCalls[i][1]
 go('hourTape',{i,t:k<0?21:shiftMarks(i)[k],k,miss:false})
}
function moveTape(s,t){
 const {i}=s,k=shiftMarks(i).findIndex(v=>abs(v-t)<=2.7)
 if(k!==s.k&&k!==-1){
  fx('ring')
  if(i===11&&k===2)fx('horn',.12)
  if(i===2&&k===0)foley('metal',-.32,.26,true)
 }
 s.k=k;s.t=clamp(0,t,69.99);s.miss=false
}
function recall(s){
 const {i,k}=s
 if(k===-1)return tell('找一段鼓起来的波形，或点下面的通话时间。')
 if(k!==sleeperCalls[i][1]){s.miss=true;fx('fail');return}
 const u=joinedBy(i)?.used
 if(!u)return
 if(u.sign===null&&!g.final&&!g.end&&!g.report){u.listened=true;fx('mail')}
 go('hourslip',{i})
}
function shiftCost(k){
 const delta=[.2,-.2,-.3][k],old=floor(g.heat*10)
 const diff=floor(10*clamp(0,g.heat+delta*(k===0&&g.gear.screen?.7:1),10))-old
 return shiftWays[k][1]+(casual()||!diff?'':'暴露'+(diff>0?'加':'减')+abs(diff)+'。')
}
function countersign(i,k){
 const v=joinedBy(i),u=v?.used
 if(!u?.listened||u.sign!==null||g.end||g.final||g.report||!normal())return
 ask(shiftWays[k][2]+'？',shiftCost(k)+'这件事只能托付一次，换班簿会记下来。',()=>{
  if(u.sign!==null)return
  save('decision')
  u.sign=k
  if(k===0)g.trust++
  else if(k===1)g.favor[v.c]=standing(v.c)+1
  else balance(10,'交回代班存根')
  addHeat([.2,-.2,-.3][k],'换班存根')
  log('代接　'+DIST[i].area+'　'+shiftWays[k][0],2)
  fx('snap')
  if(signedHours()===6)letter('林鹭','登记表有背面','局里的人要你把一户或十七户填到表格上。翻到背面还有空地方。最后一通转给局里时，把换班簿也带在身边。','relief',i)
 },shiftWays[k][0])
}

