// 旧事来自住户口述，和真实录像分柜保存。可用鼠标拖动胶片，也可逐帧走。
// 已选中的底片仍可重看，处理单永远保留玩家按下快门的那一刻。
panels.negativeStory=s=>{
 const z=census[s.i],a=ledgerLine(s.i),found=a.frame!==null,f=scanTime(s)
 s.displayed=f
 const [m,n,u,v,w,h]=z.mark,good=inMemory(z,f)
 const jump=i=>pinTime(s,scanTime(s)+i)
 const locate=()=>{s.hint=min(2,s.hint+1);s.miss='';if(s.hint>1)pinTime(s,(m+n)/2)}
 deskWood()
 panel(10,7,265,252,0x150f1e,0x96716a,0x3c2e3b,0x231a28)
 screwAt(18,17);screwAt(265,17)
 type(29,13,'口述旧影　/　'+idFor(z.i),C.white)
 right(251,13,'一九七九年',C.gold)
 box(15,30,256,179,0x0d0c18)
 blit(studio.recollect(z,f),250,18,33,250,173)
 if(!found&&!g.end&&!g.report&&!g.final){
  hit('emptyShot',18,33,250,173,'选取这一刻的一件东西',()=>keepMemory(s,false),'object')
  hit('oldTake',18+u,33+v,w,h,'选取这一刻的一件东西',()=>keepMemory(s,true),'object')
 }
 if((found||s.hint>1)&&good)corners(18+u,33+v,w,h,found?0xfff1a8:0xff884c,7)
 const hot=hit('scan',16,210,253,19,'拖动胶片　左右键逐格',()=>pinTime(s,ui.mx<0?scanTime(s):((ui.mx-22)/2.4)),'slider',{nudge:jump})
 box(20,216,245,6,0x211825);box(20,216,245,1,ink)
 if(found||s.hint>1)box(22+m*2.4,216,2.4*(n-m),6,0x9b5041)
 for(let j=0;j<=100;j+=2)box(22+j*2.4,213,1,j%10?1:3,j%10?0x896459:0xdfae7d)
 if(found)box(21+2.4*a.frame,215,3,9,C.red)
 let x=22+R(f*2.4)
 panel(x-4,211,9,14,C.black,C.white,hot?C.gold:0xcf956b,P.coffee);box(x,214,1,8,P.mark)
 deckKey('prev',18,231,46,'前格',f>0?()=>jump(-1):null)
 deckKey('run',66,231,59,s.move?'暂停':'放映',()=>switchProjector(s),s.move)
 deckKey('next',127,231,46,'后格',f<100?()=>jump(1):null)
 const t=String(f).padStart(3,'0')+' / 100'
 box(179,232,88,20,0x191521);center(179,236,88,t,C.gold)
 sheetOf(282,12,182,244,P.paper)
 leaveX(442,10)
 type(294,25,z.title,P.mark,1)
 dotted(294,44,157,P.coffee)
 if(found){
  type(295,52,z.name,P.coffee)
  text(295,74,z.truth,157,P.ink,5,16)
  stampMark(296,161,'已留底　'+a.frame+' 格')
  text(296,192,'定格后可以继续翻看。',155,P.blue,2,14)
  key('recall',293,225,72,22,'回定格',()=>pinTime(s,a.frame),'ghost')
  key('go',369,225,84,22,a.choice===null?'填处理单':'读回信',()=>go('deed',{i:z.i},true),'red')
 }else{
  text(294,52,z.question,157,P.ink,4,15)
  let words=g.mode==='hard'&&!s.hint?'旧影无声。仔细看。':z.lines[f<m?0:good?1:2]
  box(293,115,159,36,0xeec48e)
  text(299,119,words,149,P.blue,2,14)
  const info=s.miss||[g.end||g.final||g.report?'交班后只能看看，不能再留底。':'拖动胶片，在合适的一刻点画里的物件。',z.hint,'已替你停好。点四角框里的物件。'][s.hint||0]
  text(294,163,info,157,s.miss?P.mark:P.blue,4,14)
  if(!g.end&&!g.final&&!g.report)key('hint',292,226,71,21,['提示','帮我停','再定位'][s.hint],locate,'ghost')
  key('go',366,225,87,22,'回地图',back,'blue')
 }
}
panels.deed=s=>{
 const i=s.i,z=census[i],a=ledgerLine(i),filed=namedLine(i),[m,n,u,v,w,h]=z.mark
 slip('旧户处理单',idFor(i)+'  /  '+z.title)
 const x=clamp(0,R(u+w/2)-85,78),y=clamp(0,R(v+h/2)-47,79)
 dotted(238,55,182,P.coffee,true)
 box(52,58,178,100,P.ink)
 blit(studio.recollect(z,a.frame),250,55,61,172,94,x,y)
 tapeOn(113,51,57)
 for(let r of [54,226])for(let j=0;j<12;j++)box(r,60+j*8,2,5,P.light)
 key('again',52,162,177,21,'再看旧影　'+a.frame+' 格',()=>playMemory(i,true),'ghost')
 for(let j=0;j<2;j++){
  let [c,k]=z.anchors[j]
  type(53,195+j*21,RNAME(c)+'　'+detailsOf(c)[k][4],P.blue)
 }
 type(251,60,z.name,P.mark,1)
 text(252,81,z.plea,178,P.ink,4,15)
 dotted(252,141,178,P.faint)
 if(filed){
  stampMark(252,150,deedChoices[a.choice])
  right(428,155,a.choice===z.wants?'如愿':'改口',P.blue)
  text(251,177,z.replies[a.choice],180,P.blue,3,14)
  key('go',252,222,177,21,'收回地图',back,'red')
 }else if(g.end||g.report||g.final){
  text(252,157,'信还夹在登记簿里。没有人替这户人家盖章。',173,P.blue,4,16)
  key('go',252,217,177,22,'回地图',back,'red')
 }else{
  for(let k=0;k<3;k++){
   const t=casual()?['领十七元','领六元','不留底'][k]:['十七元　暴露升','六元　不署名','减暴露'][k]
   pencil(250,147+26*k,181,deedChoices[k],t,()=>pledgeDeed(i,k),'stamp'+k,false,P.blue,25)
  }
  type(251,228,'盖章后不能改。',P.coffee)
 }
}
