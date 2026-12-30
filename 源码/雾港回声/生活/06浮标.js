// 无编号的电台：藏在日用品背后的十二个频点，构成母亲给女儿的一封信。
// 先听见信号也能收下，街坊家中的记号只负责指路。
const offshore=[
 [0,0,921,'小','你还记得那盏灯吧。你两岁，烧得睁不开眼睛。我拿自己的手替你挡住灯，挡了一个晚上。'],
 [1,1,974,'满','咱俩看过一次电影，胶片卡住了。你说，妈妈，他们可以永远抱在一起了。'],
 [3,2,1002,'别','没有纸的时候，我总把话写在包药的纸上。很苦，对吧？现在我把话留下，药我自己喝了。'],
 [0,1,893,'替','有人把你的考勤单寄来。你每天第一个到，最后一个走。你别像我。'],
 [2,0,1034,'我','鸽子歇在你床头的时候，千万别去拉它的腿。它只是借个地方，跟谁也没约好。'],
 [2,1,948,'说','木偶能开口，自己却一句话也说不上。我在幕后站了一晚上才明白。'],
 [1,2,996,'完','那天我还想跟你说好多好多话。拦水的闸一响，我只说得出你的名字。'],
 [0,0,1048,'那','那张写着我恨你的明信片，我收到了。邮戳很模糊，我拿面粉拓了个印子。'],
 [2,2,909,'句','有一年天气不好，我们一起挤在旧收音机旁边，把每一段噪音都当成你爸的回音。'],
 [3,1,1015,'对','等到你真站在我跟前的时候，我怕自己先说一句“你又瘦了”。让我练习练习。'],
 [1,0,1063,'不','你没有做错任何事。当时你来电，是我把接头拔了。往后你想挂就挂。'],
 [3,2,962,'起','我排好了一桌椅子。有多的，不是等人。只是我不知道哪一把坐起来你会觉得自在。']
]
const buriedAt=(c,k)=>{
 const i=floor(c/4),a=offshore[i]
 return a&&a[0]===c%4&&a[1]===k?i:-1
}
const logsAt=()=>Object.keys(g.network.offshore||{}).map(Number).sort((a,b)=>a-b)
const callSign=()=>offshore.map((q,i)=>logsAt().includes(i)?q[3]:'□').join('')
const hiddenWord=i=>{
 const r=offshore[i],c=i*4+r[0],a=detailsOf(c)[r[1]]
 return {c,k:r[1],thing:a[4],freq:r[2],found:inspectedAt(c,r[1]),read:g.network.offshore?.[i]}
}
function readBroadcast(i){
 const n=offshore[i][2]
 g.network.mix=n;g.network.offshore??={}
 if(!g.network.offshore[i]){
  g.network.offshore[i]=now();g.trust++;fx('win')
  log('私台收录　'+dialNum(n)+'　'+offshore[i][3],3)
  if(logsAt().length===1)letter('不详','字条裹着磁芯','信里有十二个字。一条街一个。细看桌边和窗边那些寻常东西，抄下频点。嫌麻烦就用手转调台钮，灯会亮。','radio')
  if(logsAt().length===12)letter('林鹭','听完以后','我知道你现在想把这段声音剪接起来，还原我那句话。可我想亲口说一次。最后那一天，留一会儿给我。','radio')
 }
 go('offshore',{i})
}
function radioBacklog(i){
 const a=hiddenWord(i),found=a.found||a.read
 return [found?dialNum(a.freq):'未找到',a.thing,ROOM[a.c].spot]
}
function jumpToHidden(i){
 const a=hiddenWord(i),c=a.c
 const d=min(g.day,i*4+1)
 moment(d,d===g.day?g.m:1020,c);ui.inspect=true;ui.playing=false
 tell(ROOM[c].spot+'　细看「'+a.thing+'」',5)
}

