// 樟木箱。每件旧物在箱子里和拿到灯下各有一副独立原画。
function cedarVelvet(x,y,w,h,ring=9){
 seed=175
 chamfer(x+3,y+5,w+4,h+2,5,0x160f1f)
 for(let [a,c] of [[0,0x211322],[2,0xd16e3b],[3,0xa04b37],[5,0x6f3034],[ring-1,0xfda968],[ring,0x351727]])chamfer(x+a,y+a,w-2*a,h-2*a,4,c)
 for(let v=0;v<h-2*ring-8;v++){
  const c=gradient([[0,0x371527],[.13,0x632336],[.45,0x752334],[.96,0x4a1728],[1,0x361323]],v/(h-2*ring-8))
  box(x+ring+4,y+ring+4+v,w-ring*2-8,1,c)
 }
 for(let j=0;j<513;j++){
  const a=ri(x+ring+5,x+w-ring-9),b=ri(y+ring+4,y+h-ring-6)
  box(a,b,ri(1,5),1,mix(read(a,b),j%3?0x250e1f:0xf7886b,.12))
 }
 for(let l of [x+2,x+w-14])for(let b of [y+2,y+h-13]){
  panel(l,b,12,11,0x4f2630,0xfbd790,0xb86840,0x843438)
  oval(l+5,b+5,3,3,0x663139);p(l+4,b+3,0xffc969);line(l+4,b+6,l+7,b+3,ink)
 }
 for(let u of [x+20,x+w-51]){
  panel(u,y-3,31,13,0x40202a,0xedac5c,0x904a32,0x632538)
  for(let j=0;j<4;j++)panel(u+1+j*7,y,8,5,0x51232a,0xf4ac4f,0xb26039,0x803434)
 }
}
function cedarStamp(x,y,i,bright){
 const shadow=0x321423,metal=0x6b5466,stripe=0xe66e3b,mustard=0xffcb69,lit=0xffe6a4,coal=0x251326,blue=0x519aba,chest=0x9d4032
 if(!bright){
  oval(x,y+1,18,14,0x421928)
  oval(x,y,18,14,0x552132)
  oval(x,y,14,11,0x42192a)
  micro(x-4,y-2,idFor(i),0xae6355)
  return
 }
 oval(x,y+13,21,4,shadow)
 const P=(c,...a)=>poly(c,...a.map((v,k)=>v+(k%2?y:x))),B=(a,b,w,h,c)=>box(x+a,y+b,w,h,c),O=(a,b,u,v,c)=>oval(x+a,y+b,u,v,c)
 if(i===0||i===11){
  P(i?0xbc9b82:0x99d2de,-22,-6,18,-15,22,7,-18,14)
  P(i?0x867485:blue,-19,-4,17,-12,19,5,-16,12)
  line(x-16,y,x+13,y-7,coal);line(x-14,y+2,x+16,y-5,lit)
  if(!i){
   micro(x-9,y+4,'18',nightInk)
   for(let n of [0,2,3,6])O(-14+n*5,13-n,1,2,0x642138)
  }else{O(-9,5,4,7,metal);O(3,1,4,7,metal);path(chest,x+10,y-12,x+8,y-8,x+12,y-3,x+10,y+3,x+13,y+8)}
 }
 if(i===1){
  B(-23,-10,47,21,lit)
  for(let j=-1;j<=1;j++){
   B(j*15-6,-8,13,15,metal);O(j*15,-2,4,5,coal);O(j*15,0,3,3,mustard);B(j*15-4,4,9,3,j?stripe:coal)
  }
 }
 if(i===2){
  O(-2,0,16,16,coal);O(-2,-1,15,15,0xa6999b);O(-2,-1,12,12,metal);O(6,-4,11,11,0x612232)
  for(let j=0;j<5;j++)O(-12+j,1-j*2,1,1,lit)
  P(mustard,2,5,17,0,22,9,10,14)
 }
 if(i===3){
  P(mustard,-7,-18,8,-18,6,-6,-6,-6)
  O(0,1,17,16,coal);O(0,0,16,14,stripe);O(0,-1,14,13,0xba5932);O(0,0,11,10,shadow)
  B(-5,-16,11,6,0xfa9b41);B(-3,-14,6,2,coal)
  path(lit,x-13,y-5,x-8,y-11,x-4,y-12)
 }
 if(i===4||i===5||i===7||i===10){
  B(-17,-14,36,29,shadow);B(-18,-15,34,29,i===5?chest:i===7?0xe68851:0xf1c079)
  B(-15,-12,27,23,i===5?0xcf3b22:lit)
  if(i===5){
   P(mustard,-8,-7,9,-7,6,4,0,8,-6,4);B(-6,-2,5,2,coal);B(3,-3,5,2,coal)
  }else{
   B(-12,-10,21,2,chest)
   for(let j=0;j<4;j++)B(-12,-5+4*j,17+j,1,metal)
   if(i===10){O(7,5,6,6,0xe59636);O(7,5,4,4,0xce3a2b)}
   if(i===4)P(stripe,7,11,15,4,15,11)
   if(i===7){O(8,-7,7,7,0xce3a2b);O(8,-7,5,5,mustard);B(4,-8,9,2,chest)}
  }
 }
 if(i===6){
  for(let j=-1;j<=1;j++){
   B(j*14-5,-6+j,12,16,coal);B(j*14-4,-6+j,10,12,metal);B(j*14-4,-6+j,10,2,0xd9a688)
   B(j*14-2,-4+j,3,7,coal)
  }
  O(0,-7,9,9,0xac592a);O(0,-8,8,8,mustard);O(0,-8,6,6,0xe79a39);B(0,-12,2,9,lit)
 }
 if(i===8){
  panel(x-22,y-14,44,29,coal,0xed9763,0xa03e30,0x7e3533)
  B(-18,-10,36,15,lit);B(-16,-7,32,10,coal)
  for(let j of [-10,10]){O(j,-3,5,5,0xb8775e);O(j,-3,3,3,coal)}
  B(-13,7,25,5,coal);B(-19,10,3,2,lit);B(17,10,3,2,lit)
 }
 if(i===9){
  B(-17,-4,35,17,0xf2ae60);path(chest,x-17,y-4,x,y+4,x+17,y-4)
  path(0x798552,x,y+6,x-2,y-5,x+2,y-13,x+9,y-16)
  P(0x87a065,-1,-9,-10,-15,-13,-13,-10,-8)
  P(0xbfc16c,2,-13,14,-18,13,-13,8,-10)
  B(8,4,5,6,0xce3a2b)
 }
 
}
function redLetter(x,y,posted){
 poly(0x582a33,x,y+4,x+97,y,x+101,y+52,x+3,y+55)
 poly(0xf7cc8c,x,y,x+97,y-4,x+100,y+47,x+3,y+51)
 path(0xbe5d3a,x+3,y+50,x+42,y+19,x+57,y+17,x+99,y+47)
 poly(0xc37a51,x,y+2,x+98,y-2,x+57,y+33,x+43,y+34)
 poly(0xffdc9a,x,y,x+97,y-4,x+56,y+31,x+43,y+31)
 if(posted){
  oval(x+50,y+31,10,9,0xb62a22);oval(x+50,y+30,8,8,0xd34224)
  oval(x+50,y+30,7,6,0x9f231e);line(x+47,y+29,x+53,y+31,0xfd9451)
 }else{
  for(let j=0;j<3;j++)box(x+18+6*j,y+6,4,5,0xca5b38)
  box(x+79,y+1,11,13,0xb33526);box(x+81,y+3,7,9,0xf9af63)
 }
}
panels.casket=s=>{
 deskWood()
 const a=DIST.filter(z=>chapterFound(z.id)).length,h=upstairs()
 cedarVelvet(154,29,309,216)
 sheetOf(18,29,133,208,0xffe2ac,1);tapeOn(59,22)
 type(30,44,'樟木箱',P.ink,2);right(140,46,a+' / 12',P.mark)
 dotted(30,62,108,P.coffee)
 let focus=s.i??null
 for(let i=0;i<12;i++){
  const x=173+68*(i%4),y=46+62*floor(i/4),open=chapterFound(i),on=h.turned.includes(i)
  if(i<8)beam(x-4,y+58,69,4,0x31101a,0x773331,0x521c2c,0xab4f35)
  if(i%4>0)box(x-3,y-2,2,60,0x4a1e2c)
  const hot=hit('relic'+i,x,y,63,57,open?cedar[i][0]:DIST[i].area,()=>{s.i=i;if(open)memoryDraft(i)},'object')
  if(hot)focus=i
  cedarStamp(x+31,y+19,i,open)
  const label=open?cedar[i][0]:DIST[i].area
  if(open){
   box(x+4,y+38,54,15,0x2f1324);box(x+4,y+37,54,15,on?0xffd594:0xffe3ad)
   if(keeps(i)!=null)tickMark(x+51,y+40,P.mark,6)
  }
  center(x+1,y+38,60,label,open?P.ink:hot?C.gold:0xd89873)
  if(hot)corners(x,y,63,57,C.gold)
 }
 let blurb=focus!=null?(chapterFound(focus)?cedar[focus][0]+'。'+(keeps(focus)!=null?'已经写过一句了。':'拿到灯下看看。'):DIST[focus].area+'已接 '+checked(focus)+' 案。接通两案后，来这里取件。'):a?(homeMail()?'信封好了。末班电话，记得先接到家里。':'每件旧物都能写一句话。选三句，拼成一封家书。'):'旧网要拆了。每个街区接通两案，能从库里领回一件旧物。'
 text(31,73,blurb,108,P.ink,5,15)
 redLetter(34,151,homeMail())
 key('openMail',28,208,111,21,homeMail()?'读家书':writtenBack()?'拼家书　'+writtenBack()+' 行':'写家书',()=>openHomeMail(),writtenBack()>=3?'red':'blue')
 leaveX(445,5);key('go',17,241,88,22,'回阁楼',back,'charcoal')
}
