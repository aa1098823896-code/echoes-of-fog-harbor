// 南街车站，路线牌保留本局的每一张票。票能翻面，过去的答复不再收费。
panels.departures=s=>{
 const i=s.i,t=ui.dim?1:ui.t,z=tramTales[i],x=onCar(i),who=nextPassenger(i)
 const due=tramLive(i),a=due&&!!x,b=carFlipped(i),later=g.day<carOpen(i)
 lineOfTram(i,t*.3,1055)
 for(let j=0;j<16;j++){
  box(j*31,180,29,71,0x532c37);box(j*31,179,29,1,0xb75843)
  dotted(30*j+7,189,36,0x442337,true)
 }
 box(0,144,480,36,nightRail)
 for(let j=0;j<480;j+=14)box(j,150,12,6,0xc88443)
 for(let x of [54,176]){box(x,29,10,147,0x311424);box(x+1,28,3,147,0xb55535)}
 beam(10,13,212,145,ink,0x553141,0x371d30,0xad613c)
 chamfer(14,18,204,134,3,0x211828)
 box(18,24,196,25,0x992426)
 if(langBook)langPair(26,31,179,'环 线 慢 车',carCount()+' / 12',C.white,C.gold)
 else{type(27,31,'环 线 慢 车',C.white,1);right(204,31,carCount()+' / 12',C.gold)}
 const byNumber=langBook&&DIST.some(d=>locWidth(gameText(d.area.slice(0,2)),true)>39)
 for(let j=0;j<12;j++){
  let l=24+(j%4)*46,y=58+floor(j/4)*30,open=j<=district(g.day),current=j===i
  if(j%4<3)box(l+37,y+10,13,1,0x9d6658)
  const h=hit('line'+j,l-2,y-3,45,27,DIST[j].area+'　'+tramTales[j].title,open?()=>s.i=j:null)
  if(current||h)box(l,y-1,41,21,h?0xffc38b:0xefab58)
  const short=DIST[j].area.slice(0,2)
  center(l,y+4,41,byNumber?idFor(j):short,current||h?P.ink:open?C.text:C.dim)
  if(byNumber)langHint(l,y-1,41,21,gameText(DIST[j].area))
  if(carFlipped(j))tickMark(l+33,y,0xea4a27,6)
  else if(tramLive(j)){oval(l+34,y+1,3,3,C.red);p(l+34,y,0xffe034)}
 }
 for(let x of [16,212])screwAt(x,53)
 for(let j=0;j<26;j++)box(0,184+3*j,480,3,mix(0x602a31,0x1a1324,j/23))
 let u=R(mod(498-t*36,785))-385
 if(u<240)streetCar(u,168,2)
 sheetOf(236,14,224,241,0xda8e58)
 sheetOf(231,10,224,241,P.paper)
 box(233,13,220,29,0xa83329)
 if(langBook){
  center(238,22,73,'南街',P.light)
  center(312,22,17,'→',C.gold)
  center(331,22,104,DIST[i].area,P.light)
 }else{type(244,22,'南街',P.light,3);type(283,22,'→',C.gold);type(309,22,DIST[i].area,P.light,3)}
 leaveX(439,5)
 type(244,53,z.title,P.ink,1,195)
 type(244,73,passengerOf(i)[1]+'　'+who,P.mark,0,165)
 micro(langBook?414:389,76,langBook?idFor(i):'NO.'+idFor(i),P.coffee)
 dotted(241,93,201,P.coffee)
 const detail=due?x?'票已买好，车上那句话还没讲完。可以接着聊。':passengerOf(i)[2]:b?z.choices[x.vote][2]:later?'下一班起，这里会有个跟你一路的人。':z.miss
 const long=langBook&&textRows(detail,193,4).length>4
 text(244,long?98:102,detail,193,P.blue,long?5:4,long?13:15)
 dotted(242,167,199,P.coffee)
 type(244,175,date(carOpen(i))+' 至 '+date(carLast(i))+' 交班前',P.coffee,0,195)
 type(244,194,due?a?'已付车费　不会再扣':(g.today.ride?'今日已绕路一趟':'坐车 50 分钟　'+tramFee(i)):b?(langBook?'':'当时　')+z.choices[x.vote][0]:later?'还没到站':'已经开走了',P.ink,0,195)
 if(due){
  const available=a||!g.today.ride
  key('go',243,215,200,25,a?'接着谈':!available?'今天已坐过车':'跟'+who+'坐一程',available?()=>a?tramEnter(i):payToRide(i):null,available?'red':'paper')
 }else key('go',243,215,200,25,b?'重温车上对话':'收起这张车票',b?()=>tramEnter(i,true):back,b?'red':'paper')
 box(0,216,220,54,0x211627)
 type(16,222,date(g.day)+'　已到'+DIST[district(g.day)].area,C.gold,0,199)
 key('prev',15,240,55,21,'前站',i>0?()=>s.i--:null,'charcoal')
 key('here',75,240,80,21,'这一站',()=>s.i=district(g.day),'charcoal')
 key('next',160,240,52,21,'后站',i<district(g.day)?()=>s.i++:null,'charcoal')
}
// 红绳既能直接点也能向下拉。手柄按下时跟随指针，不要求脚本式计时。
function stopRope(s,t,y,puzzle){
 const x=456,a=ui.down==='cord'
 let home=y+(a?clamp(0,ui.my-y,44):0)+(s.ring&&ui.t-s.ring<.37&&!ui.dim?R(19*sin(PI*(ui.t-s.ring)/.37)):0)
 const hot=hit('cord',436,y-23,42,47,'拉铃，请司机停车',puzzle?()=>tryBell(s):null,'wire',{drop:q=>{if(q.id==='pull')tryBell(s)}})
 if(puzzle&&a)hit('pull',380,y+24,100,130,'松手拉铃',()=>tryBell(s))
 const col=hot||a?0xffc53e:0xff5530
 for(let j=0;j<3;j++)box(x+j-1,0,1,home-7,[0x57162b,0xdf842c,0xffc76c][j])
 for(let u=15;u<home-12;u+=6)box(x-1,u,2,2,0xa62c27)
 chamfer(x-6,home-18,13,9,2,C.black);box(x-4,home-17,9,7,0xb96e44);box(x-4,home-15,9,2,0xffca80)
 for(let r of [4,2])for(let j=0;j<54;j++){
  let u=R(x+10*sin(TAU*j/54)),v=R(home+11*cos(TAU*j/54))
  oval(u,v,r,r,r===4?ink:col)
  if(r===2&&j>15)p(u,v-1,0xffcc79)
 }
 if(puzzle){
  if(!a){
   const w=langBook?clamp(36,tw('拉铃')+6,64):36
   box(475-w,home+23,w,19,0x8b2730);center(475-w,home+26,w,'拉铃',C.white)
  }
  if(hot||a)corners(437,home-21,39,40,C.gold)
 }
}
function slowOnGlass(i,x,s,t,elapsed){
 const off=ui.dim||s.from==null||x.step!==3?1:ramp(elapsed,0,.66)
 if(off<1&&s.from!==x.pos)railStop(i,x,s.from,t,-s.dir*260*off)
 railStop(i,x,x.pos,t,s.dir?s.dir*260*(1-off):0)
}
function tramDialogue(s,x,elapsed,t){
 const i=s.i,z=tramTales[i],person=nextPassenger(i),k=x.step
 if(k===4){
  nightCaption('到了'+z.stops[x.pos]+'。你想怎么帮'+person+'？',18,169,439)
  for(let j=0;j<3;j++){
   const y=193+j*23,msg=carTerms(i,j,x),title=z.choices[j][0]
   const hot=hit('vote'+j,19,y,438,22,title+'　'+msg,()=>answerTram(s,j))
   if(hot)box(18,y,440,22,0x8b352d)
   type(25,y+5,langBook?String(j+1):['一','二','三'][j],hot?C.white:C.gold)
   if(langBook)langPair(44,y+5,405,title,msg,C.text,hot?C.white:0xe6b883)
   else{type(52,y+5,title,C.text);right(449,y+5,msg,hot?C.white:0xe6b883)}
   dotted(18,y+21,440,0x754251)
  }
  return
 }
 if(k===3){
  const {lead,side}=carHint(i,x),which=tramSign(i,x,x.pos)
  const rope=z.mark[lead]+'　'+(i>7?'灯号 ':'')+z.side[side]
  if(langBook){
   const w=min(88,tw('找站'))
   nightCaption('找站',18,165,w)
   langPair(26+w,167,432-w,rope,(x.pos+1)+' / 3',C.text,C.gold)
  }else{
   nightCaption('找站',18,165)
   type(82,167,rope,C.text)
   right(458,167,'沿途 '+(x.pos+1)+' / 3',C.gold)
  }
  const label=s.inspect??ui.dim
  const ask=s.why|| (label?'窗外是'+z.mark[which[0]]+'，'+(i>7?'灯号为':'旁边有')+z.side[which[1]]+'。':i>7?'看站牌下的图案和灯管的长短，认准了就拉铃。':'从窗外找上面两样东西，认准了就拉右边的红绳。')
  text(20,193,ask,441,s.why?0xffb48a:C.text,2,15)
  key('prev',17,234,76,24,'上一个',()=>carAdvance(s,-1),'charcoal')
  key('next',98,234,77,24,x.pos===2?'绕回来':'下一站',()=>carAdvance(s,1),'charcoal')
  key('peek',180,234,82,24,label?'看窗外':'读招牌',()=>{s.inspect=!label;s.why=''},'charcoal')
  key('hear',266,234,83,24,'再问一遍',()=>tramStep(s,2),'flat')
  key('go',354,234,106,24,'拉铃下车',()=>tryBell(s),'lit')
  return
 }
 const name=k===5?'下车以后':k===0?passengerOf(i)[1]+'　'+person:person
 const out=s.reader?'重看　':''
 const head=k===5?z.choices[x.vote]?.[0]:k===1?tramTales[i-4].title:k===2?tramFacts(i,x):z.title
 // 分别匹配首案分支和本人的请求，保留词界。当译文多出一行时只向上多占十四格。
 const join=langBook&&(langLatin()||gameLang==='ko')?' ':''
 const words=k===0?z.at:k===1?z.recall[x.past]:k===2?z.source[x.source]+join+z.ask:z.choices[x.vote][1]
 const long=langBook&&textRows(words,441,3).length>3,top=long?151:165
 if(langBook){
  nightCaption('',20,top)
  langPair(20,top+2,438,name,out+head,C.gold,C.light)
  dotted(20,top+20,440,0x774354)
 }else{nightCaption(name,20,165);right(458,167,out+head,C.light)}
 text(20,top+26,words,441,C.text,long?4:3,14)
 if(k===5){
  key('again',18,236,82,23,'重听',()=>{if(s.reader)tramStep(s,0);else{ s.reader=true;s.show={...x,step:0};tramStep(s,0) }},'charcoal')
  key('go',346,236,113,23,'回到站台',()=>{if(ui.history.at(-1)?.[0]==='departures')back();else go('departures',{i},true)},'lit')
  if(s.reader||i>=8)key('later',208,236,129,23,'看后来',()=>ask(person,z.choices[x.vote][2],()=>{},'记住了','合上'),'flat')
  else type(113,241,'下次碰面　'+date(carOpen(i+4))+' 起',C.gold,0,228)
 }else{
  if(k)key('prev',18,236,80,23,'前一句',()=>tramStep(s,k===2&&i<4?0:k-1),'flat')
  else type(20,241,date(x.day)+'　'+DIST[i].area,C.light,0,315)
  if(k===2)key('prop',111,236,173,23,(x.flipped?'看正面':'翻过来')+'　'+z.item,()=>{x.flipped=!x.flipped;fx('tick')},'charcoal')
  key('go',349,236,110,23,k===0?'挨着坐下':k===1?'说说今天':'看窗外',()=>tramStep(s,k===0&&i<4?2:k+1),'lit')
 }
}
panels.carriage=s=>{
 const x=tramView(s),i=s.i,t=ui.dim?1:ui.t
 if(!x)return
 const k=x.step,elapsed=max(0,ui.t-s.begin)
 let at=k===3||k===4
 lineOfTram(i,t,x.m,0,at)
 if(at)slowOnGlass(i,x,s,t,elapsed)
 tramFrames(t,i,at)
 stopRope(s,t,93,k===3)
 const voice=(k===1||k===2)&&elapsed<4.5
 tramPortrait(106,83,i%4,t,voice,k===3||k===4,k===5)
 if(k===2)showProof(i,x,s,elapsed,t)
 tramDialogue(s,x,elapsed,t)
 leaveX(444,6)
}
