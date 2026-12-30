// 一张墙图只有一个时间。画报下方翻到哪位街坊，不会改动主镜头和录像。
function openAtlas(z=district(g.day)){
 if(!freeView()&&!normal())return tell('这局只能看手上的委托。')
 ui.playing=false
 go('atlas',{z,quiet:false})
 fx('mail')
}
function routePick(s,z){
 if(s.z===z&&canTour(z))return surveyStreet(s)
 s.z=z;ui.focus='';fx('tick')
}
const canTour=z=>z<=district(daysSeen())
function surveyStreet(s,j=null){
 const i=s.z
 if(!canTour(i))return tell(date(i*4+1)+' 接到这里。')
 const target={id:i,i:i*4+(j??0),tab:0}
 if(ui.history.at(-1)?.[0]==='district'){
  ui.history.at(-1)[1]=target
  back()
 }else go('district',target)
}
const atlasAreas=layout.全图.街区
function chartWord(x,y,w,word,color){
 // 按剪报上的字宽上墨，不扩大整枚地名。
 if(langBook){
  const width=clamp(w,locWidth(gameText(word),true)+3,62)
  x-=floor((width-w)/2);w=width
 }
 const l=(langBook?min(w,tw(word)):tw(word))+6,x0=x+floor((w-l)/2)
 for(let j=-1;j<13;j++)for(let k=0;k<l;k++){
  let a=x0+k,b=y+j
  glaze(a,b,0x231932,k===0||k===l-1?.64:.86)
 }
 center(x,y,w,word,color)
}
function showLane(s,i){
 const a=atlasArt.pins[i],active=i===s.z,open=canTour(i)
 const x=a[2]-24,y=a[3]-4,n=DIST[i].area
 const hot=hit('area'+i,...atlasAreas[i],(active&&open?'翻开':'查看')+n,()=>routePick(s,i),'object')
 if(active||hot){
  const tone=active?0xaf3024:0x2a2033
  poly(C.black,x-3,y,x+49,y,x+48,y+19,x-2,y+19,x-4,y+12)
  poly(tone,x-4,y,x+48,y,x+47,y+17,x-2,y+17,x-5,y+10)
  box(x-4,y,53,1,active?0xffb759:0xffe7af)
  center(x-2,y+1,49,n,C.white)
  const u=x+23
  poly(C.black,u-5,y,u,y-6,u+5,y)
  poly(C.gold,u-3,y,u,y-4,u+3,y)
 }else chartWord(x,y+1,48,n,open?C.white:0xd8c8ba)
 if(normal()&&open){
  for(let k=0;k<4;k++){
   let c=4*i+k,done=answered(c+1),left=x+7+k*9
   box(left-1,y+14,9,4,0x1a1324)
   box(left,y+15,6,2,done?0xffc244:c+1===g.day?C.red:0x625273)
   if(done)box(left,y+15,3,1,0xffed93)
  }
 }
}
function underMap(s){
 const z=s.z,d=4*z+1,open=canTour(z),area=DIST[z].area
 box(0,232,480,38,0x221524);box(0,234,480,36,0xa47356)
 box(0,235,480,35,0xf3d6a2);box(0,235,480,1,0xffefc0)
 box(0,268,480,2,0xc8925a)
 const flag=open?normal()?('接通 '+checked(z)+' / 4'):'四处选景':date(d)
 const over=hit('go',...layout.全图.街坊[0],open?'翻开'+area+'的街坊簿':'通线日期',()=>surveyStreet(s))
 box(0,235,80,35,over?P.ink:open?0xa13229:0x42354b)
 box(78,235,2,35,0x722a29)
 for(let y=237;y<270;y+=6)box(78,y,4,2,0xf3d6a2)
 center(1,238,77,area,over?0xffef7c:C.white,1)
 center(1,252,77,flag,C.white)
 if(!open){
  type(96,239,date(d)+' 至 '+date(d+3)+' 值班',P.mark)
  type(96,253,'现在只能从海上看看。点以前值过的街区，能回去找人。',P.ink)
  return
 }
 for(let j=0;j<4;j++){
  let c=d-1+j,u=83+99*j,r=ROOM[c],v=c+1,past=v<=daysSeen(),done=answered(v)
  const hot=hit('house'+j,...layout.全图.街坊[j+1],'看'+r.name+'的资料，'+r.spot,()=>surveyStreet(s,j))
  if(hot)box(u,236,97,31,0xffe9bc)
  if(j!==0)dotted(u,236,31,0xb37556,true)
  const col=done?0xffcc46:past?C.red:0xa37f6c
  oval(u+11,245,5,5,P.ink);oval(u+11,245,4,4,done?0xab4326:0x6b4650);oval(u+11,245,3,3,col)
  if(done)box(u+9,243,3,2,C.white)
  type(u+22,239,r.name,hot?P.mark:P.ink,0,72)
  type(u+22,253,r.spot,hot?P.ink:P.coffee,0,72)
  if(hot)angle(u+84,247,1,P.mark)
 }
}
panels.atlas=s=>{
 const t=ui.dim?4:floor(ui.t*12)/12
 frame.set(atlasArt.view(g.day,g.m,t))
 if(s.quiet){
  hit('show',0,0,480,270,'放回街名',()=>{s.quiet=false;ui.focus='';foley('cloth',0,0,true)})
  return
 }
 box(0,0,119,24,C.black);box(0,0,4,24,0xbe3c28)
 box(4,23,115,1,0xe79856);type(11,6,'雾港全图',C.text,1,70)
 if(normal()){
  type(langBook?83:74,6,zero(crowd())+'/48',C.gold)
 }else type(langBook?83:72,6,'选景',C.gold,0,34)
 box(284,0,196,25,C.black);box(284,24,196,1,0xe79856)
 type(292,6,hm(g.m),C.gold)
 key('quiet',331,2,52,21,'观景',()=>{s.quiet=true;ui.focus='';foley('cloth',0,0,true)},'navy','收起街名，点击任何地方放回')
 if(normal())key('wall',384,2,61,21,'旧门牌',()=>oldWall(),'navy','十七户旧门牌')
 else center(382,7,62,date(g.day),C.text)
 leaveX(449,2)
 for(let i=0;i<12;i++)showLane(s,i)
 underMap(s)
}

