function opt(name,id,x,y,w,fn=null){
 let on=id==='sound'?ui.want:ui[id]
 return pencil(x,y,w,name,on?'开':'关',()=>{if(fn)fn();else ui[id]=!on;storePrefs()},id,false,P.ink,22)
}
function horizontal(id,x,y,w,n,on,unit=1){
 let pos=R((w-5)*n/100)
 box(x,y+5,w,6,0x472634);box(x+1,y+6,w-2,4,0x2b1d2a);box(x+1,y+6,pos,4,0xd85632)
 const hot=hit(id,x,y,w,17,'拖动设为 '+n+'%',()=>{
  const val=clamp(0,R((ui.mx-x)*100/(w-4)/unit)*unit,100)
  on(val);storePrefs()
 },'slider',{nudge:d=>{on(clamp(0,n+d*unit,100));storePrefs()}})
 panel(x-2+pos,y,9,17,C.black,0xffe3ad,hot?C.gold:0xbb7455,0x6d3230)
 box(x+2+pos,y+3,1,10,0x53242b)
}
function keyName(k){return k===' '?'空格':k?.toUpperCase()||''}
function bindKey(k){
 const pick=ui.capture
 ui.capture=null
 if(k==='escape')return
 if(k.length!==1||/[1-4]/.test(k)){tell('请选择单个键。数字 1 到 4 用来切换画面。');return}
 const used=commands.find(([id])=>keyOf(id)===k)?.[0]
 const before=keyOf(pick)
 if(used&&used!==pick)ui.keys[used]=before
 ui.keys[pick]=k
 storePrefs();tell('已设为 '+keyName(k))
}
panels.keys=s=>{
 slip('改键',ui.capture?'请按下新键':'重复按键会交换位置')
 let offset=turnPages(commands.length,12,52,220,s)
 commands.slice(offset,offset+12).forEach(([id,label],i)=>{
  pencil(50+196*floor(i/6),59+i%6*24,181,label,ui.capture===id?'按新键':keyName(keyOf(id)),()=>{ui.capture=id},'bind'+i,ui.capture===id,P.ink,23)
 })
 if(ui.capture)key('cancel',165,218,94,20,'不改了',()=>ui.capture=null)
 key('reset',305,218,122,22,'恢复默认按键',()=>{ui.capture=null;ui.keys={};storePrefs()},'ghost')
}
function valueSlider(id,x,y,label){
 type(x,y+3,label,P.ink)
 right(x+174,y+3,ui[id]+'%',P.coffee)
 horizontal(id,x,y+19,174,ui[id],n=>{ui[id]=n},1)
}
panels.settings=()=>{
 slip('工作台设置',writable?'改动自动记住':'本窗口有效，请导出进度')
 type(51,59,cut('画面与声音',80),P.mark)
 languageButton(133,52,94)
 pencil(50,77,177,'屏幕调校',OPTO[ui.filter],()=>go('lens'),'lens',false,P.ink,23)
 opt('开启声音','sound',50,102,177,()=>enableAudio(!ui.want))
 ;[['volume','环境'],['foley','操作'],['music','配乐']].forEach(([id,name],j)=>{
  const y=128+j*28
  type(51,y+3,name,P.ink,0,63)
  const left=langBook?118:82
  horizontal(id,left,y,187-left,ui[id],n=>ui[id]=n,1)
  right(225,y+3,ui[id]+'%',P.coffee)
 })
 dotted(238,60,145,P.faint,true)
 type(250,59,'辅助',P.mark,0,62)
 trainingTag(314,52)
 opt('对白字幕','sub',249,77,179)
 opt('减少动态','dim',249,99,179)
 opt('增强对比','contrast',249,121,179)
 opt('遇到动静暂停','autoStop',249,143,179)
 pencil(249,165,179,'按键分配','修改',()=>go('keys'),'keys',false,P.ink,22)
 opt('补光镜标记','showNew',249,187,179)
 key('vault',48,218,71,22,'存档',()=>go('vault'),'blue')
 key('manual',124,218,61,22,'说明',()=>go('help'))
 key('fullscreen',190,218,66,22,'全屏',full)
 key('menu',263,218,75,22,'标题页',()=>go('title'))
 key('go',345,218,83,22,'返回',back,'red')
}
function lensControl(id,x,y,w,label,value,run,active=true){
 const hot=hit(id,x,y,w,23,label+(value?' '+value:''),active?run:null)
 const c=hot?C.gold:active?C.text:0x806779
 box(x,y,w,23,hot?0x56383e:0x2a1d2a)
 if(langBook&&value)langPair(x+6,y+5,w-12,label,value,c,active?C.gold:c)
 else{type(x+6,y+5,label,c,0,w-12);if(value)right(x+w-6,y+5,value,active?C.gold:c)}
}
panels.lens=s=>{
 const prior=g,menu=ui.inMenu,oldQ=ui.quad,side=ui.side,active=ui.on,oldIntro=ui.intro
 if(!g||menu)g=fresh('normal')
 let {day,m,cam}=episode()
 if(menu){day=1;m=1056;cam=0}
 ui.on=true;ui.intro=null;ui.quad=false;ui.side=null
 deskPage()
 zones=[];ui.inDesk=true
 ui.on=active;ui.intro=oldIntro;ui.quad=oldQ;ui.side=side
 g=prior
 const ok=tubeFX.supported&&!ui.dim
 box(0,213,480,57,0x1b1423);box(0,213,480,1,0x906655)
 type(15,223,'光晕',C.text,0,99);right(161,223,ui.halo+'%',C.gold)
 horizontal('halo',16,240,143,ui.halo,n=>ui.halo=n)
 const label=tubeFX.supported?ui.mask+'%':'不可用'
 if(langBook)langPair(177,223,145,'荫罩',label,C.text,C.gold)
 else{type(177,223,'荫罩',C.text);right(322,223,label,C.gold)}
 if(tubeFX.supported)horizontal('mask',177,240,143,ui.mask,n=>ui.mask=n)
 lensControl('mode',339,216,128,'显像',OPTO[ui.filter],nextFilter)
 lensControl('curve',339,242,128,'曲率',!ok?'平面':ui.curve?ui.curve+'%':'零',()=>{
  ui.curve=cycle([0,5,10,15,20],ui.curve)
  ui.filter=2
  storePrefs();tubeFX.forget()
 },ok)
 leaveX(441,9)
 const hot=hit('reset',0,8,51,41,'恢复平面玻璃',()=>{ui.halo=70;ui.mask=58;ui.curve=0;ui.filter=tubeFX.supported?2:1;storePrefs()})
 box(0,13,49,33,0x23192c)
 center(0,16,49,'恢复',hot?C.gold:C.light);center(0,30,49,'默认',hot?C.gold:C.light)
}
const helpText=[
 ['第一通电话','你在雾港电话局接线。母亲失踪了七年，留下十二段录音。每到一个街区，办完四案中的三案，就能听到一段。','先点窗下的蓝票，再去渡口找打孔机。两件证物查出号码，问清对方的事。接给谁，由你决定。盖上红章，本案就结束了。'],
 ['看与听','点击小窗、按数字 1 至 4 或点左上角路号换画面。空格暂停。右击物件或小窗可以在录像带上留一个标记。','底栏左边能改速度。时间右边的箭头跳到下一处动静。回放往事不耗时间，等到未来会扣时间。'],
 ['查与证','先看查号台右页的问题，选能对上的两张纸签。选错会知道缺什么。第二班起，原件加上一位引路人也能查号。看他名片里的「十秒日常」，认出小事就能开口。','打通后先听问题，再选证据。需要第三件时可以回头找。物件复原后，在总机接到合适的人。'],
 ['在总机上','红线选私线、公开或交局。蓝线可以另请一个人。拖动插头或点孔，再点拔下。都能改，按接通才结算。','作伴能减暴露、增信任，老交情免车费。作证有稿费，会添暴露。来信里有回话。要改接，到存档里选「转接前」。'],
 ['回放与补查','金色是主案，粉色是私事，蓝色是已取。点波形到段首，拖动到任意时刻。拨轮或左右键微调一分钟。','试着点画面预览。红签是自己录的带。独立调查要自行找时段，卡住可翻案卷。点「回现场」离开。'],
 ['你也要过日子','点屏幕下的「当班」，看下一步、约定和交班后还剩多少钱。右键点它能调设置。工牌接活，杯子里每天有免费热粥。','欠租超过 69 元、健康耗尽、累计三次稽查都会提前结束。暴露到 80 就会被查。电车能带你甩掉尾巴。'],
 ['秘密与时限','一片街区只接四班。主案可以补查，私事与串线会过期。点墙图上的全图，按地标找街坊。左上数字是已接通的案子。','每区接通两案后，再接一案、办成串线或办妥两件私事，能从回信或墙图播放林鹭的留音。按空格暂停，左右键换句。'],
 ['来电和回访','第二班清晨，桌上的电话会响。接起听筒，去现场检修。用公话簿可以回拨，也能重看当年的街景。','每个地方都在第四班交班时撤场。保住六台公话能接通一条末线。每个主案交出后都可以回访，拖开照片看后来。'],
 ['相馆和底片','点键盘上那张照片。点空格子看人经过，用主镜头右上角的相机，或直接点前面那个人。','从同一卷相片里认出一对，寄给相馆。能在暗房贴黑纸。收齐六组就能接通相馆。右键点洗好的相片可以看近照。'],
 ['回望和留白','一个街区的第二晚，有人会来敲一敲玻璃。拉起帘子、交带子或只拍一样东西。能不能认出来，就看你平时留意了什么。','清晨开机时能撕掉封条。之前空了的那一段永远看不见。守约四次有人为你作证，六次以后试着去拔最后的插头。'],
 ['十七户旧门牌','第二天开始收信。翻到墙图背后，去两间屋里找信里说的东西，再把旧影停在关键处。左右键走一格，空格放映。','点中画中物件后，选实名、代号或归还。回信夹在处理单后。办完八户，末班听证时记得给门口的人留座。'],
 ['速写与私台','点物品看速写。挡住了，按「当班」左边的放大镜，从侧边选。翻面看现场，空格暂停，左右逐格。手记里能翻速写本。','每区藏一个频率。在收音机上转到信号灯亮，多停一会儿。集齐十二个字和六段留音，去余湾接最后一通。'],
 ['阁楼与家书','点显示器左边的窗。打开樟木箱，在找回的东西背后写一句话。可以直接输入，也可以选一句。','挑三样东西，把三行家书排好，写下收信人。封好后可以留一张明信片。最后一班还能念给人听。'],
 ['借一双眼','对方听懂你报的物件后，点「借一双眼」。在左边的屋里找出对方说的东西。接着，把自己的屋子也给对方看一角。','每个街区都有一样旧物待修。接上回线就能动手。要是放下了，点电话翻换班簿，接着来。'],
 ['替你接的电话','修好旧物，约人替你值七十分钟。一条街只能请一回，每天最多一人。也能从杯子旁边请。','翻换班簿，重听替你接的三通电话。按便条找对一通，决定代接联交给谁。办妥六张就能带到最后一班。'],
 ['兼职与添置','点工牌找活做。每班最多两趟。开工要扣时间。半途收工还有底薪，不必为了工钱错过一通要紧的电话。','出门去五金行。复写纸能让你多收誊写费。缺钱时别忘了热粥，实在熬不住就找街坊帮忙。'],
 ['操作和显像','右键或退出键返回。制表键选控件，回车确认。左右键在现场挪动五分钟。每个常用动作都能改键。','屏幕默认平面。机壳下的拨钮可以切换原色、辉光和显像管。屏幕调校能单独改荫罩和曲率。'],
 ['进度与安全','现场会自动留档，每班开始与转接前也各备份。三盘手动存档不会被新一局替换。','电脑换位置或更换浏览器前，先把带子导出。本机不许存储时，关闭前也要记得导出。旧作进度独立保留。'],
 ['并排对照','点「看原件」，或在查号台挑好两张纸签，选「并排对照」。先读线轴上方的问题，在两件东西上各找一个地方。','可以从左往右牵线，也能两边各点一次。没看清就选「照一照」。对上了，小满会在旧闻背后写几句。'],
 ['请人引路','第二班起，每份案卷都有个能递话的街坊。先找到接电话的人想看的那件东西。就算没接旧案，也能靠认人请他帮忙。','查号台翻名片。听说他曾做过一件事，就去看他的「十秒日常」。看对了，按「提起往事」。口信会装进旧闻。'],
 ['坐一趟车','一条街的第二班到第四班，可以在早讯、来信或车站买票。花四元和五十分钟。中途放下，车站能再上车。','记住乘客说的两样东西。看窗外的站牌，在对的那站拉铃。车票别扔，下次遇见他，还能拿出来看看。'],
 ['找一封信','桌角信封里，选「限时」看快要过期的事。按日翻可以看哪天谁来过。搜几条线索，把它们用空格隔开。','在查号台点右边的分签。试试把姓名和职业用空格隔开。按「合查证物」能回到底单，之前选的物件还在。'],
 ['机关和原件','复原台右手边夹着三行原件。点已经找到的那一行，看大图或翻回现场。点还空着的一行，能去翻那一天的录像。','第一层讲操作，第二层讲思路，第三层会在下一步标角灯。还可按「看解法」或「重听」。离开以后能接着做。'],
 ['交班以后','末班接线前，可以托起抽屉。对照三张底联，找到同一扇窗。寄一张照片，挂断前能换。最终去向可逐个读条件。','在尾声看「几个月后」。翻住户簿找旁注，或看留下的定格。还可以重接最后一通，早先做过的事会保留。']
]
panels.help=s=>{
 let j=s.i||0
 const a=helpText[j]
 slip('接线员随身手册　'+(j+1)+' / '+helpText.length)
 const part=floor(j/6)
 paperTabs([[0,'第一夜'],[1,'街坊'],[2,'日常与操作'],[3,'调查窍门']],part,m=>s.i=m*6,50)
 for(let i=part*6;i<part*6+6;i++)pencil(49,55+i%6*26,130,helpText[i][0],String(i+1),()=>s.i=i,'part'+i,j===i,j===i?P.mark:P.ink,25)
 dotted(189,58,177,P.faint,true)
 type(200,59,a[0],P.mark,1)
 text(200,82,a[1],226,P.ink,4)
 text(200,145,a[2],225,P.blue,4)
 key('training',359,24,67,19,'新手带班',()=>go('training'),'blue')
 key('prev',203,215,107,22,'上页',j?()=>s.i=j-1:null)
 key('next',317,215,107,22,'下页',j<helpText.length-1?()=>s.i=j+1:null)
 key('go',49,215,129,22,'按键表',()=>go('keys'),'red')
}

