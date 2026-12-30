// 交班前桌上的夜宵。蒸汽在原格上弯曲，吃掉以后露出碗底的蓝鱼。
function supper(x,y,empty){
 let t=ui.dim?4:ui.t,cer=0xf4c690,ink=0x2f2231,azure=0x4b5273
 seed=250
 oval(x-5,y+45,79,20,0x271524)
 oval(x,y+46,40,11,ink);oval(x,y+45,29,9,0xad6a51)
 oval(x,y+42,29,9,0x85504a)
 for(let j=40;j>=0;j--){
  let w=R(62*sqrt(1-(j/46)**2)),h=R(w*.29)
  oval(x,y+j,w,h,gradient([[0,0xffeac0],[.28,0xf1b578],[.74,0xb47557],[1,0x884c49]],j/40))
 }
 for(let i=0;i<13;i++){
  let a=-1.4+i*.23,u=R(x+59*sin(a)),v=R(y+10+17*cos(a))
  poly(azure,u-3,v,u+3,v,u-3*sin(a),v+8)
  box(u-1,v+2,2,2,cer)
 }
 for(let [w,h,c] of [[64,21,ink],[63,20,0xfbe1b0],[61,19,azure],[59,18,0xfff0c4],[55,15,empty?0xa25a41:0xc96a26],[52,14,empty?0xdda67b:0xed933f]])oval(x,y,w,h,c)
 if(!empty){
  for(let j=0;j<29;j++){
   let u=ri(-37,35),v=ri(-9,10)
   if(u*u/1400+v*v/140>1)continue
   oval(x+u,y+v,ri(4,12),ri(1,3),pick([0xf2b55e,0xfac881,0xffe1a3,0xffc371]))
  }
  for(let j=0;j<13;j++){
   let v=y+ri(-8,9)
   let w=ri(15,36)
   for(let i=-w;i<w;i++){
    p(x+i,v+R(1.3*sin(i*.5+j)),j%2?0xffe4a1:0xc97036)
   }
  }
  for(let i=0;i<22;i++){
   let u=ri(-36,36),v=ri(-8,8)
   box(x+u,y+v,ri(1,3),2,pick([0x677446,0xbd5839,0xd64525,0x697d49]))
  }
  oval(x-19,y-5,16,8,0xcc794a);oval(x-19,y-7,16,8,0xfff0bf);oval(x-18,y-6,9,6,0xf4972f);oval(x-21,y-8,4,2,0xffcd5d)
  for(let i=0;i<3;i++)for(let j=0;j<42;j++){
   let a=R(x-27+i*24+sin(j*.18+t*1.2+i)*4),v=y-12-j
   for(let k=-2;k<=2;k++)glaze(a+k,v,0xffdbb0,.23*(1-abs(k)/3)*(1-j/42)*(1+.43*sin(t*3+i+j*.3)))
  }
 }else{
  oval(x,y,32,10,0xf6d7a6)
  oval(x,y,10,4,azure);poly(azure,x+6,y,x+15,y+5,x+15,y-5)
  p(x-7,y,0xffffff)
 }
 for(let i=0;i<2;i++){
  let a=x+8+i*7,b=y+8,u=x+69+i*12,v=y-53
  for(let j=-2;j<=2;j++)line(a+j,b,u+j,v,[ink,0xffb661,0xb95127,0x81332b,ink][j+2])
  line(u-9,v+9,u-3,v+3,0xffd368)
 }
}
const lifeInfo=()=>[['饱腹',g.hunger],['精力',g.sleep],['健康',g.health],['暴露',g.heat*10]]
function gauges(x,y,w){
 const data=lifeInfo(),lead=langBook?min(92,max(35,...data.map(([s])=>locWidth(lineString(s),true)+5))):35
 const bar=w-lead-(langBook?26:34)
 data.forEach(([label,v],i)=>{
  const a=y+i*17
  type(x,a,label,C.text,0,lead-2)
  box(x+lead,a+3,bar,7,C.black)
  for(let j=0;j<25;j++)box(x+lead+1+floor(j*(bar-1)/25),a+4,max(1,floor((bar-1)/25)-1),5,j<v/4?(i===3?v>=70:v<=25)?C.red:i===3?C.blue:C.gold:C.low)
  right(x+w,a,String(i===3?floor(v):R(v)),C.text)
 })
}
panels.life=s=>{
 deskWood()
 type(28,22,'小满的晚饭',C.text,2,86)
 if(normal())key('attic',118,17,85,22,'回阁楼',openLoft,'lit','放下听筒，回自己的屋子')
 type(28,43,date(g.day)+'　'+hm(g.m),C.gold,0,91)
 if(normal()&&joinedCount())key('relief',122,41,81,18,'请人代班',reliefBook,'charcoal')
 supper(115,118,g.today.food>0)
 gauges(27,188,177)
 sheetOf(226,14,224,239,0xf9e1b3)
 for(let i=0;i<10;i++)oval(229+i*23,15,2,3,0x422433)
 leaveX(430,12)
 type(241,30,'兜里 '+g.purse+' 元',P.ink,0,87);right(418,30,'房租 '+rent(g.day)+' 元',P.coffee,85)
 box(240,48,192,1,P.ink)
 const meals=[['porridge','灶上热粥',g.today.food?'喝过了':'不用钱　饱腹 32'],['meal','鸡蛋面','6 元　25 分　饱腹 58'],['oats','饼干　'+(g.inventory.oats||0)+' 包','立即　饱腹 27'],['tea','浓茶','3 元　5 分　精力 18'],['nap','打个盹','66 分　精力 42'],['bath','热水澡','4 元　35 分　精力 16']]
 meals.forEach(([kind,a,b],i)=>pencil(237,53+i*21,197,a,b,()=>care(kind),kind,false,kind==='porridge'&&!g.today.food?P.mark:P.ink,21))
 type(240,185,normal()?answered(g.day)?'本案已办结':'本案未完':'休息间',P.blue,0,96)
 right(431,185,'余 '+remaining()+' 分钟',P.coffee,89)
 key('city',238,211,73,23,'出门',()=>go('city'))
 key('go',318,209,116,25,normal()?'休息交班':'继续观察',normal()?closeDay:toWatch,'red')
}
panels.report=()=>{
 const a=g.report,c=caseOf(a.day)
 deskWood()
 sheetOf(36,39,205,191,0xbb835d)
 photoClip(48,52,c.lead,a.day,clamp(startAt(a.day),a.at,endAt(a.day)-1),181,136)
 tapeOn(108,31,54)
 type(52,199,cut(c.title,170),P.ink,1)
 tapeBody(162,189,1.6)
 sheetOf(260,14,191,240,0xffe9bf)
 for(let i=0;i<15;i++)oval(267+i*12,14,2,2,0x4f2b33)
 center(268,30,173,'交班单　'+zero(a.day),P.ink,2)
 box(275,48,161,1,P.ink)
 let items=[['接线',a.what],['酬金',a.earned+' 元'],[shadeCredit(a.day)?'减租 '+shadeCredit(a.day)+' 后':'实交房租',a.paid+' 元'],['欠租',g.arrears+' 元'],['错过私事',a.missed+' 件'],['稽查',a.charge?'扣 '+a.charge+' 元':'无扣款'],['结余',g.purse+' 元']]
 for(let i=0;i<items.length;i++){
  const [label,z]=items[i],y=57+i*20
  const col=i===3&&g.arrears||i===4&&a.missed||i===5&&a.charge?P.mark:P.ink
  if(langBook)langPair(275,y,162,label,z,P.coffee,col)
  else{type(275,y,label,P.coffee);right(437,y,cut(z,108),col)}
  dotted(275,y+15,161,P.line)
 }
 key('go',277,209,157,25,ui.drill?'练完回标题':a.critical&&!a.saved?'门外有人':turnBack(g.day)?'有人在敲镜头':g.day===CASES.length?'接最后一通':'次日　'+date(g.day+1),nextShift,'red')
}
panels.morning=s=>{
 const d=s.d,c=caseOf(d),r=ROOM[c.lead],districtInfo=DIST[c.district]
 mornBanner(d,r,s.fold)
 if(s.fold){
  key('spread',386,235,81,23,'展开早讯',back,'lit')
  return
 }
 key('fold',162,235,62,23,'看窗外',()=>{s.fold=true;ui.focus='';fx('mail')},'flat','暂时放下早讯，听听街上在说什么')
 const door=census.find(q=>q.day===d)
 if(door&&!namedLine(door.i)){
  const hot=hit('mapNote',16,165,183,24,'查这户人家的来信',()=>oldWall(door.i))
  shadeBox(16,165,183,24,0x281324,.89)
  box(23,170,20,13,0xffe1a3)
  path(0xb16544,23,171,33,177,42,171)
  oval(33,177,2,2,0xda5535)
  type(50,171,'门牌 '+idFor(door.i)+'　'+door.title,hot?C.white:C.gold,0,145)
 }
 if(tramLive()){
  const who=nextPassenger(c.district),tip=who+(onCar(c.district)?'　说到一半':'　在环线等你')
  const hotCar=hit('car',16,134,183,24,'看南街车票',()=>carArchive(c.district))
  shadeBox(16,134,183,24,0x44172a,.92)
  box(23,140,20,11,0xffbe67);box(23,142,20,2,0xa53d26);dotted(36,140,11,ink,true,2)
  type(50,140,tip,hotCar?C.white:C.gold,0,145)
 }
 if(homeDay(d)===2||kioskOpen()){
  const q=streetSeries[c.district]
  const msg=kioskOpen()?'公话 '+handsetNo(c.district)+' 等你回拨':hm(q[1])+'　注意公话来电'
  const block=hit('boothbook',16,195,183,23,msg,()=>go('boothbook'))
  shadeBox(16,195,183,23,0x1f1428,.88)
  center(16,200,183,msg,block?C.white:C.gold)
 }
 sheetOf(237,11,218,247,0xfce4b5,d)
 box(242,14,1,242,P.faint);box(245,14,1,242,P.line)
 micro(254,21,'NO. '+zero(d)+'     1986',P.coffee)
 right(440,17,climate(d)[0],P.blue,99)
 type(254,35,'雾 港 早 讯',P.ink,3,180-min(72,tw(districtInfo.area)))
 right(440,35,districtInfo.area,P.coffee,72);box(254,54,185,2,P.ink);box(254,58,185,1,P.ink)
 type(254,68,c.title,P.mark,1,184)
 text(254,88,c.story,182,P.ink,4)
 dotted(254,153,182,P.faint)
 const last=g.decisions[d-1]
 let s1=c.index===0?districtInfo.chapter:last?caseOf(d-1).ways[last.pick].later:'前一张委托还夹在手册里，可以回去再查。'
 text(254,159,s1,183,P.blue,4,14)
 key('post',251,222,74,23,'读回信',()=>go('mail'))
 key('go',334,222,105,23,shutterAt(g.cam,d,g.m)?'看看约定':'接班',()=>{if(!shutterAt(g.cam,d,g.m))g.cam=c.lead;go('watch');ui.playing=true;ui.intro=null},'red')
}
panels.notice=()=>{
 let problem=g.report.critical
 slip('门外的人','交班异常')
 type(53,65,({ill:'房东蹲在门口。',rent:'门把手上挂着收据。',watch:'楼梯上整齐的皮鞋声。'})[problem],P.mark)
 text(53,92,({ill:'“眼前发黑了吧？把电话放下，我去叫车。”',rent:'“欠的钱太多了。晚一点，有人来收钥匙。”',watch:'“三次通知都到了。小满，今天起有人替你接电话。”'})[problem]+'\n\n四份人情能请街坊帮一次忙，一局至多两次。也可以接受后果，继续看结局。',369,P.ink,7)
 key('save',51,214,103,22,'回到班前',()=>go('vault'))
 key('carry',160,214,132,22,'请街坊 '+g.trust+'/4',rescue)
 key('go',300,214,126,22,'接受结果',()=>endStory(problem),'red')
}

