// 三种计件活在不同的器材上完成。切换输入方法不用更换玩法。
function shiftFrame(w,hint,color){
 deskWood()
 const n=w.idx
 hint=jobHint(w,hint)
 // 贴在工位边缘的一块黑漆铜牌。
 chamfer(13,11,458,34,5,0x261728)
 chamfer(10,8,458,34,5,0x2c1724)
 chamfer(11,9,456,31,4,0xab7658);chamfer(13,11,452,27,3,color)
 box(17,12,441,1,mix(color,0xebbd8b,.39));screwAt(21,24)
 const label=partJobs[n][0]
 if(!langBook||!twoLineKey(30,11,60,25,label,C.white))type(31,18,label,C.white,2,58)
 box(91,15,1,19,0x9a705d)
 if(w.rush)tag(99,17,cut(jobWord(0,'加急'),langBook?46:27),0xb42923)
 const left=w.rush?(langBook?159:136):102
 if(!langBook||!twoLineKey(left,11,431-left,25,hint,0xffd290,true))type(left,18,hint,0xffd290,0,431-left)
 leaveX(434,13)
 box(12,228,456,32,ink);box(12,226,456,30,0x985949)
 box(13,227,454,28,0x2a1b28)
 box(24,230,60,22,0x513242)
 center(24,235,60,w.rush?jobWord(0,'急件'):'工钱',C.gold)
 type(95,235,'底薪 '+partJobs[w.idx][2]+' 元',C.text,0,74)
 right(249,235,'奖金 '+w.bonus+' 元',C.gold,76)
 const end='收工领 '+(partJobs[w.idx][2]+w.bonus)+' 元'
 deckKey('stop',337,langBook?228:230,123,end,()=>back(),false,'提前离开，按已经做完的部分计件')
}
function pressDate(x,y,r,col,middle){
 for(let j=0;j<112;j++){
  if((j+7)%31<3)continue
  let a=TAU*j/112
  p(x+R(r*cos(a)),y+R(r*sin(a)),col)
  if(j%3)p(x+R((r-2)*cos(a)),y+R((r-2)*sin(a)),col)
 }
 box(x-r+2,y-5,2*r-4,1,col);box(x-r+2,y+4,2*r-4,1,col)
 micro(x-floor(middle.length*2),y-3,middle,col)
 for(let k=-2;k<3;k++){
  let j=abs(k)
  box(x+k*3,y+6,2,r-j-8,col);box(x+k*3,y-r+2+j,2,r-j-8,col)
 }
}
function litStamp(x,y,n){
 const col=[0x49568a,0xae3625,0x796178,0x985246][n%4],ink=0x422237
 box(x,y,31,27,0xffedc0)
 for(let j=0;j<28;j+=3){box(x,y+j,2,1,0xd59862);box(x+29,y+j,2,1,0xd59862)}
 for(let j=0;j<31;j+=3){box(x+j,y,1,2,0xd59862);box(x+j,y+25,1,2,0xd59862)}
 box(x+3,y+3,25,21,col)
 const mid=x+15,v=y+12,bone=0xffd28e
 if(n%4===0){
  oval(mid-5,v-3,5,5,0xe98148)
  poly(bone,mid-1,v+6,mid+1,v-5,mid+4,v-5,mid+6,v+6)
  box(mid,v-6,5,3,ink);box(mid+2,v-5,1,1,bone);box(mid-10,v+5,20,2,bone)
 }else if(n%4===1){
  for(let j of [-1,1]){
   poly(bone,mid,v+5,mid+j*11,v-7,mid+j*6,v+3)
   line(mid+j*2,v+2,mid+j*9,v+2,ink)
  }
  box(mid-2,v-1,4,7,bone);box(mid,v-2,4,2,bone);p(mid+2,v-2,ink)
 }else if(n%4===2){
  for(let j=0;j<6;j++)oval(mid+6*sin(j*PI/3),v+5*cos(j*PI/3),3,3,bone)
  oval(mid,v,4,4,ink);oval(mid,v,2,2,0xef6e41)
 }else{
  box(mid-8,v+1,18,4,bone);box(mid-3,v-5,8,6,bone);box(mid+1,v-7,3,4,bone)
  box(mid-2,v-3,6,2,ink);box(mid-10,v,22,2,bone)
 }
 box(x+4,y+20,22,1,bone);micro(x+20,y+18,'8',0xffede3)
}
function sortMail(x,y,n,w){
 const paper=[0xf9deb0,0xffe8b9,0xf6c897,0xe1c6ac][(w.shift+n)%4]
 const code=parcelMark(w,n),area=w.a1[w.pieces[n]]
 sheetOf(x,y,194,90,paper,12)
 for(let k=2;k<188;k+=8)for(let j of [1,85]){
  let c=k%16===2?0xb7352b:0x424775
  line(x+k,y+j+3,x+k+3,y+j,c);line(x+k+1,y+j+3,x+k+4,y+j,c)
 }
 litStamp(x+153,y+10,w.shift+n)
 const dateNo=w.shift+2
 pressDate(x+141,y+21,13,0x65404a,(dateNo>30?'10.':'9.')+zero(dateNo>30?dateNo-30:dateNo))
 for(let k=0;k<3;k++)for(let j=0;j<22;j++)p(x+158+j,y+22+3*k+R(1.3*sin(j*.5)),0x70454e)
 if(w.rush){
  const mark=jobAddress(code.back?'退信':'正寄')
  if(langBook)stampMark(x+105,y+39,cut(mark,68),code.back?P.mark:P.blue)
  else stampMark(x+87,y+33,mark,code.back?P.mark:P.blue)
  for(let j=0;j<2;j++){
   const u=x+12,v=y+23+j*22,left=x+(langBook?48:27)
   type(u,v,jobAddress(j?'寄':'收'),P.coffee,0,left-u-2)
   box(left,v-2,50,17,0xffedc6)
   type(left+3,v,j?code.from:code.to,P.ink,1)
   dotted(left+1,v+15,49,0xb4885e)
  }
  if(langBook)right(x+179,y+65,'雾港邮政',P.coffee,159)
  else type(x+107,y+64,'雾港邮政',P.coffee,2)
 }else{
  // 六位码是地址的一部分，普通件仍看红章。
  for(let j=0;j<6;j++){
   outline(x+9+j*11,y+11,10,14,P.mark);type(x+11+j*11,y+11,code.to[j],P.ink)
  }
  if(langBook){
   type(x+11,y+32,'雾港邮局',P.coffee,0,75)
   type(x+11,y+46,'收发室',P.ink,0,75)
   const printed=cut(area,84)
   stampMark(x+137-floor((tw(printed)+12)/2),y+39,printed)
  }else{
   type(x+14,y+37,'雾港邮局',P.coffee,1)
   stampMark(x+79,y+34,area)
   type(x+122,y+37,'收发室',P.ink)
  }
  box(x+11,y+(langBook?61:56),158,1,0xb98c69)
  micro(x+11,y+70,'C / 28 - '+zero(n+1),P.coffee)
  for(let j=0;j<14;j++)box(x+103+j*4,y+66,j%3===2?1:2,ri(6,11),P.coffee)
 }
}
function canvasPouch(x,y,w,n,hot,pressed){
 const shadow=0x291a27,color=[0x984a36,0x5a596f,0x946042][n],highlight=mix(color,0xfabc7e,.5),dark=mix(shadow,color,.38)
 const rim=hot?0xffd07d:highlight,token=w.a1[n]
 oval(x+68,y+56,70,5,ink)
 for(let j=0;j<2;j++){
  const a=x+7+j*114
  box(a,y-3,7,22,ink);box(a+2,y-3,3,21,0xc37041)
  oval(a+3,y-1,3,3,0x301c23);p(a+2,y-2,0xf9c373)
 }
 // 封口黑皮、褶皱与粗麻缝线
 poly(shadow,x+9,y+3,x+126,y+3,x+136,y+54,x+128,y+59,x+5,y+59,x-2,y+54)
 poly(dark,x+9,y+6,x+125,y+5,x+133,y+53,x+123,y+57,x+9,y+57,x+1,y+53)
 poly(color,x+11,y+4,x+122,y+3,x+128,y+52,x+117,y+55,x+12,y+54,x+6,y+49)
 for(let i=0;i<7;i++){
  let a=x+8+i*17
  poly(dark,a+2,y+54,a+7,y+54,a+5,y+39-i%3*5)
  line(a+1,y+53,a+4,y+43,mix(color,rim,.5))
 }
 line(x+6,y+47,x+10,y+18,highlight);line(x+129,y+47,x+123,y+16,shadow)
 for(let k of [0,1])for(let j=0;j<8;j++)box(x+(k?115+j:18-j),y+17+4*j,2,2,rim)
 poly(ink,x+4,y+13,x+11,y,x+124,y,x+131,y+13)
 poly(0x180e1d,x+10,y+12,x+14,y+4,x+121,y+4,x+124,y+12)
 box(x+13,y+1,110,2,rim)
 for(let k=0;k<(w.hits||w.pieces.slice(0,w.step)).filter(j=>j===n).length;k++){
  let a=x+18+mod(k*32,65)
  box(a,y+7-(k%3),40,6+k%3,0x844141);box(a+2,y+6-(k%3),37,6+k%3,0xe0b788)
  line(a+12,y+9,a+15,y+12,0xa0604b)
 }
 if(pressed)box(x+9,y+9,117,4,rim)
 box(x+6,y+12,124,5,shadow);box(x+8,y+12,120,2,rim)
 box(x+4,y+14,6,8,dark);box(x+125,y+14,6,8,dark)
 const v=y+21,j=langBook?96:w.rush?82:57,u=x+67-floor(j/2)
 panel(u-2,v-2,j+4,26,shadow,0xc78047,0x6f3836,shadow)
 box(u,v,j,21,hot?0xffdc8c:0xe1bd86)
 if(!w.rush){if(langBook)center(u+6,v+4,j-12,token,P.ink);else center(u,v+4,j,token,P.ink,2)}
 else{
  let a=w.order[n]*30+10
  center(u+(langBook?6:0),v+4,j-(langBook?12:0),a+(langBook?' – ':' 至 ')+(a+29),P.ink)
 }
 for(let i of [u+3,u+j-4]){box(i-1,v+8,3,3,0x91533a);p(i,v+8,0xffd790)}
 micro(x+18,v-4,String(n+1),hot?C.white:0xffd996)
 if(hot)corners(x,y-3,135,62,C.gold,6)
}
function dropLabor(z){
 if(ui.ask||!g.work)return
 let k=/^work([012])$/.exec(z.id)
 if(k){workStep(+k[1]);return}
}
function nightMail(w,s){
 const drag=ui.down==='envelope'&&ui.dragging
 const address=w.a1[w.pieces[w.step]]
 shiftFrame(w,w.rush?'正寄看收，退信看寄。按头两位投袋。':'看红色邮戳，拖信入袋或点下面的袋口。',0x4c2933)
 // 捆扎好的待寄信，在右手边留出上一件的落戳位置。
 for(let j=0;j<4;j++){
  const x=28+j*3,y=60-j*2
  sheetOf(x,y,75,79,0xc6996e)
  box(x+6,y+6,48,3,0x7f4b43)
 }
 sheetOf(32,54,82,89,0xe9cb99)
 box(36,58,74,19,0x603642)
 center(36,61,74,'第 '+(w.step+1)+' / 6 封',P.light)
 for(let j=0;j<6;j++){
  const a=42+j%3*22,b=88+floor(j/3)*24
  outline(a,b,18,18,0x936051)
  if(j<w.step){
   const ok=w.hits?w.hits[j]===w.pieces[j]:false
   if(ok)tickMark(a+3,b+10,P.blue,11)
   else if(w.hits)for(let v=0;v<2;v++){line(a+3+v,b+3,a+14+v,b+14,P.mark);line(a+3+v,b+14,a+14+v,b+3,P.mark)}
   else box(a+5,b+5,8,8,P.coffee)
  }else if(j===w.step)box(a+4,b+4,10,10,P.mark)
  else micro(a+7,b+6,''+(j+1),P.coffee)
 }
 for(let i=0;i<min(3,6-w.step);i++){
  const x=147-6+i*3,y=51+(2-i)*2
  sheetOf(x,y,194,90,0xe9b588,i)
 }
 const x=145,y=50
 const hot=hit('envelope',x,y,194,90,w.rush?'拖住信封投到正确的邮区':'拖住这封信，投到'+address+'邮袋',()=>{tell('点下方的邮袋，也能直接拖信过去。')},'wire',{drop:dropLabor})
 if(!drag)sortMail(x,y,w.step,w)
 if(hot&&!drag)corners(x-2,y-2,198,94,0xffe396,6)
 // 油印垫、木印柄
 panel(362,98,85,45,ink,0xb28368,0x745563,0x332236)
 panel(366,102,76,35,0x2b1c26,0xf2bc73,0x452532,0x674357)
 box(368,104,72,31,0x7a1f29)
 for(let i=0;i<130;i++)box(ri(369,437),ri(105,133),ri(1,5),1,pick([0x82222a,0x922834,0x922c26]))
 let fall=ui.dim?0:max(0,.23-(ui.t-(s.stamped?.t??-9)))
 let sy=108-R(fall*42),sx=406
 oval(sx,sy+14,33,8,0x441a27)
 panel(sx-28,sy-1,56,14,0x311321,0xd98958,0x74312c,0x56202c);box(sx-26,sy+8,52,3,0x49212c)
 chamfer(sx-24,sy-7,48,9,3,0xe58d50);box(sx-19,sy-6,35,5,0x8e4333)
 poly(0x2c1926,sx-10,sy-7,sx-6,sy-35,sx+7,sy-35,sx+11,sy-7)
 box(sx-5,sy-26,4,18,0x874332);box(sx-4,sy-25,2,11,0xe38d60)
 oval(sx,sy-38,15,13,0x321924);oval(sx,sy-39,13,11,0x7c3129);oval(sx-4,sy-43,6,4,0xbd5b34);box(sx-6,sy-45,4,2,0xffc277)
 const last=s.stamped
 for(let i=0;i<3;i++){
  let x=24+148*i,v=w.order[i]*30+10
  const name=!w.rush?w.a1[i]:v+' 至 '+(v+29)+' 号段'
  let hot=hit('work'+i,x-3,150,141,71,name+'邮袋',()=>workStep(i))
  canvasPouch(x,160,w,i,hot,ui.down==='work'+i)
  if(last?.id===i&&!ui.dim&&ui.t-last.t<.38){
   const k=R((ui.t-last.t)*81)
   windowTo(x+12,130,110,42)
   if(k<32){sheetOf(x+27,141+k,78,34,0xf4d29e);box(x+36,143+k,23,2,last.ok?P.blue:P.mark)}
   windowTo()
  }
 }
 if(last?.step===w.step-1){
  box(256,230,74,22,last.ok?P.blue:0x8b2d2e)
  center(256,235,74,last.ok?'已入袋':'错投',C.white)
 }
 if(drag){
  // 拿起时仍是同一张原尺寸信封，边缘超出桌面就由画框裁掉。
  const a=R(ui.mx-97),b=R(ui.my-94)
  sortMail(a,b,w.step,w)
 }
}
