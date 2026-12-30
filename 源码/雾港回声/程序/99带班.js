// 新手带班。只读真实现场推断下一步，既不代按也不改谜底。纸签附在屏幕边，不挪动原有零件。
const toolLesson={
 teeth:'点票孔打眼。打错了，再点一次。',
 order:'依次取纸签。点上排能取回。',
 clock:'先校小时，再用分针补齐差值。',
 radio:'先调整数，再微调到听清为止。',
 focus:'点药槽加一拍，满六拍会归零。',
 film:'加减片号，让三格接成一段。',
 pulse:'按长短发报，错一声就撤一步。',
 loom:'点一根针，留意旁边是否跟着动。',
 weigh:'点砝码上秤，再点一次取下。',
 types:'逐栏选铅字，再从头读一遍。',
 chime:'按听到的顺序敲，能重复敲同一个。',
 mask:'点字栏盖住，再点就能揭开。',
 map:'沿相邻站点走，走错可退一站。',
 roster:'给每个人选班次，再对照条件。',
 pipes:'点弯头转向，让铜管两头相接。',
 jugs:'先点倒出的容器，再点接水的。',
 shadow:'先旋转，再翻面，找重合的影子。',
 flip9:'点行或列，整排都会翻面。',
 crane:'换挂点，让横杆恢复水平。',
 postmark:'点格子盖戳，每行每列各一枚。',
 ribbon:'左右移纸带，让窗口露出目标。',
 phase:'先对齐两轨，再试反相消去杂声。',
 beacon:'用两条方位线找到交点，点选位置。',
 picross:'数字是连格数，两段间须留空。',
 counter:'先选证词，再选令它站不住的物件。',
 tally:'逐项加减，核对账本上的差额。',
 parallel:'点相邻的孔布线，给另一根留路。'
}
// 每个首次出现的工具都保留一个短动作。只完成实际操作才记成学过。
const deskLesson={
 duty:['go','看下一步和交班余款，再选要去的地方。'],
 thread:['pin0','先点一处，再去另一张上找对应处。'],
 evidence:['','读原件上的细节，翻回取证时刻。'],
 guideBox:['','看名片上的十秒日常，认出引路人。'],
 dayFilm:['','留意手上的小动作，再替他指认。'],
 mail:['','找快到期的信，先翻「限时」。'],
 postDays:['','点有信的日子，翻出当天回信。'],
 letter:['','读完看信末，能从这里去办事。'],
 errands:['go','看右页时限，点右下角去帮忙。'],
 errand:['go','先找委托物，送出前核对费用。'],
 relay:['','根据两页的线索找人。只能转一次。'],
 district:['atlas','展开全图，按地标找街坊。'],
 atlas:['','点区名找人'],
 corner:['','点物件细看，留下这间屋的速写。'],
 sketchBook:['','翻开画过的那页，重看当时的细节。'],
 chase:['','点空相格，找这个人会经过的时间。'],
 negatives:['','找同一卷里的两张相片，成对寄出。'],
 boothbook:['','选公话回拨，第四班交班前去检修。'],
 road:['','先看街景里的故障，再动手检修。'],
 radio:['','转动调谐钮，留意杂音里的口信。'],
 archiveTape:['play','拖动磁带可重听，左右键换句。'],
 city:['','选一个去处，先看路上要花多久。'],
 departures:['','先看车票，再选今天要去的站。'],
 carriage:['','车开走前，先看看乘客留下的东西。'],
 job:['','先挑工种，看报酬和下工时刻。'],
 work:['','照工单试一次。提前收工也有底薪。'],
 shop:['','买前看余额，今晚还要付房租。'],
 attic:['','点屋里的实物。想回桌前就点电脑。'],
 relief:['','点熟人名片，看看谁能来替班。'],
 borrow:['','先认人，再把要托的这班交给他。'],
 reverse:['','先听对方的要求，再决定怎么留白。'],
 newsstand:['','翻一翻今早的报纸，看看昨天的影响。'],
 last:['','先看抽屉里的底片，挂断前都能改。'],
 carbon:['','对照三张底片，找同一扇窗。'],
 answerMail:['','邮票只有一枚，挂断前还能换收件人。'],
 clips:['','点红标签，返回你留下标记的时刻。'],
 scratch:['','把自己的想法记下来，回头再核对。'],
 reelArt:['','先选一格，再读它背后的记录。'],
 morning:['post','先收昨天的回信，再接新一班。'],
 report:['go','核对房租和欠款，翻到明天。'],
 phone:['','听清对方的问题，再出示相符的原件。'],
 replay:['','点波形选时刻。回看免费，等候费时。'],
 journal:['go','看右页缺什么，按右下角追查。'],
 directory:['','挑两件互相印证的东西，再合查。'],
 wire:['','红线选去向，蓝线可另请一位街坊。'],
 life:['porridge','热粥每天免费，交班前记得吃饭。'],
 compareVisit:['compare','按住照片横拖，对照接线前后。']
}
const signAt=id=>zones.find(z=>z.id===id)
let lessonHere=null
function onboarding(){
 const page=ui.page,s=ui.s
 if(!ui.apprentice||!normal()||g.mode==='hard'||ui.inMenu||g.end||ui.ask||ui.capture)return
 if(page==='firstCall'||page==='consequence'||shiftRail())return
 if(firstCaseOver()&&['life','compareVisit','report'].includes(page))return
 const passed=g.network.learned||{}
 const sign=(step,msg,id='',key='')=>({step,msg,ids:(Array.isArray(id)?id:[id]).filter(t=>t&&signAt(t)),key})
 const once=(key,msg,id)=>passed[key]?null:sign(0,msg,id,key)
 const first=g.day===1&&!answered(1)
 if(ui.drill&&page==='report')return
 if(page==='thread'){
  if(sewn(s.d))return once('sewed','已对上两处。收好剪报，还能读旁注。','go')
  if(s.error)return sign(0,'先看退件理由，换原件或重新落针。',signAt('check')?'check':'trace')
  if(!s.ids?.every(n=>n!=null)||s.ids.length<2)return sign(0,'还缺一份。先去现场把它找回来。')
  const j=s.pins.findIndex(v=>v==null)
  if(j<0)return once('thread','按右下角比对，也可以先拔针重来。','go')
  return once('thread',j?'在右边点一处能相互印证的细节。':'点左边的细节，或从这里拖线到右边。','pin'+j)
 }
 if(page==='work'&&g.work){
  const w=g.work
  return once('work-'+w.idx+'-'+!!w.rush,[w.rush?'正件看收，退件看寄。按头两位投袋。':'看邮戳。点袋口或把信拖过去。','照工单顺序点灯，也可拖线到灯座。','点出错字，再从字盘挑一个换上。'][w.idx])
 }
 if(page==='atlas')return s.quiet?null:once('page-atlas','点区名找人','area'+s.z)
 if(page==='phone'&&s.line==null)return once('rotary','点数字或拖转盘，错了能退。')
 if(page==='phone'&&s.line!==0)return once('otherPhone','听问题，再出示原件。')
 if(page==='phone'&&!first)return once('otherPhone','听问题，再出示原件。')
 if(page==='watch'){
  if(!ui.on||ui.inspect)return
  if(ui.side){
   if(first&&signAt('go')){
    const verb=signAt('go').tip
    return sign(considered(1)>=1?3:2,verb==='合查线索'?'两件都在了。去查票是谁的。':verb==='翻开案卷'?'已留底。翻开案卷，看还缺什么。':'读过了，按「'+verb+'」。','go')
   }
   return
  }
  if(ui.quad)return once('quad','点一间屋，换回单独的镜头。','cam'+(episode().cam-areaBase(episode().day)))
  if(!first){
   if(g.day===2&&bellTime())return once('ring','电话响了，点右手边的红听筒。','phone')
   return g.day===2?once('dutyPlate','不知从哪查起？点「当班」看下一步。','plate'):null
  }
  const ep=episode(),phase=considered(1)
  if(!g.seen[0]&&ui.intro!=null&&ui.t-ui.intro<7.8)return sign(1,'你是接线员小满。先听完这通电话。')
  if(phase===0){
   let n=!g.seen[0]?0:!g.seen[1]?1:2,q=F(n)
   if(anytime(ep.m,q)){
    if(ep.cam!==q.cam)return sign(2,'点右边的「'+ROOM[q.cam].spot+'」换台。','cam'+q.cam)
    return sign(n?2:1,['点窗下的蓝船票，留一份底。','点左墙上的旧打孔机，核对票孔。','点录音带，把这句话留下来。'][n],'fact'+n)
   }
   return sign(2,'用「回看」找 '+hm(q.m)+' 的'+ROOM[q.cam].spot+'。','go-replay')
  }
  if(phase===1)return sign(3,'已有两件原件，到查号台合查。','go-directory')
  if(phase<5)return sign(phase+2,'回案卷，接着'+['','','给沈禾打电话','复原船票','决定接给谁'][phase]+'。','go-journal')
  return sign(7,g.today.food?'还有时间办私事，点杯子可以交班。':'忙完了。点杯子，先喝碗免费热粥。','life')
 }
 if(page==='puzzle'){
  const d=s.d,v=g.puzzles[d],c=caseOf(d),q=c.puzzle,k=q[0]
  if(!v)return
  if(v.solved)return first?sign(6,'票孔对上了，去总机接线。','go'):null
  if(v.hint===3)return
  if(benches[k].ok(v,q,c))return sign(5,'都对上了。按「核实」确认。','go')
  if(first&&k==='teeth'){
   if(!v.holes.length)return sign(5,'照着票根打孔，先点第一孔。','tooth1')
   const extra=v.holes.find(n=>!q[1].includes(String(n)))
   if(extra!=null)return sign(5,'这一孔打多了。再点一次就能补回。','tooth'+extra)
   return sign(5,'继续比对原件。点右边的票能重看。','ref0')
  }
  return once('tool-'+k,toolLesson[k])
 }
 if(page==='directory'&&s.search)return once('lookup','点右边的分签。多个词用空格隔开。','indexTab1')
 if(first)switch(page){
  case 'journal':return sign(min(6,2+considered(1)),'右页列着线索，按右下角接着查。','go')
  case 'replay':{
   let n=!g.seen[0]?0:!g.seen[1]?1:!g.seen[2]?2:null
   if(n!==null&&!considered(1)){
    const q=F(n)
    if(s.cam!==q.cam||!anytime(s.m,q))return sign(2,'点 '+hm(q.m)+' 那一段金色波形。','evt'+n)
    return sign(2,s.m>g.m?'点右下角等到这一刻，会花时间。':'打开这段录像，回看不耗时间。','go')
   }
   break
  }
  case 'directory':{
   if(g.folders[1])return sign(4,'查到沈禾了，按右下角打过去。','go')
   const a=s.chosen||[]
   for(const n of [0,1])if(!a.includes(n))return sign(3,g.seen[n]?'点「'+F(n).name+'」，把两件放在一起。':'这份还没拿到，点缺件去找。','pick'+n)
   return sign(3,'两处缺口相同。现在可以合查。','go')
  }
  case 'phone':{
   if(signAt('show0'))return sign(4,'把蓝船票出示给她。','show0')
   if(g.listened[1]&&signAt('go'))return sign(4,'去复原这张票。','go')
   if(!g.listened[1])return sign(4,'等她接，或点接通。','pickup')
   break
  }
  case 'wire':{
   const ids=zones.filter(z=>z.data?.pair===0&&/^jack\d$/.test(z.id)).map(z=>z.id)
   if(s.n==null)return sign(6,'点一个红孔试听，接给谁由你选。',ids)
   return sign(6,s.aux==null?'蓝孔可请人帮忙。按接通才算定。':'两根线都能改。确认后按接通。','go')
  }
  case 'compareVisit':return !s.cut&&!s.confirm?sign(7,'横拖照片对照，也可以点「对照」。','match'):sign(7,'找不到变化，点这里标出来。','find')
  case 'life':return !g.today.food?sign(7,'灶上的热粥免费。先补点体力。','porridge'):sign(7,'确认没有急事，再点休息交班。','go')
 }
 const tip=deskLesson[page]
 if(tip)return once('page-'+page,tip[1],tip[0])
}
function markLesson(z,lesson=lessonHere){
 if(!lesson?.key||!g||!z||ui.ask||['back','home','lesson','quietLesson','training'].includes(z.id))return
 if(lesson.ids.length&&!lesson.ids.includes(z.id))return
 ;(g.network.learned??={})[lesson.key]=true
}

// 戴袖套的手指，袖口和指甲各占一格。文具、红铅笔和灯泡用同一套高光。
function paperHand(x,y,d=1){
 const stamp=['..........kkkk...','.........kwwwwk..','....kkkkkwwwwwkk.','...kwwwwwwwwwwwkk','..kwwwwwoooooook.','rrkkwwwwwwwwk....','hrkkwwwywwwwok...','rrkkwwwwwookk....','orkkwwwwwwwok....','rrkkwwwooook.....','ktkkowwwwwok.....','....koooook......','.....kkkkk.......']
 const colors={k:0x28162a,t:0x87322d,o:0xe69d63,w:0xffefc0,y:0xffc172,r:0xb32c29,h:0xff7053}
 stamp.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]!=='.')p(x+i*d,y+j,colors[row[i]])})
}
function markLessonSpot(z,many=false){
 const [x,y,w,h]=z.r
 if(w>240||h>154||ui.dragging)return
 let span=min(6,max(3,floor(h/3)))
 corners(x-2,y-2,w+4,h+4,0x371522,span+1);corners(x-1,y-1,w+2,h+2,0xff6a35,span);corners(x,y,w,h,0xffed9d,span-1)
 if(many||ui.down||ui.focus===z.id||inBox(z.r,ui.mx,ui.my))return
 const d=x+w+24>470||x<155&&x>32?1:-1
 const lead=ui.dim?3:3+R(1.5*sin(4*ui.t))
 paperHand(d>0?x-17-lead:x+w+17+lead,y+floor(h/2)-4,d)
}
function trainingCard(){
 const t=lessonHere
 if(!t||ui.dragging||ui.note&&ui.page!=='watch'&&performance.now()<ui.until)return
 for(let id of t.ids)markLessonSpot(signAt(id),t.ids.length>1)
 const compact=ui.page==='phone'&&ui.s.line!=null,count=t.step,stamp=count?['','找线索','找旁证','查号码','问本人','验证物','做决定','已办结'][count]:'用法',city=ui.page==='atlas',dial=ui.page==='phone'&&!compact,w=compact?209:city?160:dial?264:max(250,min(396,tw(t.msg)+102)),x=compact?270:city?121:dial?199:floor((480-w)/2)
 const overlaps=y=>zones.reduce((a,q)=>{let [u,v,k,h]=q.r;return a+max(0,min(y+19,v+h)-max(y,v))*max(0,min(x+w,u+k)-max(x,u))},0)
 let y=city?2:ui.page==='watch'?0:250
 if(!compact&&!city&&overlaps(y)>overlaps(250-y))y=250-y
 if(langBook&&ui.page==='city'&&!overlaps(22))y=22
 if(langBook&&ui.page==='newsstand')y=0
 if(overlaps(y)>0)return
 const over=hit('lesson',x,y,w-24,19,'翻带班簿 · 可关闭引导',()=>go('training'))
 const hide=hit('quietLesson',x+w-23,y,23,19,ui.drill?'结束练习，回到标题':'收好带班签，在手册里随时重开',()=>ui.drill?exitDrill():toggleApprentice(false,true))
 box(x+1,y+1,w-2,18,0x291525)
 box(x+2,y+1,w-4,18,0xb3573b)
 box(x+2,y+1,w-4,16,over?0xffedbd:0xffdea1)
 box(x+4,y+1,w-8,1,0xfff1cc)
 for(let i=0;i<3;i++){box(x+1,y+3+i*6,3,2,0x3b2330);box(x+w-3,y+3+i*6,3,2,0x3b2330)}
 box(x+5,y+2,55,15,over?0x81272d:0xa12e26)
 center(x+5,y+3,55,stamp,0xfff3c9)
 for(let i=0;i<4;i++)box(x+63,y+3+4*i,1,2,0xcf8550)
 center(x+66,y+3,w-90,cut(t.msg,w-90),0x352031)
 if(count)for(let i=0;i<6;i++)box(x+6+i*9,y+17,7,1,i<count?0xffcf6f:0x72292c)
 const k=x+w-14
 if(hide)box(k-7,y+2,15,15,P.mark)
 for(let i=0;i<2;i++){
  line(k-4+i,y+5,k+4+i,y+13,hide?C.white:P.mark);line(k-4+i,y+13,k+4+i,y+5,hide?C.white:P.mark)
 }
}
function toggleApprentice(v,notice=false){
 ui.apprentice=v;storePrefs()
 if(notice)tell(v?'带班签已打开。':'已收起带班。按问号，在手册里重开。',3)
}
function trainingTag(x,y){
 const hot=hit('training',x,y,113,22,'新手带班　学操作或开关提示',()=>go('training'))
 box(x+1,y+2,112,20,0x291625);box(x,y,112,20,hot?0xffebbc:0xe7bc85)
 for(let i=0;i<4;i++)box(x,y+1+i*5,2,2,0x562534)
 box(x+5,y+3,14,14,P.mark);box(x+7,y+5,10,10,0xffe1aa)
 if(ui.apprentice)for(let j=0;j<2;j++)path(P.mark,x+7,y+9+j,x+10,y+12+j,x+17,y+4+j)
 if(langBook)langPair(x+24,y+4,78,'新手带班',ui.apprentice?'开':'关',P.ink,P.mark,4)
 else{type(x+24,y+4,'新手带班',P.ink,1);type(x+88,y+4,ui.apprentice?'开':'关',P.mark)}
 angle(x+106,y+10,-1,P.mark)
}
panels.training=s=>{
 const menu=ui.inMenu,play=menu&&!autoGame
 slip('新手带班','雾港电话局　/　首班交接')
 const part=s.tab||0
 paperTabs([[0,'第一班'],[1,'桌上工具'],[2,'新机关']],part,m=>s.tab=m,50)
 const lines=[
 null,
 [['当班','屏幕下的铭牌。忘了要做什么，点它看下一步。'],['换台','点小窗换镜头。点左上角的路号，同时看四间。'],['回看','点一段波形到开头。想微调，拖轮子或按方向键。'],['相片','桌上相片进追影。留意主画面右上角的相机。'],['红线','两件物证并排时，分别点出互相印证的细节。'],['私事','案卷上方有分签。街坊的托付会过期。'],['生活','杯子管吃饭和交班，工牌接活，信封收回信。']],
 [['首次','新工具出现时，边上会夹一条用法。自己试试看。'],['指路','一只手指一处。多个红孔都亮时，选哪条由你。'],['机关','复原台右边可重读原件。翻回来，摆法还在。'],['提示','先教操作，再提示思路。第三层才指具体一步。'],['手册','按问号查眼前工具。再按一次，回到刚才那页。'],['停表','翻开案卷和查号时，现场的时间会停下。'],['重看','下方可重开工具提示，保留你的案卷和进度。']]
 ][part]
 if(part===0)firstShiftPictures(menu)
 else for(let j=0;j<7;j++){
  let y=55+j*22,[name,msg]=lines[j]
  if(langBook){
   const slot=min(79,max(32,...lines.map(([t])=>locWidth(lineString(t),true)+6)))
   const x=58+slot,w=425-x,split=textRows(msg,w,1).length>1
   box(50,y,slot,15,P.blue)
   center(50,y+1,slot,name,0xffefc6)
   if(split)text(x,y-2,msg,w,P.ink,2,11)
   else{type(x,y+1,msg,P.ink,0,w);dotted(x,y+17,w,0xbd8a67)}
  }else{
   box(50,y,32,14,P.blue)
   center(50,y+1,32,name,0xffefc6)
   type(91,y+1,msg,P.ink);dotted(91,y+17,331,0xbd8a67)
  }
 }
 key('noHints',48,215,100,23,ui.drill?'退出练习':'自己来',()=>{if(ui.drill)return exitDrill();toggleApprentice(false);if(ui.history.some(([p])=>p==='firstCall'))return fullStation();back()})
 if(menu&&part===0)key('tryFirst',154,215,117,23,'练习 · 不存档',firstPractice,'blue','单练首案，不覆盖正式进度')
 else key('reviewHints',154,215,117,23,part===2&&g&&!menu?'重教工具':'翻随身手册',()=>{
  if(part===2&&g&&!menu){g.network.learned={};toggleApprentice(true);back();tell('会在下次使用时重新带教。')}
  else go('help',{i:[0,1,22][part]})
 },'blue')
 key('learn',278,215,147,23,play?'拿起听筒，跟班上岗':menu?'跟班继续游戏':'开带班，接着做',()=>{
  if(!ui.drill)toggleApprentice(true)
  if(!menu&&canGuideFirst()&&ui.history.some(([p])=>p==='firstCall'))return enterFirst()
  if(play)begin('normal',null,false,true)
  else if(menu&&autoGame)loadRun(autoGame)
  else back()
 },'red')
}
function exitDrill(){
 ask('收起练习带？','练习不会覆盖你的正式进度。回到标题后，可以继续接线。',()=>go('title'),'回标题','接着练')
}

// 带班簿的三幅图直接画在纸上。用现场原件的颜色认工具。
function firstShiftPictures(menu){
 const k=P.ink,h=0xffedbd,r=0xd7472a,b=0x743237,br=0xe49846,sh=0xd9a575
 center(45,55,386,'每区四案。办完三案，就能听到母亲的一段留音。',P.ink)
 for(const x of [111,237,363])oval(x+1,123,34,3,sh)
 for(const x of [174,300]){
  box(x-11,99,20,2,P.coffee)
  for(let j=0;j<3;j++)path(P.coffee,x+4-j,94,x+10-j,100,x+4-j,106)
 }
 // 黄纸存根和蓝船票，白帆识别章
 panel(76,79,63,35,k,h,0xeaaa56,0x98563d)
 for(let j=0;j<9;j++)box(81+6*j,82,4,2,b)
 panel(82,86,64,35,k,0xebf4df,0x80b7d3,0x444475)
 box(86,90,42,27,P.blue);box(87,91,40,25,0x5584b1)
 dotted(130,87,32,P.blue,true)
 for(let j=0;j<3;j++){
  oval(138,93+10*j,3,3,P.blue);oval(138,94+10*j,2,2,P.paper)
 }
 box(96,94,1,15,h);poly(h,95,95,95,105,89,105);poly(h,98,94,105,105,98,105)
 poly(k,89,107,107,107,103,111,92,111);box(91,107,14,1,r)
 for(let j=0;j<4;j++)box(89+5*j,113-j%2,4,1,h)
 box(109,95,16,16,0xc5e3de);micro(112,100,'18',P.blue)
 // 转盘电话，卷线、听筒和指挡
 for(let j=0;j<8;j++){oval(204+j%2,93+3*j,4,3,k);oval(204+j%2,93+3*j,2,1,sh)}
 box(204,115,17,3,k)
 panel(207,115,61,9,k,0xfd8651,b,k)
 poly(k,207,119,215,89,258,89,267,119)
 poly(b,209,117,217,91,257,91,265,117)
 poly(r,211,115,218,92,256,92,262,115)
 path(0xff9860,213,111,218,94,221,94)
 oval(237,105,16,12,k);oval(237,104,15,11,br);oval(237,104,13,10,h)
 for(let [x,y] of [[226,104],[228,99],[232,97],[237,96],[242,97],[246,99],[248,104],[232,111],[228,109],[237,112]])oval(x,y,2,1,k)
 oval(237,104,7,6,b);oval(237,104,6,5,0xffb663);box(233,103,9,2,h)
 line(247,105,252,112,k);line(246,105,251,112,k)
 poly(k,205,94,205,82,211,77,222,75,252,75,263,77,269,82,269,94,251,94,248,86,225,86,222,94)
 poly(b,207,92,207,83,213,78,223,77,251,77,261,78,267,83,267,92,253,92,250,84,223,84,220,92)
 poly(r,207,88,208,82,214,78,260,78,266,82,267,88,253,88,251,82,223,82,220,88)
 box(217,78,34,2,0xff9660);box(211,81,6,2,h);box(253,79,5,1,h)
 box(208,91,12,1,0xf46937);box(254,91,12,1,0xf46937)
 // 黄铜总机，红线选去向
 panel(330,76,65,46,k,0xffbe76,0x9b5439,0x652f2d)
 panel(333,79,59,38,k,0x796069,0x4a3b50,k)
 for(let i=0;i<3;i++){
  const x=344+i*18
  box(x-6,83,13,4,0xc78f64);box(x-4,84,8,1,h)
  for(const y of [95,109]){
   oval(x,y,6,6,k);oval(x,y,5,5,y===95?r:0x6b99c6);oval(x,y,4,4,br)
   oval(x,y,3,3,k);box(x-2,y-4,4,1,h)
  }
 }
 for(let j=-2;j<=2;j++)path(abs(j)===2?k:j===-1?0xff8650:r,344+j,109,344+j,119,350+j,125,369+j,125,380+j,115,380+j,95)
 for(const [x,y] of [[344,109],[380,95]])panel(x-3,y-1,7,10,k,h,br,b)
 const phase=menu||!g||g.day!==1?-1:considered(1)
 const active=phase<0||phase>=5?-1:phase<1?0:phase<3?1:2
 const steps=[['一　留底','点窗下的蓝票','找出匹配的打孔机'],['二　查号','两件物证查出号码','听完问题，出示证物'],['三　接线','找出同样的票根','决定把录音交给谁']]
 steps.forEach(([a,t,u],i)=>{
  let x=50+126*i
  if(i===active)box(x+30,132,62,16,P.mark)
  center(x,134,122,a,i===active?h:P.mark,1)
  center(x,152,122,t,P.ink);center(x,167,122,u,P.ink)
 })
 dotted(49,185,375,0xbd8a67)
 center(45,191,386,menu?'先练一班不会动存档。正式上岗会自动保存。':ui.drill?'正在练习，进度不保存。点左下角可回标题。':'接通后看看对方，再点桌上的杯子吃饭、交班。',P.coffee)
}

