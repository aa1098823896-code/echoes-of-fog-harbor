// 熄灯之前，夹在名片背后的十秒录像。画面仍占 250 × 173 格，右侧相纸只写观察，不缩放现场。
function tenDeck(s,frameNo){
 const {c,d,m}=s
 panel(7,11,272,249,ink,0x816775,0x302639,0x21172a)
 panel(9,9,269,246,ink,0xbb8b72,0x564657,0x281e2e)
 for(let x of [15,268])for(let y of [17,247])screwAt(x,y)
 box(24,14,228,15,0x2c2133);box(25,15,227,1,0x110d18)
 for(let x=32;x<68;x+=5)box(x,18,2,8,0x1a141e)
 micro(81,19,'10 SEC',0xffb172)
 for(let i=0;i<14;i++)box(131+i*5,19,3,5,i>frameNo*14/120?0x5a4144:i<10?0xe68435:0xf64c30)
 micro(214,19,'86',0xffc272);micro(229,19,zero(c+1),P.light)
 panel(14,31,258,181,ink,0x231b2a,0x0f0b17,0xc1957c)
 blit(studio.drawCamera(c,d,m+frameNo/12).image,250,18,35,250,173)
 const touch=hit('frame',18,35,250,173,s.move?'定格':'播放这段',()=>playFilm(s),'object')
 if(touch)corners(18,35,250,173,C.gold)
 box(25,215,236,12,0x1c1622)
 const mark=pickedScene(c)
 for(let i=0;i<24;i++)box(31+R(i*9.65),216,1,i%6?3:6,0x9c7e83)
 const at=f=>31+R(f*222/119)
 const drag=hit('trim',19,211,248,19,'拖动，左右键逐格',()=>fixFilm(s,(ui.mx-31)*119/222),'slider',{nudge:n=>fixFilm(s,filmFrame(s)+n)})
 box(31,222,223,2,0x5b414b);box(31,222,at(frameNo)-30,2,0xba5538)
 if(mark)box(at(mark.f)-1,215,3,10,P.light)
 panel(at(frameNo)-3,213,8,15,ink,0xf7f2ca,drag?0xe39e52:0xff7340,0xbd3e26)
 key('playTen',24,230,65,19,s.move?'暂停':'播放',()=>playFilm(s),s.move?'charcoal':'lit')
 key('reset',92,230,53,19,'重看',()=>{fixFilm(s,0,true);fx('press')},'charcoal')
 box(149,230,109,19,0x221626)
 center(149,233,109,date(d)+' '+hm(m+frameNo/12),0xffc781)
}
panels.dayFilm=s=>{
 const {c,d,m}=s,q=heldMoments[c],mark=pickedScene(c),album=!!s.album
 const locked=!!(g.end||g.report||g.final)
 deskWood()
 if(!barAvailable(g,c,d,m)){
  slip('这格没有影像')
  text(54,72,'这十秒里有一段留给了屋主，或当时有人在阁楼代班。',340,P.ink,4)
  key('go',310,215,111,20,'收回旧带',back,'red')
  return
 }
 const f=filmFrame(s)
 s.displayed=f
 tenDeck(s,f)
 sheetOf(288,20,183,238,0xa16246)
 sheetOf(285,16,183,239,0xffe7bc,c)
 box(286,18,181,21,P.blue)
 type(294,22,mark?'记得这一刻':'十秒日常',P.light,1)
 leaveX(447,9)
 for(let j=0;j<3;j++){oval(286,64+j*85,3,4,0xa97847);oval(285,64+j*85,3,3,0x372133)}
 if(langBook&&tw(RNAME(c),1)+tw(ROOM[c].spot)>154){
  center(291,40,170,RNAME(c),P.mark,1)
  center(291,52,170,ROOM[c].spot,P.coffee)
 }else{
  type(296,48,RNAME(c),P.mark,1)
  right(456,48,ROOM[c].spot,P.coffee)
 }
 dotted(296,65,160,P.faint)
 if(mark||locked){
  const bw=langBook?clamp(44,locWidth(lineString('回定格'),true)+10,76):68
  type(296,74,q[0],P.blue,1,mark?158-bw:158)
  if(mark)key('recall',457-bw,70,bw,20,'回定格',()=>fixFilm(s,mark.f),'ghost')
  for(let j=0;j<7;j++)box(296,106+j*15,160,1,0xe4bd93)
  text(296,94,'“'+q[6]+'”',160,P.ink,7,15)
  const deck=keptScenes()
  if(deck.length>1&&mark&&album){
   key('older',293,201,45,20,'上一位',()=>switchMoment(s,-1),'ghost')
   center(338,205,74,(deck.indexOf(c)+1)+' / '+deck.length,P.coffee)
   key('newer',413,201,45,20,'下一位',()=>switchMoment(s,1),'ghost')
  }else if(deck.length>1&&mark)key('album',296,200,160,20,'翻看 '+deck.length+' 段定格',()=>{s.album=true},'ghost')
  else type(296,202,mark?'记在你的名片里':'这段只供回看',P.coffee)
  const from=ui.history.at(-1)?.[0]
  key('go',295,225,163,21,from==='guideBox'?'回去打个招呼':from==='ending'||from==='after'?'回到尾声':'合上名片',back,'red')
  return
 }
 if(s.hint){
  type(296,75,'画面口述',P.mark,1)
  text(296,98,q[5],158,P.ink,7,15)
  key('go',295,221,161,23,'回去再选',()=>s.hint=false,'red')
  return
 }
 text(296,73,q[1],160,P.ink,3,14)
 for(let j=0;j<3;j++){
  const y=117+j*25
  box(294,y,163,22,s.wrong===j?0xf5c397:0xedc89d)
  const hot=hit('choice'+j,294,y,163,22,'我看见'+lineChoice(c,j),()=>noteLife(s,j))
  if(hot)box(294,y,163,22,P.blue)
  micro(301,y+8,String(j+1),hot?C.gold:P.coffee)
  const choice=langBook?cut(lineChoice(c,j),138):lineChoice(c,j)
  type(315,y+5,choice,hot?P.light:P.ink)
  if(s.wrong===j)line(315,y+10,315+tw(choice),y+10,P.mark)
 }
 text(296,195,s.wrong!=null?'没对上。拖动旧带看看。':'记住了，也许能请对方帮你引路。',163,s.wrong!=null?P.mark:P.coffee,2,13)
 key('hint',294,225,81,21,'画面口述',()=>{s.hint=true;fixFilm(s,filmFrame(s))},'ghost')
 key('go',382,225,76,21,'收起',back,'blue')
}
function stillTag(c,x,y,w){
 if(!normal())return false
 const ready=dailyBar(c)
 if(!ready)return false
 key('glimpse',x,y,w,19,pickedScene(c)?'看定格':'十秒日常',()=>openMoment(c),'blue',RNAME(c)+'的十秒日常，重看曾经发生过的一刻')
 return true
}
