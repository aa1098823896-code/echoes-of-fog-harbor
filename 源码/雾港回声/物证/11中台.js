// 41—44。时间戳不随回看的时钟转动，接线联不写出后来才记的姓名。
function chairLegs(x,y,col=0x8a4939){
 const b=mix(col,I,.5)
 chamfer(x-17,y-35,34,28,3,b);panel(x-15,y-33,30,24,I,G,col,b)
 for(let i of [-13,11])box(x+i,y-8,4,25,b)
 poly(col,x-14,y-9,x+14,y-9,x+18,y,x-18,y)
 box(x-17,y,35,4,b)
}
function copyList(n){
 const t=['姓名','日期','地址','代号','号码']
 blank(13,20,150,76,0xddc29a)
 for(let i=0;i<5;i++){
  let x=17+28*i,on=i%2===n
  ct(x+14,30,t[i],K);outline(x,49,29,30,0x915347)
  if(on)tickMark(x+8,60,BLUE)
  else{line(x+6,56,x+21,71,BR);line(x+6,71,x+21,56,BR)}
 }
}
function fileTransfer(title,s1,s2){
 blank(34,16,124,90,0xb77067);stationery(title,4,0xedc48d,3)
 for(let j=0;j<2;j++)markText(38,43+18*j,String(j+1)+'  '+[s1,s2][j],BLUE)
}
piece(160,[27,20,117,65],'八点十分，椅子还空着',()=>{
 cardPhoto(14,11,147,94,'08:10  10 / 13')
 dial(53,48,26,8,10)
 chairLegs(100,67);chairLegs(134,67)
 micro(117,93,'HALL',K)
})
piece(161,[32,41,111,51],'十七人八点零六分签到',()=>{
 stationery('签到簿',4,0xf1d2a5,4)
 markText(40,44,'08:06',BR);markText(87,44,'17 人',BLUE)
 scrawl(42,63,90,2,BLUE);markText(40,78,'08:15',V);markText(88,78,'锁门',BR)
})
piece(162,[31,40,108,52],'敲槌后门外喊了三遍',()=>{
 tapeBody(26,38,.2,BLUE)
 for(let j=0;j<3;j++)path(J,53+22*j,25,59+22*j,16,65+22*j,25)
 blank(103,57,45,31);ct(126,67,'开门',RD)
})
piece(163,[29,34,119,53],'井下面是一条路',()=>{
 typeBox('进  来    ')
 path(J,24,73,41,79,38,85,51,87)
 line(95,54,110,70,RD);line(110,54,95,70,RD)
})
piece(164,[28,31,121,68],'井、旁和耳朵',()=>{
 for(let i=0;i<3;i++){
  let u=26+43*i,y=32+12*i
  capBox(u,y,34,36,0x80523c);panel(u+4,y+6,26,24,I,L,0xd1b7a4,BR)
  ct(u+17,y+12,['井','旁','耳'][i],K)
 }
})
piece(165,[38,35,103,56],'空的四格，等人进来听',()=>{
 stationery('审批稿',0,0xdfcbac,2)
 ct(87,45,'来人可以',K,1);dotGrid(49,63,4,1,20,BR)
})
piece(166,[28,26,113,53],'日期和代号两项打了勾',()=>{
 copyList(1);ringMark(89,21,11,G,2);box(78,14,23,13,BLUE);micro(84,17,'017',L)
})
piece(167,[30,44,115,41],'总台能抄走的三样',()=>{
 copyList(0)
 for(let i of [1,3]){box(17+i*28,25,28,58,BLUE);box(19+i*28,29,24,49,K)}
 for(let j=0;j<3;j++)micro(27+56*j,83,j+1,V)
})
piece(168,[25,40,125,52],'只让第二、四栏透光',()=>{
 blank(20,16,136,84,0xd2b288,5)
 ct(83,24,'外借章',BR,2)
 for(let i=0;i<5;i++){
  const x=26+25*i
  outline(x,45,24,31,BR)
  if(i%2)ringMark(x+12,60,9,RD,2)
  else box(x+2,47,20,27,CH)
  micro(x+10,82,i+1,K)
 }
 box(63,59,51,3,RD)
})
piece(169,[38,38,103,52],'同一通电话结算两次',()=>{
 fileTransfer('任用书','接线员　计件','新址　　计件')
 scrawl(40,89,86)
})
piece(170,[36,43,104,56],'两栏各自汇总',()=>{
 fileTransfer('复写底联','时间　地址号','转给谁')
 badge(80,77,'分开算')
})
piece(171,[31,36,112,50],'十七户没有填新址',()=>{
 stationery('拆线记录',3)
 markText(38,46,'17 户',BLUE);markText(88,46,'新址',RD)
 box(77,39,1,55,BR)
 scrawl(39,64,35,5,V)
})
piece(172,[96,36,59,45],'齿口是一枚五角星',()=>{
 cutKey(52,54,65,-1)
 let pts=[]
 for(let i=0;i<10;i++){
  let t=i*PI/5,r=i%2===0?19:8
  pts.push(120+r*sin(t),54-r*cos(t))
 }
 poly(G,...pts);circle(120,54,5,BR,I)
})
piece(173,[63,40,50,45],'中间那个名字',()=>{
 blank(22,23,132,67);ct(88,33,'作者',BR,1)
 ct(89,57,'易姨　席纪　江白',K);box(77,71,25,1,RD)
})
piece(174,[78,34,64,56],'把热水划掉换凉茶',()=>{
 flask(69,98,28,73,SIL,BR,'热水')
 slipN(96,28,'凉','茶',L)
 path(RD,54,56,86,79);line(54,79,86,56,RD)
})
piece(175,[42,42,94,54],'速记员的请假条',()=>{
 stationery('分机',3,0xb1c3c7,4)
 ct(84,44,'速记室　008',K);scrawl(42,66,37)
 badge(85,71,'请假',RD)
})
