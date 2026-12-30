// 每个源格只算一次光色。窗外保留独立曝光。
function glow(x,y,x0,y0,w,h){let a=(x-x0)/w,b=(y-y0)/h;return max(0,1-a*a-b*b)**2}
function lighting(L,S,t){
 let {day,dawn,warm,rain,sunset,h}=L,dark=1-day,bedlight=S.lamp?1:0,kit=S.kit?1:0;
 let ambient=day*(1-.31*rain),sun=(1-rain)*day*(.25+.75*warm);
 let drift=(h-12)*.13,blue=S.tv?.85+.15*sin(t*8):0;
 
 for(let i=0,y=0;y<H;y++){
 const f=y-92,slant=R(drift*f*.93),drapes=R((y-125)*drift)-109,rails=R((y-119)*drift)-125
 const shadow=(S.x-L.sx)*.017*(y-138)
 for(let x=0;x<W;x++,i++){
 let c=frame[i],r=c>>16,g=c>>8&255,b=c&255;
 let edge=min(1,.42+.58*min(1,(min(x,W-x)*1.35+min(y,H-y)*1.4)/56));
 if(x>=57&&x<178&&y>=10&&y<=93&&skyPlate[i]===c){
  // 透过窗的光景不用室内曝光
 }else{
 let glass=glow(x,y,118,58,73,73);
 let v=ambient*(.63+.32*glow(x,y,119,94,137,111)+glass*.28);
 // 灯灭时不逐格计算该光源的衰减，亮着时仍按原顺序累加。
 let a=bedlight?glow(x,y,30,35,37,16)*.45+glow(x,y,47,80,56,51)*1.1+glow(x,y,95,96,79,62)*(kit?.44:.16):0
 let screen=0,fridge=0
 if(kit)a+=glow(x,y,201,67,39,54)
 if(blue){a+=glow(x,y,76,94,56,42)*blue*.35;screen=glow(x,y,78,94,46,39)*blue}
 if(S.cold){a+=glow(x,y,229,102,31,43)*S.cold*.65;fridge=S.cold*glow(x,y,229,102,26,34)}
 let wx=x+slant,hit=(wx>=61&&wx<176&&f>0&&abs(wx-126)>2&&abs(wx-89)>1&&abs(wx-157)>1&&abs(f-48)>2)?1:0;
 let haze=glow(x,y,118,87,89,91);
 let sunhit=sun*hit*(y>119?.9:.28)*(y>154?.36:1)
 if(y>=138&&!S.bed&&abs(x-S.x-shadow)<9+(y-138)*.09)sunhit*=.085;
 if(y>=119&&y<150&&x<69||y>=105&&x>=65&&x<=108&&y<132||y>97&&x>168)sunhit*=.08;
 if(y>124&&y<154&&(abs(x+drapes)<2||abs(x+rails)<2))sunhit*=.13;
 let d=(bedlight?glow(x,y,48,81,12,11)*1.17:0)+(kit?glow(x,y,198,58,27,12)*.75:0);
 let lum=(r+g+b)/765,shine=lum+.085;
 let rr=r*(.21+v*.92+a*.73)+warm*v*23+sunhit*(66+61*lum)+a*32*shine+d*120*shine+sun*haze*18;
 let gg=g*(.29+v*.80+a*.57)+sunhit*(30+50*lum)+a*17*shine+d*77*shine+(screen+fridge)*48*shine+sun*haze*4;
 let bb=b*(.58+v*.43+a*.22)+sunhit*(7+9*lum)+(screen+fridge)*81*shine+dark*11;
 if(y<=43&&x<57&&bedlight&&c===cream){rr=255;gg=207;bb=96}
 if(y===57&&x>182&&x<220&&kit){rr=255;gg=228;bb=145}
 if(S.fire&&y>95&&y<101&&x>205&&x<221&&c===0x62dcec){rr=85;gg=214;bb=255}
 if(S.tv&&x>=71&&x<82&&y>=89&&y<99){rr=r;gg=g;bb=b}
 r=rr*edge+6;g=gg*edge+4;b=bb*edge+10
 }
 const a=sunset?glow(x,y,147,57,46,51)*sunset*.43:0;
 out[i]=rgb(r+52*a,g+37*a,b+30*a);
 }}
}
function motes(t,L){
 seed=85;for(let i=0;i<42;i++){
 let x=ri(21,190)+R(3*sin(t*.5+i)),y=14+floor(mod(ri(0,137)+t*.9,129)),f=(sin(t*.8+i)+1)*.36*L.day*(1-L.rain);
 if(y<95&&x>62&&x<177)continue;
 p(x,y,mix(board[x+y*W],cream,f))}
}
function steam(x,y,t){
 for(let k=0;k<3;k++)for(let j=0;j<15;j++){
 let a=R(x+(k-1)*3+2*sin(t*3-k-j*.5)+j*.2),v=y-j;
 let f=.25*(1-j/15)*(sin(t*4+k-j*.8)+1);p(a,v,mix(board[a+W*v],0xffe9cd,f))
 }
}
