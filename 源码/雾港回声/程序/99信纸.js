// 一人一封，扉页摆着原件的邮角。没有拨过的线不会收到来信。
function openAnswer(){
 if(!g?.end||!g.final||!homeCarbon())return
 const s=carbonNote()
 go('answerMail',{d:s.to,take:s.take,flip:false})
 fx('mail')
}
function turnAnswer(s){
 s.flip=!s.flip;ui.focus='';foley('turn',.24,0,true)
}
function letterFront(s){
 const {d,take}=s,q=d?lettersToZero[d-1]:null,n=q?q[0]:'小满',bio=q?q[1]:'另一枚发夹'
 const title=d?DIST[district(d)].area:'阁楼'
 const body=d?q[2+g.decisions[d].pick]:sealedSelf[take]
 deskWood()
 // 信封从信下面露出来
 sheetOf(15,20,157,233,0x963c29);sheetOf(22,16,141,229,0xebbe7b)
 box(24,17,136,224,0xd39963);box(31,22,122,214,0xeecc91)
 sheetOf(45,25,92,98,0xffe4bc)
 if(d)mugShot(caseOf(d).lead,58,33)
 else blit(selfPrint.show(carbonSlip(0),take),244,58,33,66,76,90,17)
 box(50,113,50,1,0xbd996f);box(50,116,38,1,0xbd996f)
 tapeOn(73,16,45)
 box(31,122,122,15,0x703241)
 center(31,123,122,n+'　'+title,C.white)
 // 信封的小抽口
 dotted(29,142,124,0xa7603b)
 box(31,145,122,71,0xf6d599)
 noteTraces(d,35,148)
 center(29,219,127,bio,P.coffee)
 const touch=hit('print',26,22,130,217,'翻到背面，看寄出的照片',()=>turnAnswer(s),'object')
 if(touch)corners(25,21,133,218,0xfff4b4)
 sheetOf(162,17,300,233,0xa55a3b)
 sheetOf(168,13,288,234,0xffebc4,d)
 for(let j=0;j<8;j++)dotted(191,78+j*16,239,0xd6b88f)
 box(181,15,1,228,0xd89d76);box(179,15,1,228,0xffbf8d)
 const intro=d?'小满收':'留给自己的照片'
 type(194,36,intro,P.mark,3)
 if(d)right(424,36,'几个月后',P.coffee)
 box(192,54,239,1,P.mark)
 text(194,64,body,235,P.ink,4,16)
 if(d)type(194,132,inkAtMargin[d-1][take],P.blue)
 right(426,165,d?n:'当年九月的小满',P.blue)
 stampMark(194,161,d?title:'自存',P.mark)
 dotted(191,192,243,0x9f5b42)
 key('turn',189,205,108,25,'当时的照片',()=>turnAnswer(s),'paper')
 key('go',312,204,123,26,'收进值班簿',back,'red')
 leaveX(441,10)
}
function printBack(s){
 deskWood()
 const {d,take}=s,r=carbonSlip(d)
 sheetOf(30,25,412,220,0xdfad73)
 carbonPrint(39,47,r,take)
 tapeOn(49,30,37);tapeOn(241,32,39)
 sheetOf(292,31,153,206,0xfee5af,d+31)
 stampMark(304,44,'寄出')
 type(304,76,d?r.name:'小满',P.ink,2)
 type(304,97,date(r.d)+' '+hm(r.m),P.coffee)
 dotted(305,118,128,P.faint)
 text(304,127,d?r.task+'\n'+r.line:'第一班的试机照。你认得那天别在头上的两枚夹子。',132,P.ink,4,15)
 const show=()=>turnAnswer(s)
 key('turn',301,201,136,24,d?'翻回信纸':'翻回去',show,'red')
 if(hit('print',32,41,257,190,'翻面',show,'object'))corners(31,40,259,192,C.gold)
 leaveX(436,14)
}
panels.answerMail=s=>s.flip?printBack(s):letterFront(s)

