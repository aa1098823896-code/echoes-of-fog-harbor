// 把邻居的邀约和回信夹在一起。回信随次日送报，末班一并送达，未到期看不到未来。
function wireClasp(x,y,c){
 const ink=0x1f192b
 oval(x+2,y+3,6,5,0x412334)
 for(let r of [6,5,4,3])oval(x,y,r,r,[ink,0xe6ba89,c,mix(c,ink,.4)][6-r])
 box(x-3,y-3,4,1,0xffedb7);p(x+1,y-2,C.white)
}
panels.fellow=s=>{
 const d=s.d,c=caseOf(d),v=g.decisions[d],a=v.guest,who=ROOM[a.n],all=partyDays(),i=all.indexOf(d)
 const navy=0x253150,blue=0x304d80,wine=0x98272a,line=0xaf9583
 deskWood()
 sheetOf(25,19,427,232,0xad6d51,d)
 sheetOf(29,17,416,228,0x563444)
 sheetOf(34,21,411,220,0xb2c0d7)
 sheetOf(28,17,209,227,0xffe6bd,d)
 box(34,20,1,220,0xe2a089);box(35,20,1,220,0xedb695)
 box(235,26,6,213,0x53415a);box(241,26,2,213,0x797895)
 box(245,26,197,206,0xe1e3da)
 for(let y=54;y<206;y+=16)box(251,y,186,1,0xb9c0c4)
 for(let j=0;j<6;j++)box(435,35+31*j,6,4,0x6f6470)
 micro(49,29,'1986  /  NO.'+zero(d),P.coffee)
 right(218,27,date(v.d)+'　'+hm(v.m),P.coffee)
 dotted(45,44,179,P.line)
 panel(48,52,75,87,0x784545,0xfff0d5,0xfff0d5,0x8a614b)
 mugShot(a.n,52,57)
 tapeOn(71,48,33)
 type(134,55,who.name,P.mark,2)
 type(134,75,who.job,P.ink)
 type(134,93,who.spot,P.coffee)
 stampMark(133,115,joinedAs(a.k),blue)
 text(46,146,'“'+partyLines[d-1][a.k][1]+'”',178,P.ink,4,15)
 dotted(45,207,178,P.line)
 type(46,216,zero(i+1)+' / '+all.length+'　蓝线存根',P.coffee)
 type(256,36,c.title,navy,1)
 type(256,58,RNAME(c.lead)+' → '+portName(v.to),wine)
 type(256,74,a.friend?'老交情，免车费':a.k?'署名稿费　+6 元':'替人付车费　-4 元',blue)
 type(256,99,v.after?'街坊的回话':'还没收到回话',navy)
 text(256,122,v.after?'“'+guestLine(d)+'”':'明早那封回信里有一张薄纸。要是已经到拆线这天，就等最后一通电话打完再来翻。',175,navy,6,15)
 for(let k=0;k<6;k++){
  const h=39+33*k
  oval(232,h,3,3,0x482b35);oval(247,h,3,3,0x482b35)
  box(231,h-1,17,3,0x573738);box(230,h-2,18,2,0xb18053);box(230,h-2,18,1,0xffdf93)
 }
 wireClasp(393,30,0x4678cd)
 leaveX(423,16)
 const take=n=>{s.d=all[mod(i+n,all.length)];fx('mail')}
 key('prev',251,216,57,19,'上张',all.length>1?()=>take(-1):null,'blue')
 key('next',310,216,57,19,'下张',all.length>1?()=>take(1):null,'blue')
 key('go',372,216,63,19,'返回',back,'red')
}
