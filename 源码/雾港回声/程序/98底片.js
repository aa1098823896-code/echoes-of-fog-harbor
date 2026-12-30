panels.carbon=s=>{
 switch(s.step){
  case 'open':case 'shut':return shutDrawer(s)
  case 'book':return carbonBook(s)
  case 'plates':return platesAtSea(s)
  case 'found':return pullFirstPrint(s)
  case 'photo':return myPhotograph(s)
  case 'index':return findMyVisit(s)
  case 'sealed':return carbonEnvelope(s)
 }
}

// 左页是接线员的账，右页的黑纸好像没有字。抽出来，对着灯看。
function carbonBook(s){
 ledgerBook()
 const a=carbonNote(),n=s.list.length
 type(45,34,'小满',P.mark,5)
 right(218,34,'转接 '+n+' 次',P.coffee)
 box(45,51,173,1,P.mark);box(45,54,173,1,P.rose)
 type(46,64,n?'每接一通，多响一下。':'连试机也多响一下。',P.ink)
 type(46,82,'我以为机器旧了。',P.ink)
 // 小满的蓝铅笔记录下面压着林鹭的红字
 sheetOf(43,110,176,114,0xffcf84)
 tapeOn(103,101,51)
 type(54,122,'小满，找三张底联。',P.coffee,1)
 type(54,139,'照着灯轮流看。',P.coffee,1)
 type(54,156,'找那扇每次都亮的窗。',P.mark)
 type(54,173,'你会认得那个人。',P.mark)
 right(204,200,'林鹭',P.mark)
 path(P.mark,166,215,198,213,208,215)
 const next=s.cuts.findIndex((q,j)=>!(a.seen&1<<j))
 type(264,34,'复写底联',P.ink,1)
 right(420,34,'取样',P.coffee)
 for(let i=0;i<3;i++){
  const q=s.cuts[i],y=54+i*51,seen=!!(a.seen&1<<i)
  const hot=hit('plate'+i,259,y,174,48,'看'+plateNumbers[i]+'片　'+date(q.d)+hm(q.m),()=>readPlate(s,i))
  const c=hot?0xffbd66:seen?0xffe3a6:0xb9c5e7
  box(261,y+4,172,44,0xab7758)
  box(259,y+1,172,45,hot?0x652226:0x191628)
  box(261,y+3,168,41,hot?0x812730:0x302942)
  for(let j=0;j<17;j++)for(let h of [5,39])box(265+9*j,y+h,4,2,0xcca679)
  box(265,y+9,18,26,seen?0xa52a20:0x544f73);type(268,y+16,plateNumbers[i],C.white)
  type(289,y+9,date(q.d),c);right(425,y+9,hm(q.m),c)
  type(289,y+24,q.name,C.white);right(423,y+24,q.port,C.white)
  if(seen)tickMark(274,y+11,C.gold,8)
  if(hot)corners(258,y,175,47,0xffebae)
 }
 key('go',260,210,171,21,next<0?'再对一遍':'取出'+plateNumbers[next]+'片',()=>readPlate(s,max(next,0)),'red')
 leaveX(433,13)
}
function printFrame(x,y,w,h,tint){
 box(x,y,w,3,tint);box(x,y+h-3,w,3,tint)
 for(let i=0;i<2;i++){
  const u=x+i*(w-14)
  box(u,y,14,h,0x130f1d);box(u+1,y,1,h,0x3c3041)
  for(let j=0;j<(h-8)/13;j++){
   const v=y+5+13*j
   box(u+3,v,7,7,0x794836);box(u+3,v,6,5,tint)
  }
 }
}
function printMark(s,j,t){
 const [x,y,hint]=flashWindows[j],q=carbonNote()
 const made=ui.dim?1:ramp(t,0,.26)
 const hot=hit('light'+j,x-17,y-15,35,31,'查看'+hint+'亮起的窗',()=>findWindow(s,j),'object')
 const pick=hot||q.found&&j===myPane||s.mistakes>=3&&j===myPane
 const c=s.wrong===j?0xea4630:pick?0xffab31:0xfff6bf
 const h=10+R(6*made)
 lampBloom(x,y,h,h,0xff8a31,.68)
 // 对焦框在静止档也能认出来。光晕亮度不携带解题信息。
 corners(x-9,y-9,19,18,ink,6);corners(x-8,y-8,17,16,c,5)
 box(x-4,y-4,9,9,0x69381e);box(x-3,y-3,7,7,0xffb937)
 box(x-2,y-2,5,5,c);box(x,y-3,1,7,0xb13328)
 if(pick){
  corners(x-14,y-13,29,26,C.gold,6)
  const w=tw(hint)+6
  box(x-R(w/2),y-29,w,15,C.black);center(x-R(w/2),y-28,w,hint,C.white)
 }
}
function platesAtSea(s){
 const k=s.i,r=s.cuts[k],a=carbonNote(),v=a.seen,t=ui.dim?2:ui.t-s.started
 frame.set(atlasArt.view(r.d,r.m,1.3+k*2.1)) // 当时的一张底片，船、车和灯不动。
 // 显色液压暗窗外的底色，只留下四个框。用原格混色，所有档位图案相同。
 for(let i=25*480;i<204*480;i++){
  const c=frame[i]
  const l=((c>>16)+2*(c>>8&255)+(c&255))/1120
  frame[i]=mix(c,mix(0x171027,0x697da0,l),.64)
 }
 printFrame(0,25,480,179,0x985948)
 for(let j of s.sets[k])printMark(s,j,t)
 box(0,0,480,25,C.black);box(0,24,480,1,0xc58b6e)
 type(14,6,'底联　'+plateNumbers[k],C.gold,1)
 type(92,6,date(r.d)+' '+hm(r.m),C.text)
 type(231,6,r.name,C.white);line(285,11,303,11,C.red);angle(301,11,-1,C.red);type(317,6,r.port,C.text)
 leaveX(448,2)
 box(0,204,480,66,0x241927)
 type(16,211,s.tip||'看过三张底联，点出每一张里都亮的那扇窗。',s.tip?C.gold:C.text)
 key('prev',15,233,61,28,'上张',()=>readPlate(s,mod(k-1,3)),'charcoal')
 for(let i=0;i<3;i++){
  const u=80+i*107,o=s.cuts[i]
  const on=key('plate'+i,u,233,104,28,plateNumbers[i]+'  '+hm(o.m),()=>readPlate(s,i),i===k?'lit':'charcoal')
  if(v&1<<i)tickMark(u+6,243,on||i===k?P.ink:C.gold,7)
 }
 key('next',401,233,64,28,'下张',()=>readPlate(s,mod(k+1,3)),'charcoal')
 right(461,211,[0,1,2].filter(j=>v&1<<j).length+' / 3',C.gold)
}

