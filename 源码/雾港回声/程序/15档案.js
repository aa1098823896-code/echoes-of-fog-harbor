// 每个街区留下三层痕迹：谁住过、领回了什么、母亲当时留下的那几秒。
function mapInk(x,y,w,h,z){
 const [u,v]=atlasArt.pins[z]
 const cropX=clamp(0,u-R(w/2),480-w),cropY=clamp(0,v-(z===0?63:z===8?55:z===10?47:38),270-h)
 const t=ui.dim?4:floor(ui.t*12)/12
 blit(atlasArt.view(g.day,g.m,t),480,x,y,w,h,cropX,cropY)
 const hot=hit('atlas',x,y,w,h-22,'展开全图，沿着线路找人',()=>openAtlas(z),'object')
 const btn=key('openAtlas',x,y+h-22,56,22,'全图',()=>openAtlas(z),hot?'red':'blue')
 if(hot||btn)corners(x,y,w,h,0xffda81)
}
panels.district=s=>{
 const id=s.id??district(g.day),z=DIST[id],i=s.i??z.base,d=i+1,r=ROOM[i],a=checked(id)
 const latest=district(daysSeen()),page=s.tab||0
 deskWood()
 sheetOf(31,18,413,232,0xd1a572)
 sheetOf(34,15,181,232,0xf3d7a5)
 sheetOf(225,21,225,229,0xffebc5)
 tapeOn(97,8,35)
 leaveX(434,12)
 watchCorner()
 type(48,31,zero(id+1)+'　'+z.area,P.mark,2)
 right(199,32,normal()?a+' / 4':'选景',P.ink)
 mapInk(49,55,149,64,id);outline(48,54,151,66,P.coffee)
 if(normal()){
  const hot=hit('wall',107,97,91,22,'翻到背面，查十七户旧门牌',()=>oldWall())
  box(107,97,91,22,hot?P.mark:0x332339)
  center(107,102,91,'门牌 '+fileCount()+'/17',hasDocket()?C.gold:C.white)
  if(hot)corners(47,53,153,68,P.mark)
 }
 for(let j=0;j<4;j++){
  const n=j+z.base,r=ROOM[n]
  pencil(46,125+20*j,157,r.spot,r.name,()=>{s.i=n;s.tab=0},'room'+j,i===n&&page===0)
 }
 const turn=n=>{s.id=id+n;s.i=null;s.tab=0}
 key('prev',45,214,46,19,'上区',id>0?()=>turn(-1):null)
 center(93,218,63,(id+1)+' / '+(latest+1),P.coffee)
 key('next',157,214,46,19,'下区',id<latest?()=>turn(1):null)
 for(let k=0;k<(normal()?3:1);k++){
  key('tab'+k,237+59*k,29,58,19,['街坊','领物条','留音'][k],()=>s.tab=k,k===page?'blue':'paper')
 }
 if(!page){
  mugShot(i,240,58)
  type(317,63,r.name,P.mark,2);type(317,82,r.job,P.ink)
  type(317,102,noClock()?zero(i+1)+' 号线路':d>daysSeen()?date(d)+' 来电':answered(d)?'已接通':'正在查',P.coffee)
  dotted(239,140,197,P.faint)
  text(239,147,r.about,197,P.blue,4)
  key('bio',238,211,83,22,'看资料',()=>openPerson(i))
  key('go',332,211,101,22,normal()&&d<=g.day?'查案卷':'看现场',()=>{
   if(normal()&&d<=g.day)return go('journal',{d})
   if(id===district(g.day)){ui.review=null;switchFeed(i%4)}
   else moment(d,startAt(d),i)
  },'red')
 }else{
  type(240,59,z.title,P.mark,1)
  const ok=page===1?chapterFound(id):openSecrets(id)
  const str=page===1?(ok?z.found:z.chapter):ok?z.seal:'留音要在本区接通三案。也可以先接通两案，再接好串线或办好两件私事。'
  const home=page===2&&ok&&recordShelf().includes(id)
  if(page===2){
   tapeBody(290,80,1.5,ok?0xbb3c26:0x6e5261)
   if(home&&hit('cassette',288,79,99,56,'林鹭的留音',()=>recallTape(id),'object'))corners(288,79,99,56,P.mark)
  }
  text(240,page===2?142:84,str,194,P.ink,page===2?4:7)
  if(page===1)type(240,185,ok?'已领回':'接通两件后领回',P.coffee)
  key('play',238,211,88,22,home?'放磁带':'读旧信',()=>home?recallTape(id):go('mail'),home?'blue':'paper')
  key('go',331,211,105,22,page===1?'翻到留音':'听串线',()=>page===1?s.tab=2:go('relay',{i:id}),'red')
 }
}

