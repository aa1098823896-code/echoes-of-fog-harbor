// 台灯在玻璃里面发光，灯丝和双重玻璃反射分别画。按插孔、灯头或拖线都能接通。
function tungstenBulb(x,y,n,on,turn,hot){
 const glass=[0xf1a846,0xff3920,0xe6edff][n]
 const body=[0x785038,0x673348,0x55516b][n]
 const t=ui.dim?0:ui.t,phase=on?(ui.dim?1:ramp(t-turn,0,.28)) :0
 const strength=on?.78+.20*phase+.02*sin(t*5+x):hot?.13:0
 const dim=0x222031,ivory=0xffedc6,wire=on?0xffedaf:0xc98859
 const bloom=on?(n===0?0xff822f:n===1?0xff2317:0xe3d4ff):glass
 lampBloom(x,y,66,58,bloom,.04+.35*strength)
 if(on)for(let j=0;j<13;j++){
  let a=PI*1.17+j*PI*.14,r=R(32+3*cos(j*2+t*.5))
  for(let k=0;k<5;k++)glaze(x+R((r+k)*sin(a)),y+R((r+k)*cos(a)),glass,.43-k*.07)
 }
 // 陶瓷圈与黄铜螺纹
 oval(x,y+54,36,6,0x151321);oval(x,y+52,33,5,0x231722)
 for(let j=0;j<4;j++){
  let r=[29,28,24,18][j]
  oval(x,y+50-j*3,r,5,ink)
  oval(x,y+49-j*3,r-1,5,[0x835956,0xc3865c,0x916456,0x805448][j])
  box(x-r+4,y+46-j*3,8,2,ivory)
 }
 for(let j=-1;j<2;j++)box(x+j*6,y+49,3,2,0x664146)
 box(x-13,y+25,27,19,0x1a1021)
 for(let i=0;i<5;i++){
  const b=y+24+4*i
  for(let k=0;k<24;k++){
   let m=k<4?0x79483c:k<9?0xf6bb78:k<16?0xc6844e:k<21?0x845247:0x6e463b
   box(x-12+k,b+R(k/13),1,3,m)
   if(k%8<4)p(x+k-12,b+R(k/13),0xf3b471)
  }
 }
 // 玻璃轮廓上圆下窄，每行独立给出高光和二次反射
 for(let j=-23;j<=27;j++){
  let r=j<10?R(sqrt(max(0,23.4**2-j*j))):R(12+9*(1-ease((j-10)/17)))
  for(let i=-r;i<=r;i++){
   let contour=abs(i)/r,top=(j+23)/50
   let core=mix(body,dim,.52*(1-contour)+.21*top)
   let v=max(0,1-((j+1)**2+i*i)/611)
   let c=mix(core,glass,(.06+.16*contour**5+.8*strength*v+.20*strength))
   c=mix(c,ivory,v*v*strength*(n===1?.19:.42))
   if(abs(i)===r||j===-23)c=hot||on?mix(glass,ivory,.45):mix(body,glass,.45)
   if(i===-r+1||i===r-2)c=mix(c,glass,.4)
   p(x+i,y+j,c)
  }
  if(j<-7||j>6&&j<14){
   let a=x-r+R(j<0?4:5)
   box(a,y+j,j<-14?5:3,1,mix(glass,ivory,j<0?.74:.34))
  }
  if(j===-5||j===-6)box(x-r+4,y+j,2,1,ivory)
  if(j>-2&&j<10)box(x+r-5,y+j,2,1,mix(glass,ivory,.38))
 }
 const lineColor=on?0x893a23:0x261525
 for(let i of [-1,1]){
  line(x+i*3,y+23,x+i*9,y-3,lineColor)
  line(x+i*3+1,y+22,x+i*10,y-3,mix(wire,body,.53))
 }
 box(x-2,y+13,6,11,mix(0x84666b,glass,.26));box(x-2,y+15,1,7,ivory)
 for(let i=-9;i<=9;i++){
  let a=y-3+R(sin((i+9)*PI/18)*8)+i%2
  box(x+i,a-1,1,3,on?0xffba45:0x5f403f);p(x+i,a,wire)
 }
 if(on){lampBloom(x,y,23,24,bloom,.21);box(x-5,y+3,11,2,0xffec98);p(x,y+4,C.white)}
 else{box(x-4,y+2,9,2,0xdda462);p(x,y+3,C.white)}
}
function bulbBench(w,s){
 const progress=w.seq.length
 shiftFrame(w,'依次点灯，或拖插头接线。三盏亮起就验收。',0x262237)
 panel(17,48,445,173,0x160d1b,0x976552,0x473849,0x211525)
 panel(22,53,435,163,0x211628,0x4a3945,0x211f31,0x875b50)
 for(let n=0;n<3;n++){
  let x=99+141*n
  for(let j=-8;j<=8;j++){
   let y=90+(j+8)*6
   box(x-50,y,100,2,0x181827);box(x-51,y+2,101,1,0x302a3a)
  }
  for(let j of [-1,1])if(n>0||j>0)box(x+j*61,81,1,131,0x3f3041)
 }
 for(let j of [30,448])for(let i of [60,209])screwAt(j,i)
 // 因果不同的两种工单，普通给顺序，加急只有条件。
 sheetOf(75,47,331,29,0xe9cc97,9)
 box(89,50,1,24,0x9a5141)
 for(let x of [81,399])for(let y of [53,61,69])oval(x,y,2,2,0x604041)
 const order=lampOrder(w)
 if(!langBook||!twoLineKey(92,49,299,25,order,P.ink))center(92,55,299,order,P.ink,w.rush?0:1)
 tapeOn(60,50,38,0xb68052);tapeOn(382,57,36,0xb68052)
 const cords=[0xe44326,0x5866ae,0xf1b445],held=ui.down==='jackLead'&&ui.dragging
 for(let n=0;n<3;n++){
  let x=99+141*n,y=107,pos=w.seq.indexOf(n),lit=pos!==-1
  const hot=hit('work'+n,x-53,79,114,103,(lit?'拔下这一盏及其后面的线':'点亮')+' · '+lineString(lampName(n)),()=>{
   const remove=w.seq.includes(n)
   workStep(n)
   if(g.work&&!remove){s.turned=s.turned||{};s.turned[n]=ui.t}
  })
  tungstenBulb(x,y,n,lit,s.turned?.[n]??-4,hot)
  socket(x+39,149,hot,lit,lit?cords[pos]:C.gold)
  panel(x-31,165,62,18,ink,0xebb773,hot?0xffda86:0xdeb271,0x493338)
  center(x-31,168,62,lampName(n),P.ink)
  if(lit){
   let b=x-40
   oval(b,103,11,11,ink);oval(b,103,10,10,cords[pos]);oval(b,103,8,8,0x251b29)
   center(b-9,97,18,''+(pos+1),C.white)
  }else if(hot)corners(x-48,82,103,100,0xffd07b,5)
 }
 // 弧形接线只落在玻璃和文字以外。
 for(let i=0;i<3;i++){
  let x=99+141*i,y=201,col=cords[i]
  const plugged=w.seq[i]!=null,on=i===progress
  panel(x-45,192,89,20,C.black,0x855342,0x3b273b,0x121019)
  box(x-39,y-5,5,10,col);box(x-39,y-5,1,10,C.gold)
  micro(x-31,y-2,'0'+(i+1),on||plugged?C.white:C.dim)
  oval(x-15,y,5,5,0x875441);oval(x-15,y,4,4,0x101123)
  if(i===progress)hit('jackLead',x-8,186,64,34,'拖第 '+(i+1)+' 根线到灯座，或直接点灯',()=>tell('点一下要接的灯座。'),'wire',{drop:z=>{
   if(z?.id?.startsWith('work')){
    let n=Number(z.id.slice(4));dropLabor(z)
    if(g.work&&g.work.seq.includes(n)){s.turned=s.turned||{};s.turned[n]=ui.t}
   }
  }})
  if(plugged){
   const a=99+141*w.seq[i]+39,v=149
   patchCord(x-15,y,a,194,13,col)
   for(let k=-1;k<=2;k++)line(a+k,v+7,a+k,195,k===-1?C.black:k===0?mix(col,C.white,.38):col)
   plugAt(a,v,col)
  }else if(on&&held){
   patchCord(x-15,y,ui.mx,ui.my+8,10,col);plugAt(ui.mx,ui.my,col)
  }else{
   patchCord(x-15,y,x+13,y+4,10,col)
   box(x+11,y-8,4,11,0xefca93);plugAt(x+13,y,col)
   if(on)corners(x+1,y-13,25,29,C.gold,5)
  }
 }
 deckKey('clear',263,langBook?228:230,70,'重新接',()=>{w.seq=[];s.turned={};fx('tick')})
}

