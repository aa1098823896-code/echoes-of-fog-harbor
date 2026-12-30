// 114×64 的信封角。所有夹带的实物直接在这张纸上画，不取大图缩印。
function noteTraces(d,X,Y){
 windowTo(X,Y,114,64)
 let fill=0xf6d599,c=0xab6e4e,k=0x4c3241,red=0xb53b2d,w=0xffedbf,b=0x414972,a=0xd29452,g=0xf6b857,l=0xe9af6c
 const B=(x,y,w,h,v)=>box(x+X,y+Y,w,h,v),E=(x,y,xr,yr,col)=>oval(X+x,Y+y,xr,yr,col)
 const L=(s,...v)=>path(s,...v.map((n,i)=>n+(i%2?Y:X))),F=(s,...v)=>poly(s,...v.map((n,i)=>n+(i%2?Y:X)))
 const P=(x,y,v)=>p(x+X,y+Y,v),T=(x,y,v,s=red)=>micro(X+x,Y+y,v,s)
 const cloudy=(x,y,u=1)=>{
  for(let i=0;i<u*12;i++){let aa=rng()*TAU,r=rng();E(x+cos(aa)*r*8,y+sin(aa)*r*5,ri(1,3),1,pick([0xe5a961,a,0xdb9851]))}
 }
 const circle=(x,y,u,v,col,thin=1)=>{
  for(let i=0;i<180;i++){let a=i*TAU/180;E(x+cos(a)*u,y+sin(a)*v,thin-1,thin-1,col)}
 }
 const dots=(x,y,h,v,c)=>{for(let j=0;j<h;j+=3)P(x+(v?0:j),y+(v?j:0),c)}
 const leaf=(x,y,u,v,col=w)=>{
  B(x+3,y+3,u,v,c);B(x+1,y+1,u,v,a);B(x,y,u,v,col)
  B(x,y,u,1,0xffefc2);B(x,y+v-1,u,1,mix(col,c,.4));B(x+u-1,y,1,v,mix(col,c,.5))
 }
 const pass=(x,y,u,v,m,no,ink=red)=>{
  leaf(x,y,u,v,m)
  for(let i=3;i<u-5;i+=4){B(x+i,y+2,2,1,ink);B(x+i,y+v-5,2,1,ink)}
  for(let j=0;j<3;j++)B(x+4,y+6+3*j,ri(9,21),1,ink)
  dots(x+u-20,y+2,v-4,true,ink);T(x+u-16,y+7,no,ink)
  for(let j=0;j<3;j++)E(x+u-1,y+6+5*j,2,1,fill)
 }
 const thread=(x,y,length,height,col,phi=0)=>{
  for(let j=0;j<length;j++){
   let b=y+height*sin(j*.11+phi)+4*sin(j*.17+phi)
   B(x+j,b+1,1,2,mix(c,col,.54));B(x+j,b,1,1,col)
  }
 }
 const holes=(x,y,r,shade=0x411e2e)=>{
  E(x,y,r+2,r+2,w);E(x+1,y,r+1,r,c);E(x+1,y+1,r,r,shade)
  L(0xf2b269,x-r-2,y,x-r-5,y-3);P(x+r+3,y+2,0xc48e58)
 }
 function flake(x,y,u=2,v=whitePaper){
  E(x+1,y+2,u+1,u,c)
  F(v,x-u,y,x,y-u,x+u,y,x,y+u)
  B(x,y,1,2,0xffffff)
 }
 function wax(x,y,col){
  E(x+2,y+3,14,11,0xae653d)
  for(let i=0;i<7;i++){
   let v=i*.9
   E(x+cos(v)*10,y+sin(v)*7,ri(4,7),ri(4,7),mix(col,k,.45))
   E(x+cos(v)*10-1,y+sin(v)*7-2,5,5,col)
  }
  E(x,y-2,12,9,col);E(x+2,y+4,8,5,mix(col,k,.23))
  L(mix(w,col,.4),x-12,y-5,x-7,y-9,x-1,y-10)
 }
 seed=74+137*d
 switch(d){
 case 0:
  for(let i=0;i<3;i++)L(i===1?w:red,24,14+i,91,35+i,87,42+i,22,22+i,24,14+i)
  L(red,28,20,89,39);L(0xff8860,25,17,75,32);break
 case 1:
  for(let j=0;j<4;j++)circle(56+j%2,30+j,25,20-j%2,j%2?0xd48d4d:0xeda958)
  cloudy(71,47);E(88,42,4,3,a);E(93,36,2,1,c);E(26,21,1,1,c)
  break
 case 2:
  for(let i=0;i<10;i++){
   for(let j=-34;j<32;j++)if(rng()>.16){
    let z=j*.082
    P(57+(3+2*i)*sin(z)+4*cos(z),28-(5+2*i)*cos(z)+i*.5,i<2?c:pick([c,0xad7955,0x987d59]))
   }
  }
  L(c,36,37,42,46,49,48);L(0x897357,66,48,71,41,72,36);break
 case 3:
  F(c,16,16,99,16,91,46,32,55,23,46)
  F(0xefae68,13,13,99,13,90,38,77,37,79,44,65,42,61,47,24,50,18,44)
  L(red,18,24,18,17,95,17,92,29);F(red,30,32,62,32,53,39,37,39)
  B(36,28,19,3,w);B(41,23,7,4,red);T(72,23,'18')
  L(0xb74d37,25,42,36,43,44,42,53,43,62,42);break
 case 4:
  F(k,33,13,78,13,81,43,71,54,31,54)
  B(30,9,42,42,0x513947);B(30,10,40,38,0x937067);B(35,13,33,31,b)
  // 一枚反向的铅字「回」
  for(let v of [0,6]){L(0xb18c72,41+v,39-v,61-v,39-v,61-v,19+v,41+v,19+v,41+v,39-v);for(let j of [0,1])L(w,40+v+j,38-v-j,60-v-j,38-v-j,60-v-j,18+v+j,40+v+j,18+v+j,40+v+j,38-v-j)}
  L(k,72,9,81,17,81,43);L(w,30,49,70,49);break
 case 5:
  leaf(23,7,69,49)
  B(27,11,61,36,k);E(60,28,13,14,0xbb8266)
  F(0x20203a,27,44,39,27,50,37,62,32,77,19,87,24,89,47,27,47)
  F(fill,93,4,90,16,82,20,78,17,74,31,77,36,70,40,67,61,113,61,113,5)
  L(w,91,14,83,20,78,17,74,31,77,36,70,40,68,57);break
 case 6:
  pass(26,13,64,35,0xffeda6,'03')
  for(let i=0;i<3;i++){
   let x=32+11*i
   B(x,21,10,16,k);B(x+2,24,6,10,0xffcd77);B(x+3,27,2,6,b);B(x+1,36,8,1,w)
  }
  break
 case 7:
  for(let j=0;j<4;j++)holes(22+22*j,33+(j%2?4:-4),3)
  L(a,19,48,93,48);for(let i=0;i<4;i++)T(22+22*i,50,String(i+1))
  break
 case 8:
  thread(5,37,89,10,0xa7433a);thread(10,21,93,9,w,2)
  for(let i=0;i<4;i++)circle(63,30,17-i,12+i,i%2?red:w)
  L(b,52,10,75,49);L(w,55,12,76,50);E(53,12,1,2,b);break
 case 9:
  E(48,29,10,18,a);holes(46,27,7);L(red,35,25,37,12,45,7);L(c,51,36,69,49,77,50);L(w,52,34,65,45,72,47)
  break
 case 10:
  leaf(24,4,67,53,0xffe9ad)
  T(45,9,'017')
  for(let j=0;j<4;j++){
   const y=19+j*7
   L(c,28,y+3,86,y+3);B(34,y,ri(9,21),1,b);T(75,y-2,String(ri(1,6)),b)
  }
  circle(60,45,12,9,red);circle(60,45,10,8,red);L(red,56,45,59,48,66,41);break
 case 11:
  leaf(16,10,81,43)
  for(let j=0;j<12;j++){
   const x=19+j*7
   E(x,11,3,ri(2,7),fill);E(x+1,54,ri(2,4),ri(4,6),fill)
  }
  for(let u of [34,49,64,79]){holes(u,25,2);holes(u+4,32,1);holes(u-3,36,1)}
  break
 case 12:
  cloudy(52,37)
  for(let i=0;i<24;i++)flake(ri(26,88),ri(12,49),ri(1,4),pick([w,0xfff2d1,0xf7dda8]))
  break
 case 13:
  pass(17,8,72,21,0xdc975d,'07',k)
  pass(24,31,73,21,0xfcebaf,'25',b);break
 case 14:
  leaf(33,7,49,49)
  B(33,7,49,10,red)
  for(let x of [39,73])holes(x,9,1)
  for(let i of [0,2])for(let j of [0,1]){L(i===0?red:b,41+i*14+j,28,46+i*14+j,24,46+i*14+j,43);B(40+14*i,43,12,2,i===0?red:b)}
  B(52,46,12,2,a);T(54,20,'+1');break
 case 15:
  pass(13,18,88,29,w,'07',0xb36445)
  for(let i of [16,18])circle(63,31,i,i,red)
  F(red,63,19,68,28,77,29,69,34,71,41,63,36,54,41,57,34,50,29,59,28)
  break
 case 16:
  for(let i=0;i<3;i++){
   const y=20+i*9
   L(k,29,y,45,y-5,58,y+6,76,y+2,81,y-3);L(0xd1834e,29,y-1,45,y-6,58,y+5,76,y+1,81,y-4)
   L(0xffe28f,42,y-6,45,y-6,55,y+1)
  }
  for(let i=0;i<15;i++)P(ri(26,84),ri(11,50),k)
  break
 case 17:
  leaf(21,8,74,45)
  for(let j=0;j<4;j++)B(25,15+8*j,66,1,l)
  L(c,21,8,58,30,95,8);L(a,21,53,58,30,95,53)
  B(57,8,1,42,a);B(58,9,1,42,0xfffeeb);T(38,20,'5',b);T(71,20,'18',b)
  break
 case 18:
  E(59,43,35,10,c);E(56,34,32,15,0xd7a368)
  B(27,26,59,13,0xdf9359);E(56,27,31,13,0xf4c882)
  E(56,25,31,12,0xffefab);circle(56,26,22,8,l)
  for(let [x,y,r] of [[84,19,6],[94,12,4],[19,38,3],[91,45,3]]){
   E(x,y,r,r,0x6987a6);E(x,y-1,r-1,r-1,0xe9e3c1);P(x-2,y-2,w)
  }
  break
 case 19:
  F(c,17,24,32,13,56,19,81,35,90,48,66,45,39,38)
  F(0x8b8b99,16,21,31,12,56,17,80,32,88,45,63,41,38,35)
  F(0xcdc4ae,16,21,40,24,64,32,88,45,63,40,39,34)
  for(let j=0;j<5;j++)L(0x615774,33+9*j,15+4*j,47+9*j,25+4*j,42+10*j,35+2*j)
  L(w,20,20,49,26,68,35,99,51);break
 case 20:
  for(let j=0;j<6;j++){
   let x=28+8*j
   E(x,33,4,ri(3,6),0xdb9262)
   for(let k=0;k<24;k++)E(x+ri(-5,8),ri(20,47),ri(1,3),ri(1,3),pick([0xc95339,0xd5754a,red,0xdc8054]))
  }
  L(fill,27,32,46,26,68,28,79,34);L(a,27,33,44,39,62,41)
  for(let j=0;j<15;j++)P(ri(20,86),ri(12,49),red)
  break
 case 21:
  for(let i=0;i<140;i++){
   let t=rng()*TAU,r=rng()
   E(55+r*24*cos(t),31+12*sin(t)*r,ri(1,5),ri(1,4),pick([0xe1735c,0xcd4248,0xe8504d,0xe97550]))
  }
  for(let i=0;i<52;i++)P(ri(14,94),ri(12,51),0xd45a46)
  break
 case 22:
  leaf(42,3,31,55,0xf49967)
  B(45,5,24,50,red);B(46,6,22,48,0xffc773);L(0x93202c,46,17,51,9,63,9,68,17)
  T(55,12,'9',red)
  for(let j=0;j<3;j++){let y=21+9*j;B(53,y,8,1,k);B(52,y+3,10,1,k);B(57,y-1,1,8,k);B(53+j,y+5,6,1,k)}
  circle(59,50,9,5,red);break
 case 23:
  B(21,11,74,6,k);B(21,10,75,4,0xc5753d);B(25,11,58,1,w)
  for(let j of [26,82]){
   for(let i=0;i<4;i++)B(j+i*2,8,1,11,b)
   L(k,j+3,19,57,46,87,17)
  }
  circle(57,48,6,7,k);P(56,42,w);break
 case 24:
  for(let i=0;i<46;i++){
   const x=ri(24,87),y=ri(14,49)
   E(x,y,ri(0,2),ri(0,2),pick([k,0x251b24,0x38263a,c]));P(x,y-1,c)
  }
  F(k,52,17,66,12,75,22,69,34,52,30);F(0x171328,54,21,60,21,69,33,52,30);F(b,54,18,66,13,61,19)
  break
 case 25:
  E(59,35,26,23,c);E(56,31,26,23,0xefd793);circle(56,31,23,21,0xe0af75)
  circle(56,31,11,10,k);E(56,31,10,9,c);E(56,33,9,7,fill);T(54,13,'1')
  break
 case 26:
  pass(29,8,54,41,0xe6a25d,'03',red)
  F(w,29,8,43,21,28,49);B(62,9,1,38,a)
  L(0xffdf8e,43,21,60,13,77,21,83,19)
  L(k,27,37,45,27,57,33,68,30,82,41)
  L(w,28,38,46,28,57,34,68,31,82,42)
  break
 case 27:
  for(let j of [1,0]){
   circle(45+j*23,30,19,15,j?a:c,3);circle(45+j*23,29,17,15,w)
  }
  for(let i=0;i<4;i++){
   L(c,13,45+i,42,36+i,54,24+i,99,14+i)
   L(w,50+i*5,36,47+i*5,28)
  }
  break
 case 28:
  for(let i=0;i<16;i++)cloudy(ri(27,84),ri(12,53))
  for(let i=0;i<8;i++){
   let x=ri(27,84),y=ri(11,52)
   E(x,y,5,4,0xe49733);L(w,x-4,y,x-3,y-2,x,y-3)
  }
  break
 case 29:
  for(let u of [19,21])circle(48,31,u,u,b)
  B(29,24,39,1,b);B(29,36,39,1,b);T(34,28,'1986.9',b)
  for(let i=0;i<4;i++)L(b,56,18+8*i,75,15+8*i,91,19+8*i)
  break
 case 30:
  for(let j of [0,1,2]){
   circle(56,30,22-j,19-j,[c,w,a][j],1)
  }
  for(let j=0;j<20;j++){
   const u=j*TAU/20
   L(c,56+18*cos(u),30+16*sin(u),56+25*cos(u),30+23*sin(u))
  }
  E(52,36,4,2,l);E(49,29,2,2,a);P(71,14,c)
  break
 case 31:
  for(let i=0;i<12;i++)circle(56,30,24-i,18-i%5,i%3===0?0x5b73a2:b)
  thread(11,33,88,9,0x4c4f84);thread(18,36,80,5,0x6084a0)
  L(w,36,19,42,16,54,13);break
 case 32:
  F(c,19,15,57,15,69,8,86,19,92,43,59,54,20,48)
  F(0xa87253,17,14,54,13,68,7,84,17,89,40,59,51,18,46)
  for(let j=0;j<15;j++)for(let i=0;i<22;i++)P(22+i*3,16+j*2,((i+j)%2?0xd19763:k))
  B(24,19,50,22,0xe1b578);T(36,27,'017',red)
  for(let j=0;j<13;j++)B(20+j*5,46,1,ri(1,8),c)
  break
 case 33:
  leaf(20,9,75,47,w)
  for(let j=0;j<4;j++){
   B(24,21+j*10,64,1,a)
   for(let i=0;i<5;i++)T(26+13*i,14+10*j,zero(ri(1,59)),b)
  }
  circle(57,26,7,6,red);circle(44,46,7,5,red);break
 case 34:
  cloudy(42,39)
  for(let i=0;i<285;i++)E(ri(19,90),ri(12,53),ri(0,1),ri(0,1),pick([0xffe9bc,w,0xfffccf]))
  F(a,45,36,56,23,66,27,63,38,47,41);F(w,44,34,56,21,65,25,63,36,47,39)
  F(0xffffec,45,34,56,21,65,25,57,30)
  break
 case 35:
  F(c,20,14,62,6,89,16,92,34,84,53,32,55,18,39)
  F(0xfdf2c4,18,12,62,4,89,15,90,34,84,51,31,53,16,39)
  for(let j=0;j<5;j++)L(a,21,16+j*7,44,14+j*7,62,16+j*7,84,19+j*7)
  F(0xd59a5c,19,12,44,14,35,36,30,19);L(a,62,4,55,32,72,34,87,16)
  T(50,24,'17',red);L(b,33,43,41,34,36,48,56,38,54,43,75,39);break
 case 36:
  leaf(20,9,75,46,w)
  for(let i=0;i<7;i++)B(23,13+6*i,68,1,0xe4b98a)
  for(let i=0;i<12;i++)B(23+6*i,13,1,37,0xd4b68a)
  L(b,23,44,29,34,35,31,46,38,59,19,67,34,81,26,89,37)
  circle(59,19,4,4,red)
  break
 case 37:
  for(let i=0;i<38;i++){
   let v=i*.115-.6
   E(59+19*cos(v),33+17*sin(v),6,6,0x703527)
   E(58+19*cos(v),30+17*sin(v),6,5,0xbf6444)
   E(57+19*cos(v),29+17*sin(v),4,4,0x6e3b3a)
  }
  L(w,38,33,39,24,44,18,51,15);break
 case 38:
  F(c,22,12,82,12,22,53)
  F(w,20,9,80,9,20,51);L(a,21,50,53,9)
  for(let i=0;i<6;i++){
   const x=[32,47,55,68,84,44][i],y=[19,35,39,29,34,50][i]
   E(x+1,y+2,6,3,c);E(x,y,6,3,0xffdf98);L(0xffffe1,x-3,y-1,x+3,y-2)
  }
  break
 case 39:
  leaf(26,7,64,50,w)
  B(35,8,1,48,0xd66d54)
  for(let i=0;i<6;i++)B(28,13+i*7,59,1,a)
  for(let i=0;i<3;i++)T(40,18+i*7,'2+3=5',b)
  L(red,61,34,67,42,81,16)
  L(k,65,46,65,41,73,34,81,41,81,46,65,46)
  break
 case 40:
  pass(22,12,74,35,0xaea5a0,'48',b)
  for(let i=0;i<11;i++)E(22+7*i,49,2,4,fill)
  B(25,32,41,8,0xffdb9a);T(33,33,'048',red);L(red,53,16,70,37)
  break
 case 41:
  leaf(17,13,78,38,w)
  B(17,13,78,8,b);B(19,22,21,25,0xb4a694);E(30,31,5,6,k);E(30,44,9,5,k)
  for(let i=0;i<4;i++)B(44,26+4*i,ri(17,29),1,b)
  T(48,41,'17',red);circle(80,38,9,8,red);L(red,75,34,83,42)
  break
 case 42:
  for(let j=0;j<4;j++){
   let y=12+j*12
   B(15,y+6,83,1,l)
   for(let i=0;i<4;i++){
    let x=17+i*21
    L(b,x,y+5,x+ri(4,11),y-3,x+3,y+3,x+13,y+1,x+10,y+5,x+19,y+2);P(x+17,y-3,b)
   }
  }
  break
 case 43:
  leaf(19,12,77,40,0xc98a50);leaf(18,7,75,39,0xffe8b5)
  B(21,10,69,12,red);B(45,14,22,3,w);T(40,28,'0049',b)
  holes(28,15,2);L(k,27,15,20,10,11,14,14,20,27,17)
  B(23,36,64,1,c)
  break
 case 44:
  leaf(21,6,73,50,0xffe7ab)
  B(27,12,60,1,red);B(27,14,60,1,red);T(48,18,'00',k)
  for(let j=0;j<5;j++)B(27,28+j*4,ri(17,38),1,c)
  dots(69,32,17,true,red);dots(87,32,17,true,red);dots(69,32,19,false,red);dots(69,48,19,false,red)
  break
 case 45:
  F(c,19,25,74,13,91,19,72,53);F(l,16,23,70,12,91,17,71,51)
  for(let j=0;j<21;j++)flake(ri(33,78),ri(17,40),ri(2,5),pick([0xe8dcbc,0xfff2c1,0xd5d9e1]))
  break
 case 46:
  wax(56,33,0xcf2c29)
  E(79,21,5,3,bloodInk());E(79,20,4,3,red);P(77,19,w)
  E(35,42,2,2,red);break
 case 47:
  leaf(26,5,64,53,0xffefd2)
  B(30,9,55,7,0x942b30)
  for(let i=0;i<5;i++)B(32,23+7*i,52,1,0xc67b51)
  L(red,71,49,82,36,85,37,75,49,69,52,71,49)
  break
 case 48:
  for(let j=0;j<12;j++){circle(16+j*7,33+R(6*cos(j*.47)),5,12,bloodInk());circle(16+j*7,32+R(6*cos(j*.47)),5,11,red)}
  B(9,28,4,18,k);B(89,22,5,20,k)
  break
 }
 function bloodInk(){return 0x711931}
 windowTo()
}
