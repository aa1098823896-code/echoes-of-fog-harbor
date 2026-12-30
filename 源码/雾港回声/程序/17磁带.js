function playLength(a){
 if(a.real==null)return '计时未启用'
 let secs=floor(a.real),t=floor(secs/60)
 return t>=60?floor(t/60)+' 小时 '+zero(t%60)+' 分':t+' 分 '+zero(secs%60)+' 秒'
}
const slotTitle=['自动进度','手动一','手动二','手动三','本班开始','转接之前']
function pickSlot(i){
 const val=getSlot(slots[i])
 if(!val)return tell('这盘没有进度。')
 if(g&&!ui.inMenu)return ask('要从这里继续？','会用这盘带子替换当前的自动进度。',()=>loadRun(val),'读入')
 loadRun(val)
}
function putSlot(i){
 if(i<1||i>3||ui.inMenu||!g)return
 const run=()=>{save(slots[i]);fx('press');tell(writable?'存好了　'+slotTitle[i]:'暂存在本窗口，请导出进度。')}
 if(getSlot(slots[i]))ask('覆盖「'+slotTitle[i]+'」？','旧带子会被抹掉。',run,'覆盖')
 else run()
}
panels.vault=s=>{
 let k=s.i??0,i=slots[k],data=slots.map(getSlot),a=data[k]
 deck('存档与回顾',writable?'断电保护　已接通':'临时保存　请导出')
 for(let j=0;j<6;j++){
  const n=data[j],u=35,y=52+26*j
  const hot=hit('slot'+j,u,y,216,25,slotTitle[j],()=>s.i=j)
  panel(u,y,216,25,C.black,0x8a6d6b,hot?0xf3bc75:j===k?0xcf925b:0x493845,0x312532)
  lampEye(u+11,y+12,n!=null,C.red,3)
  const when=n?n.end?'结局':date(n.day)+' '+hm(n.m):'空白',fg=hot||j===k?P.ink:C.text,ink=hot||j===k?P.ink:C.light
  if(langBook)langPair(u+20,y+6,189,slotTitle[j],when,fg,ink)
  else{type(u+20,y+6,slotTitle[j],fg);right(u+209,y+6,when,ink)}
 }
 panel(262,52,185,152,C.black,0x855647,0x241726,0x49313b)
 tapeBody(307,57,.5*(k+1),a?0xc34530:0x715356)
 center(263,118,183,a?paperModes[a.mode]:'手动盘可以留三份',C.gold)
 center(263,134,183,a?DIST[district(a.day)].area+'　接通 '+Object.keys(a.decisions).length+' 户':ui.inMenu?'进游戏后可以写入。':'本机离线保存。',C.light)
 if(a)center(263,151,183,playLength(a),C.text)
 deckKey('export',270,174,82,'导出',a?()=>writeTape('雾港回声-'+slotTitle[k]+'-'+date(a.day),a):null)
 deckKey('import',355,174,83,'导入',importRun)
 deckKey('collection',34,216,104,'结局收藏',()=>go('collection'))
 deckKey('backTitle',143,216,102,'标题页',()=>go('title'))
 deckKey('save',263,216,86,'写入',k>0&&k<4&&!ui.inMenu&&g?()=>putSlot(k):null)
 deckKey('go',353,216,90,'读档',a?()=>pickSlot(k):null,true)
}
const modeDetails={
 normal:['接线员','第一通电话从一间本该空着的房间打来。四十八班，十二片街区，找回失踪七年的母亲留下的声音。','能回放、跳过等待。需要维持生活，交租，留意电话局的耳目。'],
 hard:['独立调查','自行找出有用的时间和东西。回放默认不标出动静，不自动暂停。查不到时可以向案卷求提示。','房租每班多四元，出示错误证据也可能引起怀疑。'],
 calm:['慢慢看','可以跟到每条线路的最深处。居民、真相、选择和结局都保留。','不用付房租，也没有饥饿、疲劳或稽查。托你办的私事仍有时限。'],
 free:['自由观察','所有房间同时向你开放。随时跳到一个时刻，看每一份工作和每一盏灯。','不结算。案卷变为选景册。可以暂停、回看、录下想留的片段。'],
 extra:['夜班电台','在已经接通的港区顶夜班。对照听众的描述找物件，答对细节，尽量保住连续答对的纪录。','每轮接四条临时委托。随时交班。'],
 editor:['自编留言','自选场景、时刻、物件和位置，再写下问题和三个答案。','最多六条。可以试玩，也能把委托单导出给别人。']
}
panels.modes=s=>{
 const mode=s.mode||'normal',spec=modeDetails[mode]
 slip('选择玩法','雾港　1986')
 Object.entries(modeDetails).forEach(([k,a],j)=>{
  pencil(48,60+j*26,130,a[0],'',()=>s.mode=k,'mode-'+k,mode===k,P.ink,25)
 })
 dotted(188,58,174,P.faint,true)
 type(201,62,spec[0],P.mark,2,222)
 text(201,87,spec[1],222,P.ink,5)
 text(201,158,spec[2],222,P.blue,4,14)
 key('help',46,218,131,20,'操作说明',()=>go('help'),'ghost')
 key('go',293,218,130,22,'开始'+spec[0],()=>begin(mode,null,false,true),'red')
}

