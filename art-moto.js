// Công cụ vẽ chung + hình động phần xe máy
window.AH={
$(r,k){return r.querySelector('[data-k="'+k+'"]')},
at(el,o){if(el)for(const k in o)el.setAttribute(k,o[k])},
rot(el,a,cx,cy){if(el)el.setAttribute('transform','rotate('+a.toFixed(2)+' '+cx+' '+cy+')')},
tr(el,x,y){if(el)el.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')')},
belt(x1,r1,x2,r2,y){const d=x2-x1,nx=(r1-r2)/d,ny=Math.sqrt(1-nx*nx);
 const P=(x,r,s)=>(x+r*nx).toFixed(1)+' '+(y+s*r*ny).toFixed(1);
 return 'M'+P(x1,r1,-1)+' L'+P(x2,r2,-1)+' A'+r2+' '+r2+' 0 '+(r2>r1?1:0)+' 1 '+P(x2,r2,1)+' L'+P(x1,r1,1)+' A'+r1+' '+r1+' 0 '+(r1>r2?1:0)+' 1 '+P(x1,r1,-1)+'Z'},
gear(cx,cy,r,n,h){let d='';const s=2*Math.PI/n;
 for(let i=0;i<n;i++){const a=i*s;[[a,r],[a+s*.2,r+h],[a+s*.5,r+h],[a+s*.7,r]].forEach(([b,q],j)=>{d+=(i+j?'L':'M')+(cx+q*Math.cos(b)).toFixed(1)+' '+(cy+q*Math.sin(b)).toFixed(1)})}
 return d+'Z'},
spring(x,y1,y2,w,n){let d='M'+x+' '+y1;const st=(y2-y1)/n;for(let i=0;i<n;i++)d+=' L'+(x+(i%2?-w:w))+' '+(y1+st*(i+.5)).toFixed(1);return d+' L'+x+' '+y2.toFixed(1)},
lb(x,y,t,lx,ly,a){return '<path class="ln" d="M'+x+' '+y+' L'+lx+' '+ly+'"/><circle cx="'+x+'" cy="'+y+'" r="2.5" fill="var(--ink)"/><text class="lbl" x="'+lx+'" y="'+(ly+4)+'" text-anchor="'+(a||'start')+'" paint-order="stroke" stroke="var(--stg,#e9edf0)" stroke-width="3">'+t+'</text>'},
spokes(cx,cy,r,n,w){let s='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n;s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+r*Math.cos(a)).toFixed(1)+'" y2="'+(cy+r*Math.sin(a)).toFixed(1)+'" stroke-width="'+(w||3)+'"/>'}return s}
};
window.ART=window.ART||{};
{const A=AH,$=A.$;

/* 1. Động cơ 4 kỳ */
let fins='';for(let y=60;y<=180;y+=15)fins+='<rect x="118" y="'+y+'" width="24" height="7" rx="2" fill="var(--metal)"/><rect x="258" y="'+y+'" width="24" height="7" rx="2" fill="var(--metal)"/>';
ART['dong-co-4-ky']={svg:'<svg viewBox="0 0 400 260">'+
'<path d="M140 188 H260 L292 214 Q292 256 200 256 Q108 256 108 214 Z" fill="var(--dark)" opacity=".18"/>'+fins+
'<rect x="140" y="48" width="12" height="142" fill="var(--metal2)"/><rect x="248" y="48" width="12" height="142" fill="var(--metal2)"/>'+
'<rect x="152" y="48" width="96" height="142" fill="var(--bg)"/>'+
'<rect data-k="gas" x="152" y="48" width="96" height="30" fill="var(--gas)"/>'+
'<rect x="60" y="14" width="280" height="36" rx="6" fill="var(--metal)"/>'+
'<path d="M60 22 H186 V48 H164 V40 H60 Z" fill="var(--bg)"/><path d="M340 22 H214 V48 H236 V40 H340 Z" fill="var(--bg)"/>'+
'<path data-k="fi" d="M62 31 H175" stroke="var(--gas)" stroke-width="5" stroke-dasharray="6 8" opacity="0"/>'+
'<path data-k="fe" d="M225 31 H338" stroke="#8a8f94" stroke-width="5" stroke-dasharray="6 8" opacity="0"/>'+
'<g data-k="vi"><rect x="173" y="0" width="4" height="46" fill="var(--steel)"/><rect x="163" y="44" width="24" height="5" rx="2" fill="var(--dark)"/></g>'+
'<g data-k="ve"><rect x="223" y="0" width="4" height="46" fill="var(--steel)"/><rect x="213" y="44" width="24" height="5" rx="2" fill="var(--dark)"/></g>'+
'<rect x="194" y="0" width="12" height="40" rx="3" fill="#f4f4f4" stroke="var(--metal2)"/><rect x="198" y="40" width="4" height="8" fill="var(--dark)"/>'+
'<path data-k="sp" d="M200 50 l-7 6 l6 0 l-5 9 l11 -10 l-6 0 l5 -5z" fill="#ffd400" opacity="0"/>'+
'<line data-k="rod" x1="200" y1="100" x2="200" y2="190" stroke="var(--metal2)" stroke-width="13" stroke-linecap="round"/>'+
'<g data-k="pi"><rect x="153" y="0" width="94" height="44" rx="4" fill="var(--metal)"/><rect x="153" y="0" width="94" height="6" fill="var(--steel)"/><line x1="153" y1="11" x2="247" y2="11" stroke="var(--dark)" stroke-width="2"/><line x1="153" y1="17" x2="247" y2="17" stroke="var(--dark)" stroke-width="2"/><circle cx="200" cy="26" r="6" fill="var(--dark)"/></g>'+
'<g data-k="cr"><circle cx="200" cy="215" r="38" fill="var(--metal2)"/><path d="M168 228 A36 36 0 0 0 232 228 Z" fill="var(--dark)" opacity=".5"/><circle cx="200" cy="187" r="9" fill="var(--steel)"/><circle cx="200" cy="215" r="7" fill="var(--dark)"/></g>'+
A.lb(120,31,'Cửa nạp',14,70)+A.lb(175,20,'Xupap hút',14,96)+A.lb(225,20,'Xupap xả',386,70,'end')+A.lb(205,10,'Bugi',300,8)+
A.lb(160,140,'Piston',60,140,'end')+A.lb(205,170,'Tay biên',386,150,'end')+A.lb(236,230,'Trục khuỷu',386,230,'end')+A.lb(146,120,'Xi lanh',14,118)+
'<text data-k="st" class="lbl2" x="14" y="200" style="font-size:20px">Kỳ 1: Nạp</text><text data-k="sd" class="lbl" x="14" y="220">Hút xăng + gió</text>'+
'<rect x="14" y="232" width="88" height="8" rx="4" fill="var(--line)"/><rect data-k="pb" x="14" y="232" width="20" height="8" rx="4" fill="var(--red)"/>'+
'</svg>',
tick(r,t){const p=(t/4)%1,th=p*4*Math.PI,R=28,L=85,cx=200,cy=215;
 const px=cx+R*Math.sin(th),py=cy-R*Math.cos(th),pin=py-Math.sqrt(L*L-(R*Math.sin(th))**2),top=pin-26;
 A.tr($(r,'pi'),0,top);A.at($(r,'rod'),{x1:200,y1:pin.toFixed(1),x2:px.toFixed(1),y2:py.toFixed(1)});A.rot($(r,'cr'),th*180/Math.PI,cx,cy);
 const s=Math.floor(p*4),q=p*4-s,g=$(r,'gas');
 const C=[['var(--gas)',.35],['var(--gas)',.35+.45*q],['var(--fire)',1-.6*q],['#8a8f94',.55*(1-q)]][s];
 A.at(g,{height:Math.max(0,top-48).toFixed(1),fill:C[0],opacity:C[1]});
 A.tr($(r,'vi'),0,s==0?10*Math.sin(q*Math.PI):0);A.tr($(r,'ve'),0,s==3?10*Math.sin(q*Math.PI):0);
 A.at($(r,'sp'),{opacity:s==2&&q<.18?1:0});
 A.at($(r,'fi'),{opacity:s==0?1:0,'stroke-dashoffset':(-t*60%28).toFixed(1)});A.at($(r,'fe'),{opacity:s==3?1:0,'stroke-dashoffset':(-t*60%28).toFixed(1)});
 $(r,'st').textContent=['Kỳ 1: Nạp','Kỳ 2: Nén','Kỳ 3: Nổ','Kỳ 4: Xả'][s];
 $(r,'sd').textContent=['Piston xuống, hút xăng + gió','Đóng xupap, ép hỗn hợp','Bugi đánh lửa, đẩy piston','Piston lên, đẩy khí thải'][s];
 A.at($(r,'pb'),{x:14+s*22})}};

/* 2. Bugi */
ART['bugi']={svg:'<svg viewBox="0 0 400 260">'+
'<rect x="20" y="40" width="96" height="74" rx="10" fill="var(--dark)"/><g stroke="var(--oil)" stroke-width="3" fill="none">'+[0,1,2,3,4,5,6].map(i=>'<path d="M'+(34+i*10)+' 56 v44"/>').join('')+'</g>'+
'<text class="lbl2" x="68" y="132" text-anchor="middle">Mobin</text>'+
'<rect x="20" y="180" width="80" height="50" rx="8" fill="var(--blue)"/><text x="60" y="211" text-anchor="middle" fill="#fff" style="font:700 16px sans-serif">IC</text>'+
'<path d="M60 180 V114" stroke="var(--blue)" stroke-width="3" stroke-dasharray="4 4"/>'+
'<path d="M116 60 C170 60 180 14 222 14" stroke="var(--dark)" stroke-width="7" fill="none"/>'+
'<path data-k="w" d="M116 60 C170 60 180 14 222 14" stroke="#ffd400" stroke-width="4" fill="none" stroke-dasharray="14 200" opacity="0"/>'+
'<rect x="222" y="6" width="18" height="24" rx="4" fill="var(--metal2)"/>'+
'<path d="M216 30 H246 V96 H216 Z" fill="#f7f7f5" stroke="var(--metal)"/>'+[40,52,64].map(y=>'<rect x="213" y="'+y+'" width="36" height="6" rx="3" fill="#ebebe7"/>').join('')+
'<path d="M204 96 H258 V124 H204 Z" fill="var(--metal)"/><rect x="204" y="96" width="54" height="6" fill="var(--steel)"/>'+
'<rect x="214" y="124" width="34" height="48" fill="var(--metal2)"/>'+[130,138,146,154,162].map(y=>'<line x1="214" y1="'+y+'" x2="248" y2="'+(y+5)+'" stroke="var(--steel)" stroke-width="2"/>').join('')+
'<rect x="227" y="172" width="8" height="22" fill="var(--dark)"/><path d="M216 172 V210 H236" stroke="var(--dark)" stroke-width="7" fill="none"/>'+
'<circle data-k="fl" cx="231" cy="202" r="0" fill="var(--fire)" opacity="0"/>'+
'<path data-k="sp" d="M231 194 l-5 4 l8 2 l-6 4" stroke="#ffe14d" stroke-width="3" fill="none" opacity="0"/>'+
A.lb(240,18,'Đầu cực',300,24)+A.lb(246,60,'Sứ cách điện',300,60)+A.lb(258,110,'Lục giác',300,104)+A.lb(248,150,'Ren',300,146)+A.lb(235,186,'Điện cực giữa',300,184)+A.lb(236,210,'Điện cực bên',300,222)+
'<text data-k="st" class="lbl2" x="14" y="160">Chờ tín hiệu…</text>'+
'</svg>',
tick(r,t){const p=(t/1.4)%1,w=$(r,'w');
 A.at(w,{opacity:p<.32?1:0,'stroke-dashoffset':(-(p/.32)*200).toFixed(1)});
 A.at($(r,'sp'),{opacity:p>.3&&p<.42?1:0,transform:'translate('+((p*97%3)-1).toFixed(1)+' 0)'});
 const f=(p-.38)/.5;A.at($(r,'fl'),{r:f>0&&f<1?(f*60).toFixed(1):0,opacity:f>0&&f<1?(.8*(1-f)).toFixed(2):0});
 $(r,'st').textContent=p<.3?'IC ra lệnh, mobin tăng áp':p<.45?'Tia lửa ~25.000 V!':'Hỗn hợp bốc cháy'}};

/* 3. Phun xăng FI */
let drops='';for(let i=0;i<16;i++)drops+='<circle r="'+(1.5+(i%3))+'" fill="var(--oil)"/>';
ART['phun-xang']={svg:'<svg viewBox="0 0 400 260">'+
'<rect x="300" y="70" width="96" height="150" rx="8" fill="var(--metal)"/><text class="lbl2" x="348" y="210" text-anchor="middle">Động cơ</text>'+
'<path d="M10 118 H310 V162 H10 Z" fill="var(--bg)" stroke="var(--metal2)" stroke-width="6"/>'+
'<path data-k="air" d="M14 140 H300" stroke="var(--gas)" stroke-width="4" stroke-dasharray="10 14" opacity=".7"/>'+
'<rect x="306" y="124" width="10" height="32" fill="var(--dark)"/>'+
'<line data-k="bt" x1="90" y1="121" x2="90" y2="159" stroke="var(--dark)" stroke-width="5" stroke-linecap="round"/><circle cx="90" cy="140" r="4" fill="var(--red)"/>'+
'<rect x="76" y="86" width="28" height="20" rx="4" fill="var(--blue)"/><text x="90" y="100" fill="#fff" text-anchor="middle" style="font:700 10px sans-serif">TPS</text>'+
'<path d="M14 40 H218 V58" stroke="var(--oil)" stroke-width="6" fill="none"/><text class="lbl" x="16" y="32">Xăng từ bơm (≈3 bar)</text>'+
'<rect x="208" y="56" width="22" height="44" rx="5" fill="var(--dark)"/><rect x="212" y="100" width="14" height="16" fill="var(--metal2)"/>'+
'<g data-k="spr">'+drops+'</g>'+
'<rect x="20" y="196" width="84" height="48" rx="8" fill="var(--dark)"/><text x="62" y="226" fill="#fff" text-anchor="middle" style="font:700 16px sans-serif">ECU</text>'+
'<path data-k="sig" d="M104 210 H190 V78 H208" stroke="var(--blue)" stroke-width="3" fill="none" stroke-dasharray="5 5"/>'+
'<path d="M62 196 V106 H76" stroke="var(--blue)" stroke-width="2" fill="none" stroke-dasharray="3 4"/>'+
A.lb(219,80,'Kim phun',250,60)+A.lb(90,156,'Bướm ga',120,190)+A.lb(150,160,'Cổ hút',160,190)+
'<text class="lbl" x="290" y="246" text-anchor="end">Mở ga</text><rect x="296" y="238" width="96" height="10" rx="5" fill="var(--line)"/><rect data-k="gb" x="296" y="238" width="40" height="10" rx="5" fill="var(--red)"/>'+
'</svg>',
tick(r,t){const ga=.5+.5*Math.sin(t*1.2),I=.5*t-.5/1.2*Math.cos(t*1.2);
 A.rot($(r,'bt'),ga*80,90,140);A.at($(r,'gb'),{width:(10+ga*86).toFixed(1)});
 A.at($(r,'air'),{'stroke-dashoffset':(-(t*30+I*160)).toFixed(1)});
 const ph=(t*(1.5+ga*3))%1,s=ph/.4,ds=$(r,'spr').children;
 for(let i=0;i<ds.length;i++){const a=(i/ds.length-.5)*.9+.9,d=(14+(i*37%30))*s;A.at(ds[i],{cx:(219+Math.cos(a)*d*1.2).toFixed(1),cy:(117+Math.sin(a)*d).toFixed(1),opacity:s<1?(1-s*.7).toFixed(2):0})}
 A.at($(r,'sig'),{opacity:ph<.4?1:.25})}};

/* 4. Ly hợp */
let pl='';for(let i=0;i<10;i++)pl+='<rect data-i="'+i+'" x="0" y="'+(i%2?44:56)+'" width="9" height="'+(i%2?164:140)+'" rx="2" fill="'+(i%2?'var(--metal)':'#e07b39')+'"/>';
ART['ly-hop']={svg:'<svg viewBox="0 0 400 260">'+
'<g data-k="win" stroke="var(--metal2)"><circle cx="62" cy="126" r="44" fill="var(--card,#ddd)" stroke-width="8"/>'+A.spokes(62,126,40,6)+'</g><circle cx="62" cy="126" r="8" fill="var(--dark)"/>'+
'<text class="lbl2" x="62" y="196" text-anchor="middle">Từ máy</text>'+
'<rect x="106" y="120" width="40" height="12" fill="var(--metal2)"/>'+
'<path d="M142 34 H272 V40 H148 V212 H272 V218 H142 Z" fill="var(--metal2)"/>'+
'<g data-k="pl">'+pl+'</g><rect data-k="pp" x="0" y="40" width="12" height="172" rx="3" fill="var(--dark)"/>'+
'<path data-k="sg" d="" stroke="var(--oil)" stroke-width="4" fill="none"/><path data-k="sg2" d="" stroke="var(--oil)" stroke-width="4" fill="none"/>'+
'<rect x="262" y="120" width="34" height="12" fill="var(--metal2)"/>'+
'<g data-k="wout" stroke="var(--metal2)"><circle cx="338" cy="126" r="44" fill="var(--card,#ddd)" stroke-width="8"/>'+A.spokes(338,126,40,6)+'</g><circle cx="338" cy="126" r="8" fill="var(--dark)"/>'+
'<text class="lbl2" x="338" y="196" text-anchor="middle">Ra hộp số</text>'+
A.lb(160,60,'Lá ma sát',150,16,'end')+A.lb(171,200,'Lá thép',140,238,'end')+A.lb(240,80,'Mâm ép',300,20)+A.lb(255,180,'Lò xo',300,238)+
'<text data-k="st" class="lbl2" x="200" y="252" text-anchor="middle">Thả côn</text>'+
'</svg>',
tick(r,t,dt){const p=(t/5)%1;let g=p<.35?0:p<.45?(p-.35)/.1:p<.7?1:p<.9?1-(p-.7)/.2:0;
 const ps=$(r,'pl').children;for(let i=0;i<10;i++)A.at(ps[i],{x:(158+i*9+i*g*5).toFixed(1)});
 const px=158+90+10*g*5;A.at($(r,'pp'),{x:px.toFixed(1)});

 const sx=px+12;A.at($(r,'sg'),{d:'M'+sx+' 70 '+zig(sx,70,272,8)});A.at($(r,'sg2'),{d:'M'+sx+' 180 '+zig(sx,180,272,8)});
 r._a=(r._a||0)+dt*240;r._b=(r._b||0)+dt*240*(1-g);
 A.rot($(r,'win'),r._a,62,126);A.rot($(r,'wout'),r._b,338,126);
 $(r,'st').textContent=g<.05?'Thả côn: các lá ép chặt – truyền lực':g>.95?'Bóp côn: các lá tách – ngắt lực':'Đang nhả/bóp côn…'}};
function zig(x1,y,x2,n){let d='';const s=(x2-x1)/n;for(let i=0;i<n;i++)d+='L'+(x1+s*(i+.5)).toFixed(1)+' '+(y+(i%2?-9:9))+' ';return d+'L'+x2+' '+y}

/* 5. CVT */
ART['hop-so-xe-may']={svg:'<svg viewBox="0 0 400 260">'+
'<circle cx="100" cy="120" r="50" fill="var(--steel)" opacity=".6"/><circle cx="300" cy="120" r="70" fill="var(--steel)" opacity=".6"/>'+
'<path data-k="bl" d="" fill="none" stroke="var(--dark)" stroke-width="9" stroke-linejoin="round"/>'+
'<path data-k="bl2" d="" fill="none" stroke="var(--oil)" stroke-width="2" stroke-dasharray="4 8"/>'+
'<g data-k="f"><circle cx="100" cy="120" r="14" fill="var(--metal2)"/>'+[0,1,2,3,4,5].map(i=>'<circle data-b="'+i+'" r="6" fill="var(--red)"/>').join('')+'</g>'+
'<g data-k="b" stroke="var(--metal2)">'+A.spokes(300,120,30,5,5)+'<circle cx="300" cy="120" r="12" fill="var(--metal2)"/></g>'+
A.lb(100,72,'Puly trước + bi văng',20,22)+A.lb(300,52,'Puly sau + lò xo',380,22,'end')+A.lb(200,92,'Dây đai',200,40,'middle')+
'<text data-k="st" class="lbl2" x="200" y="218" text-anchor="middle">Tua thấp – khỏe như số 1</text>'+
'<text class="lbl" x="60" y="246" text-anchor="end">Vòng tua</text><rect x="68" y="238" width="260" height="10" rx="5" fill="var(--line)"/><rect data-k="rb" x="68" y="238" width="40" height="10" rx="5" fill="var(--red)"/>'+
'</svg>',
tick(r,t,dt){const u=.5-.5*Math.cos(t*2*Math.PI/7),r1=16+u*30,r2=66-u*30;
 A.at($(r,'bl'),{d:A.belt(100,r1,300,r2,120)});A.at($(r,'bl2'),{d:A.belt(100,r1,300,r2,120)});
 const w=3+u*7;r._a=(r._a||0)+dt*w;r._b=(r._b||0)+dt*w*r1/r2;
 A.at($(r,'bl2'),{'stroke-dashoffset':(-r._a*r1).toFixed(1)});
 const bs=r.querySelectorAll('[data-b]');bs.forEach((b,i)=>{const a=r._a+i*Math.PI/3,q=10+u*(r1-12>0?r1-12:0);A.at(b,{cx:(100+Math.cos(a)*(10+u*22)).toFixed(1),cy:(120+Math.sin(a)*(10+u*22)).toFixed(1)})});
 A.rot($(r,'b'),r._b*180/Math.PI,300,120);
 A.at($(r,'rb'),{width:(20+u*240).toFixed(1)});
 $(r,'st').textContent=u<.33?'Tua thấp – khỏe như số 1':u<.66?'Đai đang leo lên puly trước…':'Tua cao – nhanh như số cao'}};

/* 6. Nhông xích */
ART['nhong-xich']={svg:'<svg viewBox="0 0 400 260">'+
'<g data-k="tw"><circle cx="300" cy="130" r="104" fill="none" stroke="var(--dark)" stroke-width="16"/><circle cx="300" cy="130" r="92" fill="none" stroke="var(--metal)" stroke-width="5"/><g stroke="var(--metal)">'+A.spokes(300,130,90,10,3)+'</g></g>'+
'<path d="'+A.belt(90,26,300,74,130)+'" fill="none" stroke="var(--dark)" stroke-width="11" stroke-linejoin="round"/>'+
'<path data-k="ch" d="'+A.belt(90,26,300,74,130)+'" fill="none" stroke="var(--steel)" stroke-width="5" stroke-dasharray="5 4"/>'+
'<g data-k="s1"><path d="'+A.gear(90,130,22,14,6)+'" fill="var(--metal2)"/><circle cx="90" cy="130" r="8" fill="var(--dark)"/></g>'+
'<g data-k="s2"><path d="'+A.gear(300,130,70,42,6)+'" fill="var(--metal2)"/><circle cx="300" cy="130" r="56" fill="var(--steel)" opacity=".5"/>'+[0,1,2,3,4].map(i=>{const a=i*1.2566;return '<circle cx="'+(300+36*Math.cos(a)).toFixed(1)+'" cy="'+(130+36*Math.sin(a)).toFixed(1)+'" r="9" fill="var(--bg)"/>'}).join('')+'<circle cx="300" cy="130" r="14" fill="var(--dark)"/></g>'+
A.lb(90,108,'Nhông 14 răng',20,30)+A.lb(260,80,'Đĩa 42 răng',180,24)+A.lb(150,106,'Xích',150,70,'middle')+
'<text class="lbl2" x="14" y="222">42 ÷ 14 = 3</text><text class="lbl" x="14" y="240">Nhông quay 3 vòng → bánh sau 1 vòng</text>'+
'</svg>',
tick(r,t){const v=70;A.at($(r,'ch'),{'stroke-dashoffset':(-v*t%9).toFixed(2)});
 A.rot($(r,'s1'),(v*t/26)*57.3,90,130);const b=(v*t/74)*57.3;A.rot($(r,'s2'),b,300,130);A.rot($(r,'tw'),b,300,130)}};

/* 7. Phanh đĩa */
ART['phanh-dia']={svg:'<svg viewBox="0 0 400 260">'+
'<g data-k="dc"><circle cx="140" cy="140" r="96" fill="var(--steel)"/><circle cx="140" cy="140" r="96" fill="none" stroke="var(--metal2)" stroke-width="2"/>'+
Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return '<circle cx="'+(140+72*Math.cos(a)).toFixed(1)+'" cy="'+(140+72*Math.sin(a)).toFixed(1)+'" r="5" fill="var(--metal2)"/>'}).join('')+
'<circle cx="140" cy="140" r="44" fill="var(--metal2)"/>'+[0,1,2,3,4].map(i=>{const a=i*1.2566;return '<circle cx="'+(140+28*Math.cos(a)).toFixed(1)+'" cy="'+(140+28*Math.sin(a)).toFixed(1)+'" r="5" fill="var(--dark)"/>'}).join('')+'</g>'+
'<circle data-k="gl" cx="140" cy="140" r="90" fill="none" stroke="var(--fire)" stroke-width="26" opacity="0"/>'+
'<path d="M182 40 Q232 46 246 96 L218 110 Q206 72 170 66 Z" fill="var(--red)"/><circle cx="208" cy="62" r="5" fill="#fff" opacity=".7"/>'+
'<path data-k="hs" d="M240 70 C290 50 300 30 330 28" stroke="var(--dark)" stroke-width="6" fill="none"/>'+
'<g data-k="lv"><rect x="326" y="18" width="16" height="22" rx="4" fill="var(--dark)"/><path d="M334 30 L392 46" stroke="var(--metal2)" stroke-width="7" stroke-linecap="round"/></g>'+
'<rect x="292" y="132" width="100" height="100" rx="10" fill="var(--bg)" stroke="var(--line)"/><text class="lbl" x="342" y="148" text-anchor="middle">Mặt cắt heo dầu</text>'+
'<rect data-k="ds" x="338" y="156" width="8" height="70" fill="var(--metal2)"/>'+
'<rect data-k="pa" x="320" y="172" width="12" height="40" fill="#e07b39"/><rect data-k="pb" x="352" y="172" width="12" height="40" fill="#e07b39"/>'+
'<rect data-k="qa" x="302" y="178" width="18" height="28" fill="var(--metal)"/><rect data-k="qb" x="364" y="178" width="18" height="28" fill="var(--metal)"/>'+
A.lb(210,80,'Heo dầu',250,118)+A.lb(110,60,'Đĩa phanh',20,20)+A.lb(326,212,'Má phanh',300,250,'end')+
'<text data-k="st" class="lbl2" x="14" y="252">Đang chạy</text><text data-k="kmh" class="lbl2" x="240" y="252" style="font-size:18px">60 km/h</text>'+
'</svg>',
tick(r,t,dt){const p=(t/6)%1;let b=0,v=1;
 if(p<.25){v=1}else if(p<.5){b=1;v=1-(p-.25)/.25}else if(p<.65){b=1;v=0}else if(p<.72){b=1-(p-.65)/.07;v=0}else{v=Math.min(1,(p-.72)/.2)}
 r._a=(r._a||0)+dt*v*400;A.rot($(r,'dc'),r._a,140,140);
 r._h=Math.max(0,Math.min(1,(r._h||0)+(b&&v>0?dt*1.3:-dt*.35)));A.at($(r,'gl'),{opacity:(r._h*.75).toFixed(2)});
 A.at($(r,'pa'),{x:(320+b*6).toFixed(1)});A.at($(r,'pb'),{x:(352-b*6).toFixed(1)});A.at($(r,'qa'),{x:(302+b*6).toFixed(1)});A.at($(r,'qb'),{x:(364-b*6).toFixed(1)});
 A.rot($(r,'lv'),-b*14,334,30);A.at($(r,'hs'),{stroke:b?'var(--red)':'var(--dark)'});
 $(r,'kmh').textContent=Math.round(v*60)+' km/h';$(r,'st').textContent=b?(v>0?'Bóp phanh: má kẹp đĩa':'Xe dừng hẳn'):'Đang chạy'}};

/* 8. Giảm xóc */
ART['giam-xoc']={svg:'<svg viewBox="0 0 400 260">'+
'<g data-k="fr"><rect x="60" y="18" width="280" height="16" rx="8" fill="var(--red)"/><text x="200" y="30" fill="#fff" text-anchor="middle" style="font:700 11px sans-serif">Khung xe</text><rect x="186" y="34" width="28" height="70" rx="5" fill="var(--dark)"/></g>'+
'<rect data-k="rod" x="196" y="90" width="8" height="80" fill="var(--steel)"/>'+
'<path data-k="sg" d="" stroke="var(--oil)" stroke-width="6" fill="none" stroke-linejoin="round"/>'+
'<g data-k="wh"><circle cx="200" cy="0" r="40" fill="none" stroke="var(--dark)" stroke-width="12"/><circle cx="200" cy="0" r="30" fill="none" stroke="var(--metal)" stroke-width="3"/><circle cx="200" cy="0" r="7" fill="var(--metal2)"/></g>'+
'<path data-k="rd" d="" fill="var(--metal2)" opacity=".55"/>'+
A.lb(186,70,'Ống dầu (giảm chấn)',40,80)+A.lb(212,130,'Lò xo',290,120)+
'<text data-k="st" class="lbl2" x="14" y="252">Đường bằng</text>'+
'</svg>',
tick(r,t,dt){const per=4,bx=460-((t%per)/per)*560,H=x=>{const u=(x-bx)/70;return Math.abs(u)<1?30*Math.cos(u*Math.PI/2)**2:0};
 const w=H(200),wp=(w-(r._w??w))/(dt||1);r._w=w;
 let z=r._z||0,zv=r._v||0;const n=4,h=Math.min(dt,.05)/n;for(let i=0;i<n;i++){const ac=-160*(z-w)-14*(zv-(dt?wp:0));zv+=ac*h;z+=zv*h}r._z=z;r._v=zv;
 const ay=190-w;A.tr($(r,'wh'),0,ay);A.tr($(r,'fr'),0,-z*.6);
 A.at($(r,'rod'),{y:(ay-80).toFixed(1)});A.at($(r,'sg'),{d:A.spring(200,46-z*.6,ay-26,16,10)});
 let d='M0 260 L0 230';for(let x=0;x<=400;x+=10)d+=' L'+x+' '+(230-H(x)).toFixed(1);A.at($(r,'rd'),{d:d+' L400 260Z'});
 $(r,'st').textContent=w>2?'Bánh xe bị đẩy lên – lò xo nén':Math.abs(z)>1?'Dầu dập tắt dao động':'Đường bằng – xe êm'}};

/* 9. Ắc quy & sạc */
ART['ac-quy']={svg:'<svg viewBox="0 0 400 260">'+
'<rect x="30" y="140" width="110" height="80" rx="8" fill="var(--dark)"/><rect x="44" y="130" width="16" height="12" fill="var(--red)"/><rect x="110" y="130" width="16" height="12" fill="var(--metal)"/>'+
'<rect x="44" y="160" width="82" height="20" rx="4" fill="var(--bg)"/><rect data-k="lv" x="46" y="162" width="60" height="16" rx="3" fill="var(--ok)"/>'+
'<text x="85" y="206" fill="#fff" text-anchor="middle" style="font:700 14px sans-serif">12 V</text>'+
'<path d="M52 130 V70 H180" stroke="var(--dark)" stroke-width="5" fill="none"/><path data-k="c1" d="M52 130 V70 H180" stroke="#ffd400" stroke-width="3" fill="none" stroke-dasharray="6 10"/>'+
'<circle data-k="bu" cx="200" cy="60" r="20" fill="#ffe66b" opacity=".25"/><circle cx="200" cy="60" r="16" fill="none" stroke="var(--metal2)" stroke-width="3"/><rect x="192" y="76" width="16" height="12" fill="var(--metal2)"/>'+
'<path d="M140 200 H230" stroke="var(--dark)" stroke-width="5" fill="none"/><path data-k="c2" d="M140 200 H230" stroke="#ffd400" stroke-width="3" fill="none" stroke-dasharray="6 10"/>'+
'<rect x="230" y="176" width="70" height="48" rx="10" fill="var(--metal2)"/><g data-k="sm" stroke="var(--dark)">'+A.spokes(265,200,18,4,4)+'</g><text class="lbl2" x="265" y="246" text-anchor="middle">Củ đề</text>'+
'<circle cx="320" cy="80" r="44" fill="var(--metal2)"/><g data-k="al"><circle cx="320" cy="80" r="28" fill="var(--steel)"/>'+[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return '<rect x="'+(316+22*Math.cos(a)).toFixed(1)+'" y="'+(76+22*Math.sin(a)).toFixed(1)+'" width="8" height="8" fill="'+(i%2?'var(--red)':'var(--blue)')+'"/>'}).join('')+'</g>'+
'<text class="lbl2" x="320" y="146" text-anchor="middle">Máy phát</text>'+
'<path d="M320 124 V160 H170 V140" stroke="var(--dark)" stroke-width="5" fill="none"/><path data-k="c3" d="M320 124 V160 H170 V140" stroke="#ffd400" stroke-width="3" fill="none" stroke-dasharray="6 10"/>'+
'<rect x="220" y="150" width="48" height="20" rx="4" fill="var(--blue)"/><text x="244" y="164" fill="#fff" text-anchor="middle" style="font:700 10px sans-serif">Sạc</text>'+
A.lb(220,60,'Đèn',240,30)+
'<text data-k="st" class="lbl2" x="14" y="28">Bấm đề</text>'+
'</svg>',
tick(r,t,dt){const p=(t/8)%1,st=p<.22;r._L=r._L??.8;r._L=Math.max(.35,Math.min(1,r._L+(st?-dt*.25:dt*.05)));
 A.at($(r,'lv'),{width:(78*r._L).toFixed(1),fill:r._L<.5?'var(--oil)':'var(--ok)'});
 const o=(t*50%16).toFixed(1);
 A.at($(r,'c2'),{opacity:st?1:0,'stroke-dashoffset':-o});A.at($(r,'c3'),{opacity:st?0:1,'stroke-dashoffset':-o});A.at($(r,'c1'),{opacity:st?0:1,'stroke-dashoffset':-o});
 A.at($(r,'bu'),{opacity:st?.15:.9});
 r._s=(r._s||0)+dt*(st?900:0);A.rot($(r,'sm'),r._s,265,200);r._g=(r._g||0)+dt*(st?100:700);A.rot($(r,'al'),r._g,320,80);
 $(r,'st').textContent=st?'Bấm đề: ắc quy cấp dòng lớn cho củ đề':'Máy nổ: máy phát nạp lại ắc quy'}};
}
