// 南街夜校收到的电文。首条随当日街坊变化，后两条从同城短讯里派发。
// 每个括号里依次是原字、错铅字和备用铅字。
const rushSheets=[
 '正寄按收件号，退信按寄件号。看头两位，按号段投袋。',
 '读懂工单上的条件，推断三盏灯的先后。接完立即验收。',
 '先找出清样上的错字，再从字盘里拣出正确的铅字。'
]
const telegraphText=[
 '风(暴瀑爆)来前请把窗扣好','守塔人借走一把铜(匙题是)','缺角船票也可登(船舷般)','夜班机器少了一卷(纸低织)',
 '急洗之前请换红(灯订钉)','(胶校郊)片放完别倒过来','唱片请用软(布市币)包好','衣(袖油柚)还得放长一寸',
 '鱼行统一复(秤平坪)一次','煮面水请另用大(锅铜钢)','笼外那只鸟也(算筷笛)上','新到冰(糖塘搪)按斤发票',
 '四十二路车入库检(修体休)','南门有旧(钟种冲)等人来领','桥东检票处挪后(三王兰)步','(扳板版)道房添一副手套',
 '新(病柄丙)床明天上午运到','白布和袖标分开(洗选先)','送信先喂足两(把吧扯)米','新生儿家属请带(毛手丰)巾',
 '后台少一块(镜境竟)子','散场灯暂缓一(分份纷)钟','牵线木(偶隅遇)送回戏园','旧戏服按件清(点占店)',
 '北墙的砖不能再(敲高敞)了','船身漆要等两天才(干千于)','吊臂下禁(止正址)行走','食堂余(饭反返)可带回家',
 '邮戳模(糊湖胡)请找值班员','易碎件外面缠(绳蝇神)三圈','织机零件请按(图团围)领取','邮车过桥时勿(探深摇)头',
 '话筒前请留半步空(隙膝除)','(塔搭答)顶信号灯每月更换','收音机维修暂缓(收放牧)费','海风预(报服板)挪到晚间',
 '水压表上的字请(抄炒吵)两遍','(谷台古)仓明天开放半天','学生可在屋里等(雨两南)停','山上旅社还剩一间(房防访)',
 '听证会可带(家冢蒙)人旁听','付(印迎即)以前请签名','门卫留存一张来访(证征正)','借来的(椅倚骑)子请归还',
 '盐滩潮湿请穿(靴鞋革)子','请把窗边的火(吹炊次)灭','船上晚餐开(到倒刀)九点','最后一通电话不计(费废贵)',
 '四十七号线(路各格)申请销号','港口将于正(午牛许)封闭半日','轮值人员请到塔下签(到倒列)','未签收的信请退回(东车冻)街',
 '明晨邮船临时改(道到首)西堤','原籍渔民可续(领邻铃)油票','本期人事名录存档三(份分纷)','十四时开闸清理漂浮(物勿务)',
 '总机室有一把手(摇遥谣)电扇','南门路口通往夜班食(堂裳常)','监工帽与工牌一(起齐超)下发','万家灯火长明不(熄息惜)',
 '退件木箱放在(外处夕)头','晚上可往北门寄(钱线铜)','住址有变请把旧(址趾杜)划掉','夜班工钱请当面(数教救)清',
 '发往海上的急件请(另力别)标','接线室的(猫描锚)跑出来了','灯泡账单已贴在(墙蔷抢)上','禁止私下(转传专)卖工牌',
 '每个窗口都有(笔毛笑)和纸','月底发放防寒手(套夸奈)','电车站牌又往东挪了两(尺迟尽)','新(闻闯问)请以当晚电报为准'
]
function wireText(v){
 const m=v.match(/^([^()]*)\((...)\)([^()]*)$/u)
 if(!m||m[2].length!==3||new Set(m[2]).size!==3||m[1].length+m[3].length>11)throw Error('电报用字 '+v)
 const [,left,set,right]=m
 return [left+set[0]+right,left+set[1]+right,set[2]]
}
const nightType=telegraphText.map(wireText)
function wireJob(d,n){
 const start=mod(d*5+n*9,24)
 return [nightType[d-1],nightType[48+start],nightType[48+mod(start+7,24)]]
}
const bulbColors=['琥珀','红','白']
function rushCircuit(w){
 let [a,b,c]=w.order.map(i=>bulbColors[i]+'灯')
 return [
  b+'不在两端，'+a+'比'+c+'先亮。',
  c+'紧跟'+b+'，'+a+'不能最后亮。',
  b+'紧跟'+a+'，'+c+'不能最先亮。',
  c+'先不亮。'+b+'第二，'+a+'在'+c+'前。'
 ][w.shift%4]
}
function correctSlot(w){
 let pair=w.rows[w.step]
 return Array.from(pair[0]).findIndex((ch,j)=>ch!==pair[1][j])
}
function slugKeys(w){
 let i=correctSlot(w),row=w.rows[w.step]
 let a=[row[0][i],row[1][i],w.letters[w.step]]
 let start=mod(Math.imul(3997*w.step+8191*w.shift+314,w.pieces[w.step]+1),7)
 if(start%2)a.reverse()
 return Array.from({length:3},(_,i)=>a[mod(i+start,3)])
}
function parcelMark(w,n){
 let to=w.pieces[n],fast=w.rush,back=fast&&mod(w.shift+n,3)===0
 const order=w.order
 const r=mod(w.shift*17+n*19+11*w.pieces[5],30),v=mod(w.shift*2671+n*1519+523,10000)
 const code=j=>String(10+order[j]*30+r)+String(mod(v+1357*j,10000)).padStart(4,'0')
 const other=mod(to+1+mod(w.shift+n,2),3)
 return {back,from:code(back?to:other),to:code(back?other:to)}
}
