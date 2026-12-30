// 右窗是阁楼原来格子上的一扇取景窗。两把椅子在一卷带子上，不引用浏览器缩放。
const chairWindow=new Uint32Array(187*173)
function armRestFrame(s,m){
 const v=joinedBy(s.i),u=v.used
 const t=u.m+s.t*.84+u.d*.28
 loftRoom.show(t,{open:false,worker:v.c,grab:s.k>=0,lightAt:m,kept:u})
 for(let j=0;j<173;j++){
  const p=480*(j+47)+288
  chairWindow.set(frame.subarray(p,p+187),187*j)
 }
 let q=studio.drawCamera(v.c,u.d,m)
 board=frame
 box(0,0,480,270,0x191725)
 for(let j=0;j<12;j++){
  let h=29+14*j
  box(267,h,4,6,0xe7b46d);box(266,h+1,4,6,0x533643)
  box(3,h,4,6,0x603944);box(471,h,4,6,0x603944)
 }
 blit(q.image,250,11,27,250,173)
 blit(chairWindow,187,278,27,187,173)
 const ink=0x0e0c1d
 for(let [x,w] of [[10,252],[277,189]]){
  outline(x,26,w,175,ink)
  box(x,25,w,1,0x81545a);box(x,201,w,1,0x4d364a)
 }
 if(s.k>=0){
  const glow=ui.dim?1:.7+.3*sin(ui.t*9)
  lampBloom(399,117,16,15,0xff4e1e,.26*glow)
  path(C.gold,399,106,403,110,404,114)
  path(C.gold,403,104,407,108,408,112)
 }
}
panels.hourTape=s=>{
 const v=joinedBy(s.i),u=v.used,c=v.c,a=sleeperCalls[s.i]
 const start=u.m-70,m=start+s.t,marks=shiftMarks(s.i),locked=!!u.listened
 armRestFrame(s,m)
 type(12,7,ROOM[c].spot,C.text,1);right(259,7,hm(m),C.gold)
 type(279,7,'阁楼　'+RNAME(c)+'代班',C.text);leaveX(454,2)
 const say=s.miss?'“这一通我办好了，帮我再找找。”':s.k<0?RNAME(c)+'留了张便条　'+a[0]:'“'+a[2][s.k]+'”'
 const y=tw(say)<=428?176:161
 shadeBox(16,y,445,195-y,C.black,.9)
 box(16,y,2,195-y,s.k<0?C.gold:C.rust)
 text(25,y+3,say,428,C.white,2,14)
 const x=29,w=420
 box(11,205,455,26,0x100f1f)
 let z=hit('seek',11,204,455,29,'拖动走带，辨认三段来电',()=>moveTape(s,(ui.mx-x)/6),'slider',{nudge:d=>moveTape(s,s.t+d)})
 if(z)outline(11,204,455,29,C.blue)
 seed=952+s.i
 for(let j=0;j<210;j++){
  let d=min(...marks.map(k=>abs(k*6-j*2)))
  let h=d<17?R(2+(1-d/17)*ri(3,10)):ri(0,1),cc=d<17?C.gold:0x685f7f
  box(x+j*2,218-h,1,h*2+1,cc)
 }
 for(let k of [0,70]){let a=x+k*6;box(a,208,1,19,0x844a58)}
 let b=R(x+w*s.t/70)
 box(b,205,1,26,C.red);poly(C.red,b-4,205,b+4,205,b,210)
 key('note',11,238,65,23,'便条',()=>moveTape(s,21),'charcoal')
 marks.forEach((v,i)=>key('t'+i,80+87*i,238,83,23,hm(start+v),()=>moveTape(s,v),i===s.k?'lit':'charcoal','听第'+(i+1)+'通，'+hm(start+v)))
 key('go',346,238,120,23,locked?'翻看存根':s.k<0?'听第一通':'是这一通',()=>{
  if(locked){moveTape(s,marks[a[1]]);return recall(s)}
  if(s.k<0)return moveTape(s,marks[0])
  recall(s)
 },'lit')
}
function ticketTo(i,k){
 const v=joinedBy(i),u=v.used,a=sleeperCalls[i]
 const x=42,y=49
 sheetOf(x,y,393,175,0xffecc9,i)
 for(let j=0;j<21;j++){
  let b=y+6+8*j
  for(let c of [x+5,x+386]){box(c,b,3,4,0x4f2a35);box(c+1,b,2,3,0x2c1931)}
 }
 type(62,62,'雾港　代接联',P.mark,3)
 right(413,62,date(u.d)+'　'+hm(u.m-70+shiftMarks(i)[a[1]]),P.coffee)
 box(61,80,353,1,P.mark);box(61,82,353,1,0xd49d75)
 type(63,90,'经手人　'+RNAME(v.c),P.coffee)
 right(411,90,DIST[i].area+'　 '+idFor(i),P.ink)
 text(63,110,'“'+a[2][a[1]]+'”',351,P.blue,2)
 dotted(61,145,354,P.faint)
 if(k===null){
  text(63,153,'这通来电需要有人作保。柜台只收一联，交出去便不能重填。',348,P.ink,2)
  type(62,194,'已处理　'+signedHours()+' / 12',P.coffee)
  right(412,194,'六联可带去最后一班',P.mark)
 }else{
  text(63,153,a[3][k],347,P.ink,3)
  right(413,198,shiftWays[k][0],P.mark);stampMark(63,192,['作保','退回','收讫'][k])
 }
}
panels.hourslip=s=>{
 const k=shiftSign(s.i)
 deskWood();type(39,19,'替你接的电话',C.gold,2);leaveX(432,11)
 ticketTo(s.i,k)
 if(k==null&&!g.final&&!g.end&&!g.report){
  shiftWays.forEach(([label,desc],i)=>key('sign'+i,42+133*i,232,127,25,label,()=>countersign(s.i,i),i===0?'blue':i===1?'blue':'red',shiftCost(i)))
 }else{
  key('book',42,232,116,23,'换班簿',reliefBook,'charcoal')
  key('go',309,232,126,23,g.final||g.end?'回去':'回到现场',toWatch,'lit')
 }
}

