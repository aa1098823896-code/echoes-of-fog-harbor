// 键盘上的旧照片、取景器和接触印样。
function deskPrint(){
 poly(0x231627,303,240,354,231,363,266,361,269,309,269)
 poly(0xb07d60,305,236,356,234,360,269,309,269)
 poly(0xefcb92,309,233,361,239,357,269,303,269)
 poly(0x583b35,301,238,353,230,360,266,334,269,306,269)
 poly(0xffe0ad,302,237,353,230,359,264,323,269,307,269)
 poly(0x7d6272,306,239,350,233,354,256,309,262)
 for(let i=0;i<18;i++)line(308,243+i,351,237+i,mix(0x9e6577,0xe89868,i/17))
 oval(341,245,5,5,0xffdd95)
 poly(0x5d4253,308,252,315,248,329,252,349,247,353,250,354,256,309,262)
 line(310,255,351,249,0xffb461);line(335,252,346,251,0xffc789)
 for(let [u,v,off] of [[320,248,-1],[327,250,1]]){
  oval(u,v-3,3,4,ink);box(u-1,v-4,3,3,0xb56757)
  poly(0x292238,u-2,v,u+2,v-1,u+5,v+9,u-4,v+10)
  line(u+off*3,v+2,u+off*4,v+5,0x352839)
 }
 for(let j=0;j<9;j++){box(331+2*j,264-floor(j*.33),ri(1,2),1,0x65383b)}
 path(0x422731,305,246,304,236,306,234,309,234,311,236,312,244,310,246,308,246,307,238)
 path(0xf7c28e,305,241,305,236,307,234,309,234,310,236)
 if(normal()&&chaseRolls[district(g.day)].frames.some(q=>passed(q)&&!printed(q))){
  box(345,232,9,4,0xa92826);box(345,232,9,1,0xff6942);box(346,233,2,1,0xffdd8a)
 }
}
function cameraIcon(x,y,c){
 box(x+1,y+2,11,7,c);box(x+4,y,5,3,c);box(x+1,y+1,2,2,c)
 oval(x+6,y+5,3,3,ink);oval(x+6,y+5,2,2,c);box(x+5,y+4,2,2,ink)
}
function liveVisitor(a,x,y){
 const q=a.errand,l=clamp(0,a.x+(a.dir<0?-36:-14),250),w=max(0,min(250,a.x+(a.dir<0?14:36))-l)
 if(!w)return
 const h=studio.heights[a.i]+10,tip=printed(q)?'查看这张照片':'来客 · 拍下他手上的东西'
 let hot=hit('visitor',x+l,y+168-h,w,h,tip,()=>snapVisitor(q),'object')
 if(hot||ui.inspect)corners(x+l,y+168-h,w,h,printed(q)?C.white:C.gold,6)
}
function exposureIcon(q,x,y){
 let old=printed(q),hot=hit('snapshot',x,y,27,16,old?'看底片':'拍一张留在相馆',()=>snapVisitor(q),'object')
 shadeBox(x,y,27,16,C.black,.83)
 cameraIcon(x+4,y+3,hot?C.gold:C.white)
 if(old)tickMark(x+17,y+8,C.gold,6)
 else oval(x+20,y+7,2,2,C.red)
 if(hot)corners(x,y,27,16,C.gold,3)
}
function imprint(x,y,w,h,q,blind=false){
 const shot=studio.drawCamera(q.cam,q.day,q.m),a=clamp(0,q.x+q.dir*9-floor(w/2),250-w),b=170-h
 blit(shot.image,250,x,y,w,h,a,b)
 let face=x+q.x-a+2*q.dir,eye=y+172-studio.heights[50+q.who]-b
 if(blind){
  box(face-11,eye-5,23,10,0x0f0b13);box(face-10,eye-4,21,1,0x302332)
  p(face-12,eye-2,ink);p(face+12,eye+1,ink)
 }
 return [face,eye]
}
function peelBorder(x,y,w,h,c){
 // 暗房师傅在放大纸上打的红蜡笔记号
 for(let k=0;k<3;k++){
  const pth=[x+8,y+k,x+w-9,y+k,x+w-3,y+2+k,x+w-1-k,y+8,x+w-2-k,y+h-8,x+w-5,y+h-4-k,x+w-14,y+h-1-k,x+11,y+h-1-k,x+3,y+h-4-k,x+1+k,y+h-9,x+k,y+8,x+3+k,y+3,x+14,y+k]
  path(c,...pth)
 }
 line(x+2,y+h-4,x+w/2,y+h-3,c)
}
function filmRow(x,y,s,r,start,roll){
 const amber=0xf09c56
 box(x,y,271,107,0x150e19)
 for(let i=0;i<27;i++)for(let t of [y+101]){
  let u=x+4+i*10
  chamfer(u,t,5,4,1,0xd79a63);box(u+1,t+1,3,2,0xffda98)
 }
 for(let j=0;j<3;j++){
  let q=r.frames[start+j],k=q.k,u=x+4+j*89,v=y+9,on=printed(q),ready=passed(q),selected=roll.pair.includes(k)
  let a=hit('film'+k,u-1,v-1,86,92,(on?'已洗出':'查看')+' · '+date(q.day)+' '+hm(q.m)+' '+ROOM[q.cam].spot,()=>choosePrint(s,q),'object',{right:()=>on?go('portraitFile',{i:r.i,k}):locatePrint(q)})
  if(on)imprint(u,v,84,90,q)
  else{
   let c=ready?0x56303a:0x2c202c
   seed=q.when
   for(let n=0;n<84;n++)box(u+n,v,1,90,mix(c,0xe85029,.18*bloom(n,1,j===0?5:90,1,53,30)))
   for(let t=0;t<100;t++)glaze(ri(u,u+83),ri(v,v+89),0xfbc881,.05+rng()*.07)
   corners(u+6,v+5,72,80,ready?0xb86342:0x5c4142,5)
   center(u,v+17,84,ROOM[q.cam].spot,ready?0xffd39c:0xc5a299)
   center(u,v+34,84,date(q.day),ready?0xf7cb95:0xbb9894)
   center(u,v+50,84,hm(q.m),ready?0xffeca6:0xfa9d56)
   center(u,v+65,84,ready?'调录像':q.day===g.day?'等来客':'未通线',a?C.gold:ready?0xeb8b65:0xbb8882)
  }
  for(let b of [0,8,71,79])chamfer(u+b,v-7,5,4,1,0xffd291)
  micro(u+16,v-7,idFor(q.cam),amber)
  micro(u+29,v-7,'D'+zero(q.day)+' '+hm(q.m),C.text)
  if(a)corners(u,v,84,90,C.white,7)
  if(selected)peelBorder(u-2,v-2,88,94,0xff5936)
  else if(s.last===k)corners(u-1,v-1,86,92,C.gold,6)
 }
}
panels.chase=s=>{
 let i=s.i??district(g.day),r=chaseRolls[i],roll=filmLog(i)||freshFilm(),last=district(g.day),done=roll.finish!==null
 deskWood()
 const plate=0x382631
 chamfer(13,6,292,257,5,0x160e18);chamfer(14,6,289,253,5,0x7a4c44)
 chamfer(15,7,286,249,4,plate)
 box(19,38,278,213,0xffd79a);box(21,37,274,214,0xffe1a8)
 const turn=n=>{go('chase',{i:n},true)}
 type(26,16,'追影',C.gold,1)
 key('index',60,12,104,21,zero(i+1)+'　'+DIST[i].area,()=>go('negatives'),'flat','翻找其他街区')
 for(let j of [0,1]){
  let at=j?i+1:i-1
  key(j?'next':'prev',177+60*j,12,55,20,j?'下卷':'上卷',at<0||at>last?null:()=>turn(at),'charcoal')
 }
 for(let j=0;j<2;j++)filmRow(22,37+107*j,s,r,j*3,roll)
 sheetOf(304,16,153,239,P.paper,3)
 box(309,19,1,232,0xc29475);box(311,19,1,232,0xe6b191)
 tapeOn(333,9,43);leaveX(438,9)
 const x=317,w=132
 type(x,32,r.title,P.mark)
 dotted(x,50,w,P.faint)
 const looking=Number.isInteger(s.last)?r.frames[s.last]:null,hint=s.clue?r.clue:r.challenge
 text(x,57,hint,w,P.ink,6,14)
 dotted(x,144,w,P.faint)
 let message=s.feedback?'两张没对上。点红圈撤掉重选，或看提示。':roll.verified?done?(roll.finish?'原片见报。':'已遮脸刊登。')+'点相片查来历。':'已经对上。到暗房决定照片怎么登。':looking?ROOM[looking.cam].spot+'　'+walkIns[looking.who][1]+'。'+parcels[looking.thing]+'。':!Object.keys(roll.neg).length?'点一格找人，拍下他手上的东西。选两张来核对。':'点相片选一对。再点撤下。右键看近照。'
 text(x,151,message,w,P.blue,4,14)
 key('clue',315,213,47,21,s.clue?'原信':'提示',()=>{s.clue=!s.clue;s.feedback=false},'ghost')
 key('go',366,213,83,21,done?'回执':roll.verified?'进暗房':'核对 '+roll.pair.length+'/2',roll.pair.length===2?()=>checkPrints(s):null,roll.pair.length===2?'red':'paper')
 micro(318,242,'135   '+zero(Object.keys(roll.neg).length)+' / 06     '+zero(chaseDone())+' / 12',P.coffee)
 if(looking&&printed(looking)){
  const hot=hit('portraitFile',x,149,w,60,'看这位来客的近照',()=>go('portraitFile',{i,k:looking.k}))
  if(hot)corners(x-2,148,w+2,61,P.blue,4)
 }
}
panels.negatives=()=>{
 slip('相馆底片　/　背光的人',photoCount()+' 张　'+chaseDone()+'/12 卷')
 for(let [i,r] of chaseRolls.entries()){
  const x=i<6?50:244,y=59+mod(i,6)*25,roll=filmLog(i)
  if(i>district(g.day))type(x+3,y+5,zero(i+1)+'　尚未通线',P.faint)
  else{
   let tail=roll?.finish===0?'遮脸':roll?.finish===1?'见报':(roll?Object.keys(roll.neg).length:0)+'/6'
   pencil(x,y,180,zero(i+1)+' '+r.title,tail,()=>{ui.history.pop();go('chase',{i},true)},'district'+i,false,P.ink,24)
  }
 }
 dotted(51,211,376,P.faint)
 text(51,217,'交出六组照片，最后一夜能接通相馆。右键点相片看近照。',371,P.blue,2,14)
}
panels.portraitFile=s=>{
 const i=s.i,q=chaseRolls[i].frames[s.k],v=walkIns[q.who]
 slip('相馆存根　/　'+v[0],date(q.day)+'　'+hm(q.m))
 box(51,62,180,122,P.ink);imprint(53,64,176,118,q)
 type(54,190,ROOM[q.cam].spot+'　'+parcels[q.thing],P.coffee,0,177)
 sheetOf(249,61,74,85);mugShot(48+q.who,253,65);tapeOn(262,55)
 if(!langBook||!twoLineKey(332,70,94,30,v[0],P.mark,true))type(332,82,v[0],P.mark,1,94)
 text(332,102,v[1],93,P.coffee,3)
 text(249,158,'“'+v[2]+'”',178,P.ink,4,14)
 key('again',51,217,109,22,'回放这段',()=>locatePrint(q))
 key('go',316,217,108,22,'把照片放回',back,'red')
}

