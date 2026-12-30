// 三种不同的车上结局，复听时无需载入某个存档。
fadeReel.pullcord=t=>{
 lineOfTram(11,t,1025);tramFrames(t,11,false,true);tramPortrait(104,91,0,t,true,false,true)
 for(let j=0;j<3;j++){
  let x=255+59*j;line(x,16,x,130,0x84222d);line(x+1,16,x+1,130,0xd52e25);line(x+2,16,x+2,130,0xff8357)
  for(let i=0;i<29;i++){
   let u=R(x+9*sin(i*.23)),v=R(125+10*cos(i*.23))
   box(u-2,v-2,5,5,0xa72a26);box(u-1,v-1,3,3,0xf6532b);p(u,v,0xffbb66)
  }
 }
}
fadeReel.bellchoir=t=>{
 lineOfTram(0,t,1125);tramFrames(t,0,false)
 const cards=gameText('有人｜在找｜末班｜乘客').split('｜')
 for(let n=0;n<4;n++){
  const x=37+n*94,y=58+R(7*sin(2*n))
  sheetOf(x,y,69,88,n%2?0xd48759:0xffca8f)
  if(langBook)center(x+4,y+10,61,stampWide+cards[n],P.mark)
  else type(x+9,y+10,cards[n],P.mark,4)
  box(x+10,y+29,48,2,P.ink)
  for(let j=0;j<7;j++)box(x+11,y+35+j*6,ri(12,47),2,0x844839)
  tapeOn(x+18,y-4,23)
 }
 tramPortrait(348,90,1,t,true,false,true)
}
fadeReel.lastfare=t=>{
 lineOfTram(6,t,1220);tramFrames(t,6,false)
 tramPortrait(109,88,3,t,true)
 for(let i=0;i<2;i++){
  let x=228+i*93,y=52+i*8
  sheetOf(x,y,83,115,i?0xf7cd8e:0xedac6f)
  if(langBook&&locWidth(gameText('环线车票'),true)>75)text(x+5,y+5,'环线车票',73,P.mark,2,12)
  else if(langBook)center(x+4,y+11,75,'环线车票',P.mark)
  else type(x+10,y+11,'环线车票',P.mark,3)
  box(x+9,y+32,65,1,P.coffee)
  type(x+11,y+41,i?'林鹭':'小满',P.ink,2)
  micro(x+11,y+68,'018-00'+(i+1),P.ink)
  pressDate(x+56,y+71,19,P.mark,'10/20')
 }
}
