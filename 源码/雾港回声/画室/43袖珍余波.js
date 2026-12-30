// 回访留下的实物。取完整镜头的所在位置，按所在窗格分别画两种尺寸。
// 从结案那一分钟起才出现。场内的票据、红绳、窃光和玻璃相互独立。
const pocketAfter=[
 '倒杯 信堆 封帘','新钥 照组 羽毛','补灯 栅栏 章单','片条 回信 捆片',
 '缝片 合照 空框','片箱 电影 秤签','红巾 右手 座次','短袖 叠布 量尺',
 '添碗 晒布 圈账','硬币 小报 油碟','外鸟 彩带 鸟牌','瓶底 糖纸 刻痕',
 '玩具 道岔 工牌','收据 三钟 信封','签收 指印 缠框','链钥 断照 信鸽',
 '洗票 双话 风车','出院 双角 手套','毛巾 抄字 铁丝','两手 姓名 问号',
 '发条 报框 鞋印','平海 戏票 帆船','螺钉 凿刀 花名','旧靴 屋群 双锁',
 '铸钱 空匣 厂牌','水盆 皮鞋 再按','撬杠 数字 红结','加肉 空碗 贴饭',
 '小满 垂笔 空信','十七 锈线 脚印','双卡 话筒 断巾','信串 邮袋 票钥',
 '耳机 赤钮 纸船','电线 海图 挡板','旧球 双报 补角','五格 独碗 白纸',
 '水珠 水机 线圈','号码 辣椒 蜡油','小鞋 烟囱 作业','牙刷 长凳 束花',
 '门闩 椅照 木槌','校样 大字 罚单','登记 相绳 帽子','出牌 转话 椅子',
 '白鞋 路线 帽间','独影 新烛 水碗','葱碗 窗扇 饭盒','亭光 对灯 检修'
].map(s=>s.split(' '))
function afterAt(q,over){
 const {s,c,t,L,w,h,big,X,Y,red,light,plank,ivory,seat,shine,frame,desk,dial,pane,plant,disc,pile,strip,canvas,suns,lamp,lit,tint}=q
 const n=s.response
 if(n<0||over===remnants[c].behind)return
 const [a,b,u,v]=remnants[c].rects[n]
 let k=pocketAfter[c][n],x=X(a+u/2),y=Y(b+v/2),base=Y(b+v)-1
 let len=L(12,9),r=L(4,2),z=L(8,5)
 const set=seed
 seed=c*219+n*34+2
 const blue=0x4e84a8,brass=0xf8b543,white=0xffefdf,leather=0x823433
 function note(x0=x,y0=y,col=ivory,l=len,z1=z){
  const l0=x0-floor(l/2),v0=y0-floor(z1/2)
  frame(l0,v0,l,z1,col)
  box(l0+2,v0+2,l-4,1,leather)
  if(z1>=7)box(l0+2,v0+4,l-6,1,tint(col,.52))
  p(l0+l-3,v0+z1-2,red)
 }
 function coin(z1,z2,c1=brass,r1=2){
  oval(z1,z2,r1,r1,ink);oval(z1,z2,r1-1,r1-1,c1);p(z1,z2,light)
 }
 function photo(x0,y0,w1=L(8,6),h1=L(10,6)){
  frame(x0,y0,w1,h1,light)
  box(x0+1,y0+1,w1-2,h1-3,0x46354b)
  oval(x0+floor(w1/2),y0+floor(h1/2),L(2,1),L(2,1),plank)
 }
 function key1(x1,y1){
  oval(x1,y1,L(3,2),L(3,2),brass);oval(x1,y1,L(2,1),L(2,1),leather)
  box(x1,y1+2,1,z,brass);box(x1,y1+z-1,3,2,brass);p(x1,y1-2,ivory)
 }
 function shoes(col){
  for(let i of [-1,1]){
   const a=x+i*L(5,3),k=i===-1&&s.c===38?r-1:r
   box(a-k,base-k-2,k*2+1,k+3,ink);box(a-k,base-k*2,k+2,k*2,col);box(a-k,base-3,2*k,3,col)
   box(a-k,base-1,k+2,1,0xf69668)
  }
 }
 function spill(x1=x){
  oval(x1,y+2,L(9,6),L(4,2),0x9c7061);oval(x1,y+2,L(7,5),L(3,1),0x50729e);box(x1-3,y+1,3,1,white)
 }
 function ring(x1=x,y1=y,c1=ivory){
  for(let i=0;i<28;i++)p(x1+R(cos(i*TAU/28)*r*1.5),y1+R(sin(i*TAU/28)*r),c1)
 }
 function cutout(col){
  let width=X(u)-4,height=Y(v)-2
  box(X(a)+2,Y(b)+1,width,1,col);box(X(a)+2,Y(b+v)-2,width,1,col)
  box(X(a)+2,Y(b)+1,1,height,col);box(X(a)+1+width,Y(b)+1,1,height,col)
 }
 function leg(a,b,c,dir){
  for(let i=0;i<3;i++){box(a+i*dir,b-i,1,4,c);p(a+i*dir,b-i,light)}
  box(a,b+2,4,3,c)
 }
 const photoRow=(n=3)=>{let s=L(6,4);box(x-floor(n*s/2),y-r-2,n*s,1,leather);for(let i=0;i<n;i++)photo(x-floor(n*s/2)+s*i,y-r-1+i%2,s,L(9,5))}
 switch(k){
 case '倒杯':ring(x,y+3,0xbc8156);box(x-3,y-3,7,6,ink);box(x-2,y-3,5,5,0x80a7ac);box(x-3,y+2,7,1,light);box(x+3,y-1,2,2,light);break
 case '信堆':pile(x-8,base,len,L(4,2));tinyLetter(q,x-3,base-L(9,6));break
 case '封帘':pocketCurtain(q,X(a),Y(b),X(u),Y(v),0x9a373b);note(x,y,light,L(18,12),5);break
 case '新钥':case '链钥':line(x,Y(b),x,y-1,k==='新钥'?red:ivory);key1(x,y-2);break
 case '照组':case '相绳':case '椅照':photoRow(k==='相绳'?4:3);break
 case '羽毛':line(x-r,y+z,x+r,y-z,ivory);for(let j=-r;j<r;j++)box(x-j,y+j,4,1,white);break
 case '补灯':lamp(x,y-r);note(x,y+r);ring(x,y+r,red);break
 case '栅栏':for(let j=-2;j<3;j++)box(x+j*L(4,3),y-z,2,z*2,plank);strip(x-L(10,7),y,len+6);break
 case '章单':case '圈账':case '校样':note(x,y,ivory,L(16,11),L(11,7));ring(x,y,red);break
 case '片条':case '电影':{
  const l=k==='电影',d=l?L(7,5):X(u)-2,h=l?Y(v):L(8,5),left=x-floor(d/2),top=y-floor(h/2)
  box(left,top,d,h,0x391f32)
  for(let i=1;i<(l?h:d);i+=2){
   if(l){p(left,top+i,light);p(left+d-1,top+i,light)}
   else{p(left+i,top,light);p(left+i,top+h-1,light)}
  }
  if(l)box(x,top,1,h,ivory);else for(let z=0;z<3;z++)box(left+z*L(8,6)+1,y-1,L(6,4),3,plank)
  break
 }
 case '回信':case '信封':tinyLetter(q,x-r,y-r);break
 case '捆片':case '片箱':tiedBox(q,x-6,y-r,len,z,k==='捆片'?plank:0x5e4250);if(k==='片箱')box(x,y,4,2,light);break
 case '缝片':case '合照':photo(x-L(7,5),y-r,L(15,10),L(11,6));if(k==='缝片'){for(let i=-5;i<5;i+=2)p(x+i,y,ivory)}else{line(x-3,y+2,x+1,y-2,ivory);line(x+3,y,x-2,y-1,shine)}break
 case '空框':case '报框':case '缠框':cutout(k==='缠框'?0xd4b996:ivory);break
 case '秤签':petiteScale(q,x,y-4,L(6,4));note(x,base,ivory,7,5);break
 case '红巾':case '断巾':{
  const u1=L(17,12)
  for(let i=-floor(u1/2);i<floor(u1/2);i++)if(k==='红巾'||abs(i)>=2){
   let l=y+R(2*sin(i*.4+t*.6));box(x+i,l,1,r+2,red);p(x+i,l+1,i%3?0xde502e:shine)
  }
  break
 }
 case '右手':case '再按':case '手套':case '两手':{
  let col=k==='再按'?ink:k==='手套'?white:light
  if(k==='再按'||k==='右手')note(x,y,ivory,L(14,10),L(13,8))
  leg(x-r,y,col,1);if(k==='手套'||k==='两手')leg(x+r+2,y+1,k==='手套'?white:shine,-1)
  break
 }
 case '座次':case '五格':case '花名':case '姓名':case '问号':case '大字':{
  note(x,y,ivory,L(17,11),L(13,7))
  if(k==='五格'||k==='座次'){for(let i=-2;i<=2;i++)box(x+2*i,y+1,1,r-1,i===1?ink:red)}
  else if(k==='花名')plant(x+4,y+5,true)
  else if(k==='问号')micro(x,y-2,'?',red)
  else if(k==='大字')for(let i=-2;i<2;i++)box(x+i*3,y-1,2,L(5,3),ink)
  else if(big)shopSign(x-3,y-3,'穗',leather)
  break
 }
 case '短袖':photo(x-6,y-4);box(x-2,y,9,5,red);p(x+4,y+1,ivory);break
 case '叠布':pile(x-8,base,L(10,8),L(5,3),0xef705b);pile(x+1,base,7,L(4,2),0xe7ad66);break
 case '量尺':note();for(let i=0;i<L(8,6);i++)box(x-z+i*2,base-2,2,2,i%2?plank:shine);break
 case '添碗':case '独碗':case '贴饭':case '空碗':case '油碟':case '水碗':case '加肉':case '葱碗':{
  if(k==='油碟')ring(x,y+3,shine)
  else if(!['水碗','加肉','葱碗'].includes(k))note(x,y+2,ivory,L(16,11),L(10,6))
  let two=k==='加肉'||k==='葱碗'
  for(let i of two?[-1,1]:[0]){
   let b=x+i*L(6,4)
   soupMini(q,b,y,r,false)
   box(b-r+1,y-1,r*2-1,1,k==='水碗'?blue:k==='空碗'?plank:ivory)
   if(k==='葱碗')for(let j=-2;j<=2;j+=2)p(b+j,y-1,0x4e702e)
   if(k==='加肉')box(b-1,y-2,3,2,red)
  }
  break
 }
 case '晒布':case '毛巾':pocketCurtain(q,x-z,y-z,L(16,11),z*2,k==='晒布'?white:0x8fc0d0);if(k==='毛巾')p(x+2,base+R(mod(t*6,7)),white);break
 case '硬币':note();coin(x-3,y,brass,r);break
 case '小报':case '抄字':case '收据':case '出院':case '签收':case '白纸':case '登记':case '作业':case '罚单':case '锈线':case '工牌':case '出牌':case '检修':{
  if(['出牌','工牌','检修'].includes(k))line(x,Y(b),x,y,light)
  let col=k==='检修'?0xdd4733:k==='出牌'?0x8dbade:ivory
  note(x,y,col,L(16,11),L(12,7))
  if(k==='锈线'||k==='签收'||k==='登记')box(x-L(6,4),y+1,len-1,1,k==='登记'?blue:leather)
  if(k==='收据'||k==='工牌')box(x+1,y,3,3,red)
  if(k==='罚单'&&big)micro(x-5,y-1,'000',red)
  if(k==='作业')box(x-4,y-2,9,2,white)
  if(k==='白纸')box(x-L(6,4),y-L(4,2),len,z,white)
  if(k==='检修'){line(x-3,y+2,x+3,y-2,ivory);line(x-3,y-2,x+3,y+2,ivory)}
  if(k==='出院')for(let i of [-1,1])box(x+i*(z-2),y-4,2,3,plank)
  break
 }
 case '外鸟':case '信鸽':case '鸟牌':if(k==='鸟牌')note();else strip(x-z,y+2,len+3);doveMini(q,x,y-2-R(sin(t*.9)));if(k==='信鸽')p(x+1,y+1,light);break
 case '彩带':for(let i=-3;i<4;i++)box(x+i*3,y-r,2,z+abs(i),[red,ivory,shine,0x8e536e][i+3&3]);break
 case '瓶底':note();frame(x-3,y-6,7,8,leather);box(x-2,y-3,4,2,white);box(x-1,y-8,3,2,shine);break
 case '糖纸':case '指印':case '双角':case '双报':case '双卡':{
  let count=k==='糖纸'?4:2
  for(let i=0;i<count;i++){
   let j=x+R((i-(count-1)*.5)*L(8,6));note(j,y+i%2,ivory,L(8,6),L(9,5))
   if(k==='糖纸')coin(j,y+1,ivory,2)
   if(k==='指印')box(j,y,2,3,i?red:ink)
   if(k==='双角')p(j-3,y-3,white)
  }
  break
 }
 case '刻痕':for(let i=0;i<17;i++)p(x-L(9,8)+i,y-i%2,ivory);coin(x,y+4);break
 case '玩具':frame(x-L(8,6),y-r,L(17,13),z,red);box(x-r,y+1-r,z,2,ivory);coin(x-4,y+r,0x452535,r);coin(x+4,y+r,plank,2);break
 case '道岔':case '路线':case '海图':note(x,y,ivory,X(u)-2,Y(v)-2);path(blue,x-z,y-r,x-1,y,x+z,y);path(blue,x-z,y+r,x-1,y);p(x+3,y,red);break
 case '三钟':for(let i=-1;i<=1;i++)dial(x+i*L(8,5),y,r,light,0);break
 case '断照':photo(x-z,y-r,r+2,z);photo(x+2,y-r,r+2,z);break
 case '洗票':frame(x-6,y-3,len,6,blue);box(x-3,y,6,1,ivory);for(let k of [-1,1])frame(x+k*8-2,y-3,5,7,0xb46244);break
 case '双话':case '水机':for(let j of k==='双话'?[-1,1]:[0]){frame(x+j*5-4,y-4,9,8,j===1?red:plank);coin(x+j*5,y,ivory,2);box(x+j*5-4,y-3,8,2,ink)}ring(x+2,y+6,ink);break
 case '风车':fanMini(q,x,y);break
 case '铁丝':for(let j of [-2,-1,1,2]){let a=x+j*r;box(a,y-z,1,2*z,ink);line(a,y,a+2,y+4,plank)}doveMini(q,x,y+1,true);break
 case '发条':for(let i=0;i<8;i++)coin(x-8+i*2,y+i%2*3);note(x+3,y,0xf3b253,8,5);break
 case '鞋印':case '脚印':if(k==='鞋印')note(x,y,0xd8c9c1);for(let i=0;i<6;i++)box(x-5+i*2,y+i%2*4,2,2,0x432d4a);break
 case '平海':box(X(a),y,X(u),r,0x575071);box(X(a),y,X(u),1,shine);for(let j=0;j<9;j++)box(X(a)+ri(2,X(u)-5),y+ri(1,r+1),4,1,0xe09060);break
 case '戏票':pile(x-z,base,len,4,0xf7aa5b);tinyLetter(q,x,base-z);break
 case '帆船':case '纸船':box(x-z,y,len+2,2,ivory);poly(white,x-r,y,x,y-z,x,y);poly(shine,x+1,y,x+1,y-5,x+r+2,y);break
 case '螺钉':smallDoll(q,x,y-3,3);coin(x+5,base,plank);break
 case '凿刀':for(let i=-2;i<=2;i++){let a=x+i*3;box(a,y-5,1,7,ivory);box(a-1,y+1,2,4,plank)}break
 case '旧靴':case '皮鞋':case '小鞋':case '白鞋':shoes(k==='白鞋'?ivory:k==='旧靴'?leather:plank);break
 case '屋群':for(let i=-2;i<3;i++){let j=x+i*z;path(white,j,y+r,j,y-r,j+3,y,j+z-1,y-r,j+z-1,y+r)}break
 case '双锁':frame(x-r,y,2*r,5,brass);ring(x,y-1,ivory);coin(x,y+2,ink);break
 case '铸钱':case '空匣':frame(x-z,y-r,z*2,z,0x392339);for(let j=0;j<(k==='空匣'?1:4);j++)coin(x-z+3+j*4,y+1,shine,2);break
 case '厂牌':note(x,y,0xf0a457);line(x-z,y,x+z,y+2,ink);break
 case '水盆':spill();for(let i=0;i<6;i++)box(x-6+i*2,y+1+(i%2),2,1,i%2?red:ivory);break
 case '撬杠':line(x-r,base,x+r,y-z,white);line(x-r-1,base,x+r-1,y-z,ink);box(x+r,y-z,3,2,red);break
 case '数字':micro(x-8,y,'7 13',white);coin(x,y+1,0x66404b);break
 case '红结':line(x,Y(b),x,y,ink);box(x-4,y-2,9,4,red);line(x,y,x+3,y+7,red);p(x,y,light);break
 case '小满':if(big)shopSign(x-7,y-4,'小满',ivory);else for(let i=0;i<4;i++)path(ivory,x-5+i*3,y+2,x-3+i*3,y-1,x-2+i*3,y+1);break
 case '垂笔':box(x,Y(b),1,y-Y(b),ivory);box(x-1,y,3,z,ink);box(x-1,y,1,z,brass);p(x,base,red);break
 case '空信':case '信串':for(let i=-1;i<2;i++){tinyLetter(q,x-z+i*z,y-r+abs(i));if(k==='空信')box(x-z+i*z+2,y,4,1,ink)}break
 case '十七':for(let j=0;j<17;j++){let a=x-10+(j%6)*4,b=y-z+floor(j/6)*r;box(a,b,3,4,0x518094);p(a+1,b,j===7?red:white)}break
 case '话筒':case '转话':if(k==='话筒')note();tinyMic(q,x+4,y+r);break
 case '邮袋':frame(x-4,y-2,9,9,plank);box(x-3,y-3,7,1,ivory);micro(x-5,y-7,'170',ivory);break
 case '票钥':note(x,y,0x97c4de);key1(x,y-4);break
 case '耳机':ring(x,y,ink);for(let j of [-1,1])frame(x+j*r-2,y-1,4,6,0x7e4d50);break
 case '赤钮':for(let j=0;j<4;j++)coin(x-7+j*5,y,red);break
 case '电线':frame(x-6,y,11,7,plank);path(0xffbf4a,x-4,y+1,x+2,y-3,x+15,y-17);break
 case '挡板':frame(x-z,y-r,len,z,0x8b473c);box(x-z+2,y,len-3,1,0xca7441);break
 case '旧球':coin(x,y,0xc8552e,r+1);box(x-1,y-r,1,r*2,0xffcea6);p(x+1,y+1,ink);break
 case '补角':frame(x-z,y-r,len+2,z,0x715268);for(let i of [-1,1])for(let j of [-1,1])p(x-1+i*r,y-1+j*(r-2),light);break
 case '水珠':for(let j of [-1,1]){line(x,y-r,x+r*j,y,blue);p(x+r*j,y+floor(mod(t*6+j*2,5)),white)}break
 case '线圈':ring(x,y,ink);ring(x+1,y+1,plank);box(x,y+2,z,1,ink);break
 case '号码':note();ring(x+4,y+2,ink);break
 case '辣椒':note(x,y-2,plank);for(let j=0;j<4;j++){box(x+j,y+j*2,3,3,red);p(x+j,y+j*2,shine)}break
 case '蜡油':coin(x,y,red,r);box(x,y+2,1,4,red);break
 case '烟囱':path(white,x-z,y,x,y-z,x+z,y);box(x+2,y-z,3,5,ivory);q.puff(x+3,y-z);break
 case '牙刷':frame(x-3,y,7,6,ivory);box(x-1,y-5,1,7,red);box(x+1,y-8,1,10,blue);box(x-3,y-5,3,2,red);box(x+1,y-8,3,2,blue);break
 case '长凳':desk(X(a),y,X(u),z,leather);plant(x,y);break
 case '束花':for(let i=-1;i<=1;i++)plant(x+i*L(7,5),base,i===0);box(x-z,base-2,z*2,1,ivory);break
 case '门闩':strip(x-z,y,z*2,0x8a412f);box(x-2,y-1,3,4,brass);break
 case '木槌':note();line(x-r,base,x+r,y-r,leather);frame(x,y-6,9,6,plank);break
 case '帽子':oval(x,y,r+1,r,0x535776);box(x-z,y+2,z*2,2,ink);p(x,y,brass);break
 case '椅子':frame(x-z,y-z,len+2,z+4,plank);box(x-z,base-z,2,z,ink);box(x+z,base-z,2,z,ink);strip(x-z,y,len+2);break
 case '帽间':note(x,y,light);box(x-1,y-2,2,4,red);break
 case '独影':waxMini(q,x+4,base,r+1,true,0xd34330);break
 case '新烛':for(let i=-1;i<=1;i++)waxMini(q,x+i*4,base,z,true,i?red:ivory);break
 case '窗扇':pane(x-z,y-z,z*2,z*2,2,1);break
 case '饭盒':pile(x-6,base,len,L(4,2),ivory);q.puff(x,base-z);break
 case '亭光':case '对灯':box(x-4,y-z,8,2,ivory);suns.push([x,y-r,L(11,7),.6,0xffb047]);if(k==='对灯'){box(x+7,y-z,6,2,light);suns.push([x+8,y,L(11,7),.6])}break
 default:throw Error('缺失的小窗回访 '+k)
 }
 seed=set
}
