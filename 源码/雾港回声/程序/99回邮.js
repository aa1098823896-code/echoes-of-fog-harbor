// 只有一枚八分邮票。不选收件人也能拿起听筒。挂断前都能改。
const carbonFaces=['低头','侧耳','抬头']
function carbonPrint(x,y,q,k){
 sheetOf(x-6,y-6,256,190,0xffebc5)
 blit(selfPrint.show(q,k),244,x,y,244,162)
 outline(x-1,y-1,246,164,0x4e3036)
 type(x+2,y+167,date(q.d)+'  '+hm(q.m),P.coffee)
 right(x+242,y+167,'第零号　'+(k+1)+'/3',P.mark)
}
function pullFirstPrint(s){
 const q=carbonSlip(s.focus),t=ui.dim?4:ui.t-s.started
 const k=t<.72?0:t<1.39?1:2
 deskWood()
 seed=4
 // 从未洗出的底片上揭开遮光纸。
 sheetOf(32,39,259,180,0xffb977);sheetOf(206,61,245,180,0xe8b878)
 sheetOf(249,21,193,211,P.light)
 for(let i=0;i<13;i++)dotted(270,36+15*i,155,0xc18465)
 carbonPrint(32,44,q,k)
 tapeOn(65,30);tapeOn(222,30,45)
 box(6,4,140,22,0x18101b)
 type(16,9,'小满　/　第零号',C.gold)
 stampMark(303,41,'留档')
 type(302,81,'你认得那两枚发夹。',P.ink)
 text(302,107,'接通的那一瞬间，机壳里的小镜头对着你连拍了三张。',120,P.ink,4,16)
 type(302,178,'簿子里有张邮票。',P.mark)
 type(302,198,'刚好能寄一封信。',P.mark)
 const next=()=>{drawerChanged(s,'photo');fx('mail')}
 const hot=hit('print',27,38,256,190,'看看当时的自己',next,'object')
 if(hot)corners(25,36,260,194,C.gold)
 key('go',289,234,145,25,'看看那时的我',next,'lit')
 leaveX(445,8)
}
function postage(x,y,c=0x9a302a){
 for(let i=0;i<10;i++)for(let b of [0,36])box(x+4*i,y+b,3,3,0xffe2af)
 for(let i=0;i<9;i++)for(let u of [-2,38])box(x+u,y+3+4*i,3,2,0xffe2af)
 box(x,y+2,39,35,0xffe2af)
 box(x+2,y+3,35,32,c)
 box(x+4,y+5,31,28,0xffd68f)
 box(x+5,y+6,29,26,c)
 // 海岬灯塔与两条浪花，票值八分。
 micro(x+26,y+7,'8',whitePaper)
 poly(whitePaper,x+8,y+27,x+10,y+24,x+12,y+15,x+17,y+15,x+19,y+24,x+25,y+27)
 box(x+10,y+18,10,3,c)
 line(x+11,y+14,x+18,y+14,whitePaper)
 box(x+12,y+11,5,2,whitePaper);p(x+14,y+9,whitePaper)
 line(x+10,y+12,x+6,y+11,whitePaper);line(x+18,y+12,x+23,y+10,whitePaper)
 box(x+8,y+29,22,1,whitePaper);box(x+12,y+31,8,1,whitePaper)
}
const whitePaper=0xffe2af
function myPhotograph(s){
 const d=s.focus,q=carbonSlip(d),a=carbonNote(),n=s.list.length,who=echoNames(d)
 deskWood()
 // 底片套连在一起，可以从首张试机照翻到最后一次拨号。
 box(0,0,480,29,0x160e1f);type(14,9,'第零号',C.gold,1)
 key('prev',90,2,63,24,'上张',n?()=>indexPhoto(s,-1):null,'navy')
 center(156,9,53,(s.list.indexOf(d)+2)+'/'+(n+1),C.text)
 key('next',211,2,63,24,'下张',n?()=>indexPhoto(s,1):null,'navy')
 key('book',295,2,70,24,'底联',()=>drawerChanged(s,'book'),'navy')
 key('index',364,2,72,24,'找人',n?()=>{s.area=d?district(d):district(s.list[0]);drawerChanged(s,'index')}:null,'navy')
 leaveX(445,4)
 carbonPrint(20,43,q,s.take)
 for(let j=0;j<3;j++){
  const x=14+j*86
  key('take'+j,x,235,83,24,carbonFaces[j],()=>{s.take=j;fx('snap')},j===s.take?'lit':'charcoal')
 }
 sheetOf(281,37,181,190,0xffdfae)
 type(294,51,d?q.name:'试机',P.ink,2)
 if(d)right(450,51,q.port,P.blue)
 else right(450,51,'九月三日',P.coffee)
 if(d){line(358,55,375,55,P.mark);angle(374,55,-1,P.mark)}
 dotted(293,69,156,P.coffee)
 type(294,77,cut(q.task,159),P.mark)
 text(294,98,d?q.line:'你对着话筒轻轻咳了一声。那是你上班第一天。',157,P.ink,3,15)
 if(d){
  type(294,145,q.way+'  '+q.paid+'元',P.coffee)
  if(q.extra)right(449,145,q.extra,P.blue)
 }
 dotted(293,165,156,P.coffee)
 if(a.to!==-1){
  type(294,176,'信封　'+homeCarbon(),P.mark)
  type(294,199,carbonFaces[a.take]+'的照片',P.ink)
  key('tear',396,193,53,23,'取回',()=>{a.to=-1;fx('mail')},'ghost','从信封里取出照片')
 }else{
  postage(408,176)
  type(294,179,'八分钱。',P.mark)
  type(294,198,'只够寄一张。',P.ink)
 }
 const same=a.to===d&&s.take===a.take
 key('go',281,235,121,24,same?'查看信封':d?'寄给'+who:'寄给自己',()=>same?drawerChanged(s,'sealed'):sendCarbon(s,d),'lit')
 key('finish',406,235,56,24,'回去',back,'charcoal','回到听筒旁')
}
function findMyVisit(s){
 const z=s.area
 frame.set(atlasArt.view(48,1300,ui.dim?7:floor(ui.t*12)/12))
 box(0,0,237,25,0x180f1c);box(0,24,237,1,0x9d4c32)
 type(12,6,'只找你接过的电话。',C.text)
 key('prev',279,2,54,22,'上区',()=>{s.area=mod(z-1,12);ui.focus=''},'charcoal')
 key('next',337,2,54,22,'下区',()=>{s.area=mod(z+1,12);ui.focus=''},'charcoal')
 leaveX(449,2)
 for(let i=0;i<12;i++){
  const [, ,u,v]=atlasArt.pins[i],hot=hit('area'+i,...atlasAreas[i],DIST[i].area,()=>{s.area=i;fx('tick')},'object')
  const name=DIST[i].area,now=i===z
  if(hot||now){box(u-26,v-8,52,18,now?P.mark:C.black);center(u-26,v-5,52,name,C.white)}
  else chartWord(u-24,v-5,48,name,checked(i)?C.white:C.dim)
  for(let j=0;j<4;j++){
   box(u-17+j*9,v+8,8,5,C.black)
   box(u-16+j*9,v+9,6,3,answered(4*i+j+1)?C.gold:0x59344b)
  }
 }
 box(0,232,480,38,C.black)
 const pick=d=>{s.focus=d;drawerChanged(s,'photo');fx('press')}
 key('self',5,237,74,28,'试机照',()=>pick(0),'charcoal','那张给自己的照片')
 for(let i=0;i<4;i++){
  const x=85+i*98,d=4*z+i+1
  key('who'+i,x,237,94,28,answered(d)?RNAME(caseOf(d).lead):'未接通',answered(d)?()=>pick(d):null,d===s.focus?'lit':'charcoal')
 }
}
function carbonEnvelope(s){
 deskWood()
 const a=carbonNote(),name=homeCarbon()
 const t=ui.dim?1:ramp(ui.t-s.started,0,.52)
 const x=58,y=R(48+8*t)
 sheetOf(x,y,362,167,0xf8cc86)
 box(x,y+136,362,2,0xb33d27)
 for(let i=0;i<6;i++){
  let b=x+17+20*i
  outline(b,y+13,17,18,P.mark)
  center(b,y+16,17,('86'+zero(a.to?district(a.to)+1:0)+zero(a.to))[i],P.ink)
 }
 type(x+44,y+62,'雾港　'+(a.to?DIST[district(a.to)].area+'　'+ROOM[caseOf(a.to).lead].spot:'阁楼'),P.coffee)
 type(x+46,y+85,name,P.ink,6);type(x+190,y+85,'亲启',P.mark,1)
 line(x+46,y+105,x+245,y+105,P.coffee)
 type(x+219,y+116,'阁楼　小满',P.coffee)
 postage(x+304,y+14)
 for(let i=0;i<6;i++)line(x+260,y+73+i*4,x+346,y+72+i*4,0xd98f55)
 box(0,0,480,27,C.black)
 type(19,7,'“这回，轮到你看我。”',C.text)
 box(0,233,480,37,C.black)
 type(20,246,'挂断后寄出。',C.gold)
 key('edit',187,239,100,24,'再换一张',back,'navy')
 key('go',300,239,158,24,'回到听筒旁',()=>{s.step='photo';back()},'lit')
 leaveX(446,3)
}
