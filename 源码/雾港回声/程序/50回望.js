// 镜头第一次被人正眼看见。控制仍在机壳里，目光追随玻璃外的光标。
// 7:00 的封条只能在真实当班时拆，录像页只能读已有的影片。
function shadeLabel(p){
 if(!p)return '没见面'
 if(p.broke!==null)return '拆封'
 return ['拉帘','一角','交带'][p.pick]
}
function drawShutterUI(shade,x,y){
 const {p,z,window:hole,pass}=shade
 const live=!ui.review&&!p.settled&&g.day===z.day&&g.m<z.end
 const detail=z.closeup,caption=hole?'只留「'+detail+'」':'按约停录'
 if(pass){
  let a=p.broke===null?'整段送局':'拆封于 '+hm(p.broke)
  shadeBox(x+49,y+146,152,20,C.black,.84)
  let active=hit('viewPact',x+49,y+146,152,20,'回望　'+z.title,()=>reopenPact(z.i))
  center(x+49,y+150,152,a+'　/　回望',active?C.gold:C.text)
  return
 }
 let hot=hit(live?'breakSeal':'viewPact',x+76,y+21,98,97,live?'拆掉封条　从现在开始送局':'这段录像不能改动',live?()=>breakShade(z):()=>reopenPact(z.i),'object')
 if(hot||ui.inspect)corners(x+77,y+22,96,96,live?C.red:C.blue)
 box(x+35,y+120,181,51,0x1b1123)
 center(x+36,y+124,179,hot&&live?'揭开封条？':caption,hot&&live?C.red:C.gold)
 if(live){
  key('viewPact',x+38,y+142,65,23,'看约定',()=>reopenPact(z.i),'charcoal')
  key('skipShade',x+106,y+142,106,23,'等到 07:24',()=>seekBy(z.end-g.m),'lit','等到约好的时间')
 }else key('returnPact',x+53,y+142,144,23,'回望　'+z.title,()=>reopenPact(z.i),'charcoal')
}
function reverseSet(z,t){
 let l=daylight(23.8,z.night),rt=sceneTime(1428)
 ambient=l.day;ui.inDesk=true;ui.sceneCam=z.c;ui.notes=[]
 apartment(l,rt);surroundings(rt,l);chassis();objects(rt,l);deskPrint();lightRoom(null,l,rt)
 box(...glass,0x100e1b)
 const [x,y,w,h]=layout.反馈
 box(x,y,w,h,0x1e1120);box(x+1,y+h-1,w-2,1,0x906256)
 center(x,y+1,w,'回望　'+idFor(z.i)+'　/　'+z.title,0xffba6f)
 if(hit('vault',86,212,38,14,'存档',()=>go('vault')))corners(86,212,38,14,C.gold,4)
 if(hit('filter',350,213,34,13,'显像　'+OPTO[ui.filter],nextFilter))corners(350,213,34,13,C.gold,4)
 for(let j=0;j<4;j++){
  let v=R(2+abs(sin(t*3.8+j*1.1))*6)
  box(385+j*5,28+8-v,3,v,j===3?C.gold:C.red)
 }
}
function composeAperture(s,z,shot,state){
 const list=detailsOf(z.c)
 type(74,25,'留哪一角？',C.gold)
 right(375,25,'只有一次机会',C.light)
 text(75,44,z.riddle,333,C.text,2,14)
 for(let k=0;k<3;k++){
  const [a,b,w,h,n]=list[k],x=68+116*k,y=79
  const hover=hit('aperture'+k,x,y,111,91,n,()=>findAperture(s,k),'object')
  box(x,y,111,91,hover?C.gold:0x432e37)
  blit(shot.image,250,x+2,y+2,107,67,clamp(0,R(a+w/2)-53,143),clamp(0,R(b+h/2)-33,106))
  let u=x+2+a-clamp(0,R(a+w/2)-53,143),v=y+2+b-clamp(0,R(b+h/2)-33,106)
  corners(u,v,w,h,hover?C.gold:C.text,5)
  center(x,y+73,111,n,hover?C.black:C.text)
 }
 key('cancel',68,180,80,25,'先等等',()=>turnScene(s,1),'charcoal')
 const k=zones.findIndex(x=>x.id==='aperture0'),vis=zones.slice(k,k+3).findIndex(q=>q.id===ui.focus||!ui.focus&&inBox(q.r,ui.mx,ui.my))
 const what=vis>=0&&inspectedAt(z.c,vis)?list[vis][5]:state.tip?list[z.k][5]:'仔细看过这间屋？找一件对得上的东西。'
 text(156,177,what,255,state.tip?C.gold:C.light,2,15)
}
panels.reverse=s=>{
 const z=returnsOfLight[s.i],state=seekEyes(z.i),p=agreement(z.i),t=ui.dim?1.7:ui.t
 reverseSet(z,t)
 const shot=studio.drawCamera(z.c,z.night,1428)
 if(s.stage===2)return composeAperture(s,z,shot,state)
 const elapsed=ui.dim?9:ui.t-ui.turn
 blit(shot.image,250,67,19,197,157,27,3)
 shadeBox(67,19,197,157,0x1e162a,.39)
 windowTo(67,19,197,157);xrayPortrait(z,t,elapsed,s);windowTo()
 shadeBox(70,22,29,13,C.black,.82)
 box(74,27,4,4,C.red);micro(82,26,idFor(z.c),C.white)
 corners(68,20,195,155,0xbe835e,6)
 type(274,25,RNAME(z.c),C.gold,1)
 box(271,43,136,1,0x774048)
 let who=state.call,body=z.first
 if(s.stage===1){
  who=s.wrong?'算了，你没看清。别再猜了。':state.cue
  body=s.wrong?'我只想把帘子拉上。七点二十四，我亲手掀开。':'明早七点到七点二十四。拉上帘子好吗？实在为难的话，我可以留一角给你。'
 }
 if(s.stage===3){
  who=['好，我信你。','记得把镜头对准「'+z.closeup+'」。','连这会儿你都要拍吗？'][p.pick]
  body=['明天来看吧。那二十四分钟里，不会有人出现在你的屏幕上。','答应我，别往旁边看。'+(p.fee?'房租我给你分担 '+p.fee+' 元。':'下回轮到你，我也会替你说话。'),'局里找你结了十四元。我说的话你可以交过去，别在上面添字。'][p.pick]
 }
 let lines=textRows(who,132,3)
 text(274,51,who,132,0xe7a280,3,14)
 text(274,56+min(lines.length,3)*14,body,132,C.text,6,15)
 if(s.stage===0){
  key('go',68,181,344,24,'我在听',()=>turnScene(s,1),'lit')
 }else if(s.stage===1){
  key('shade0',68,181,s.wrong?171:107,24,'拉上帘子',()=>proposeShade(s,0),'lit')
  if(!s.wrong)key('bargain',178,181,114,24,'只拍一角',()=>turnScene(s,2),'charcoal')
  key('shade2',s.wrong?242:295,181,s.wrong?170:117,24,'交给电话局',()=>proposeShade(s,2),'red')
 }else key('go',68,181,344,24,'挂断　/　明早见',nextShift,'lit')
}
panels.pledges=s=>{
 journalStrip('pledges')
 const i=s.i??district(g.day),z=returnsOfLight[i],p=agreement(i),list=returnsOfLight
 type(44,31,'回望',P.mark,1)
 right(216,31,'守约 '+keptCount()+' 次',P.coffee)
 for(let j=0;j<list.length;j++){
  let l=list[j],entry=agreement(j),past=g.day>l.night
  pencil(42,49+15*j,176,idFor(j)+' '+(entry?l.title:DIST[j].area),entry?shadeLabel(entry):past?'错过':'',()=>s.i=j,'pact'+j,j===i,past&&!entry?P.coffee:P.ink,15)
 }
 const a=258
 type(a,33,p?z.title:DIST[i].area,P.ink,1)
 if(!p){
  right(428,33,date(z.night),P.mark)
  box(a,53,169,2,P.line)
  text(a,68,g.day>z.night?'交班那晚，没人来敲玻璃。':'每个街区的第二个夜里，会有一个人走到镜头前。前两班里，至少替人接通一次、听过一次实情或办妥一件私事。',168,P.ink,6,17)
  text(a,181,'兑现六次承诺，再听一回最后一通里的拔线声。',166,P.blue,3,15)
  return
 }
 right(428,33,RNAME(z.c),P.mark)
 box(a,51,169,1,P.line)
 type(a,58,date(z.day)+'　07:00—07:24',P.coffee)
 let outcome=!p.settled?z.first:recorded(p)?z.open:p.pick===1?z.focus:z.blind
 text(a,81,outcome,169,P.ink,5,15)
 let addendum=p.broke!==null?hm(p.broke)+' 揭封。此前的画面保留空白。':p.pick===2?'交局，当场领了十四元。':p.settled?z.after:p.pick===1?'只拍「'+z.closeup+'」。'+(p.fee?'本班房租省 '+p.fee+' 元。':''):'守约能减低暴露，增加一份信任。'
 text(a,158,addendum,168,P.blue,3,15)
 if(g.day>=z.day&&!g.final&&!g.report&&!g.end)key('go',a,208,169,23,'调出当时的画面',()=>followLight(z),'blue')
 else type(a,210,g.end||g.final?'封存的回望':'清晨开机后可调录像',P.mark)
}
