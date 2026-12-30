// 开着的窗、书架与桌面都连回原来的操作，底部留作口述，没有一层常驻图标墙。
panels.attic=s=>{
 const t=ui.dim?4:ui.t,h=upstairs(),n=DIST.filter(z=>chapterFound(z.id)).length
 loftRoom.show(t,s)
 let tip='',call=(id,r,name,run)=>{
  const hot=hit(id,...r,name,run,'object')
  if(hot)tip=name
  if(hot||s.markers)corners(...r,hot?C.gold:0xffecd4,hot?6:3)
 }
 call('photos',[59,24,57,28],'相片　去暗房看看',()=>openPhotos())
 call('books',[42,53,77,24],'翻换班簿，找人来代班',reliefBook)
 call('radio',[42,78,46,27],'床头的旧收音机',()=>go('radio'))
 call('pane',[140,36,188,95],s.open?'关窗　把风留在外面':'开窗　听听堤上驶过的电车',()=>togglePane(s))
 call('ticks',[357,29,35,38],'现在是 '+hm(g.m)+'。回看之前的录像',()=>go('replay'))
 call('chart',[395,52,48,44],'墙上的雾港地图',()=>go('district'))
 call('lamp',[398,97,47,28],ui.lamp?'关掉台灯':'打开台灯',()=>{ui.lamp=!ui.lamp;storePrefs();fx('press')})
 call('phone',[393,125,30,19],bellTime()?'有人打进公话，快去接':'拨个电话',pickup)
 call('screen',[332,90,61,58],'回到值班桌前',toWatch)
 call('meal',[309,130,22,25],'吃点东西，或者歇一会儿',()=>go('life'))
 call('bed',[7,138,134,60],'床边　吃饭、打盹或交班',()=>go('life'))
 call('stepOut',[20,206,53,25],'穿鞋出门',()=>go('city'))
 call('kitten',[141,174,35,42],h.pet.length>=3?'摸摸两分':'摸摸窗外来的黑猫',()=>sitDown(s,'cat'))
 call('xiaoman',[177,132,65,78],'小满　看看她拆开的信',()=>go('mail'))
 call('sip',[244,195,20,22],'喝一口温水',()=>sitDown(s,'sip'))
 call('trunk',[265,164,66,46],n?'把木箱里的旧物拿出来':'空木箱　读母亲留下的便笺',trunkEntry)
 call('pen',[275,211,49,28],'想记下什么？',()=>openScratch())
 box(0,246,480,24,0x181321);box(0,246,480,1,0xb0523d);box(0,248,480,1,0x593443)
 key('back',5,248,49,22,'返回',back,'flat')
 box(57,252,1,14,0x693e43)
 type(65,253,hm(g.m),C.gold)
 center(102,253,210,cut(tip||'小满的阁楼　'+date(g.day),209),tip?C.gold:C.text)
 key('markers',315,248,46,22,s.markers?'收起':'提示',()=>s.markers=!s.markers,s.markers?'lit':'flat')
 key('box',363,248,48,22,'木箱',trunkEntry,n?'lit':'charcoal')
 key('go',414,248,61,22,'回桌前',toWatch,'red')
}
