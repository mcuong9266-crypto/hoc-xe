// Hình động phần ô tô + hình minh họa trang chủ
{const A=AH,$=A.$;

/* 1. Động cơ 4 xi lanh, thứ tự nổ 1-3-4-2 */
const CX=[80,160,240,320],OFF=[0,540,180,360];
ART['dong-co-o-to']={svg:'<svg viewBox="0 0 400 260">'+
'<rect x="34" y="26" width="332" height="20" rx="6" fill="var(--metal)"/>'+
CX.map((x,i)=>'<rect x="'+(x-38)+'" y="46" width="76" height="130" fill="var(--metal2)"/><rect x="'+(x-32)+'" y="46" width="64" height="130" fill="var(--bg)"/>'+
'<rect data-k="g'+i+'" x="'+(x-32)+'" y="46" width="64" height="20" fill="var(--gas)"/>'+
'<path data-k="f'+i+'" d="M'+x+' 48 l-8 8 h6 l-5 10 l12 -12 h-6 l5 -6z" fill="#ffd400" opacity="0"/>'+
'<line data-k="r'+i+'" stroke="var(--metal2)" stroke-width="9" stroke-linecap="round"/>'+
'<g data-k="p'+i+'"><rect x="'+(x-31)+'" y="0" width="62" height="36" rx="3" fill="var(--metal)"/><rect x="'+(x-31)+'" y="0" width="62" height="5" fill="var(--steel)"/><circle cx="'+x+'" cy="20" r="5" fill="var(--dark)"/></g>'+
'<text class="lbl2" x="'+x+'" y="20" text-anchor="middle" fill="var(--ink)">'+(i+1)+'</text>').join('')+
'<rect x="30" y="211" width="340" height="8" rx="4" fill="var(--metal2)"/>'+
CX.map((x,i)=>'<circle data-c="'+i+'" r="8" fill="var(--steel)" stroke="var(--dark)" stroke-width="2"/>').join('')+
'<text class="lbl" x="200" y="246" text-anchor="middle">Trục khuỷu chung – thứ tự nổ</text>'+
'<g data-k="ord">'+['1','3','4','2'].map((n,i)=>'<g><rect x="'+(146+i*28)+'" y="226" width="24" height="0" rx="5"/><text class="lbl2" x="'+(158+i*28)+'" y="254" text-anchor="middle">'+n+'</text></g>').join('')+'</g>'+
'</svg>',
tick(r,t){const th=(t/3*720)%720,R=25,L=110,cy=215;let fire=-1;
 CX.forEach((x,i)=>{const ph=((th-OFF[i])%720+720)%720,a=ph*Math.PI/180,px=x+R*Math.sin(a),py=cy-R*Math.cos(a),pin=py-Math.sqrt(L*L-(R*Math.sin(a))**2),top=pin-20;
  A.tr($(r,'p'+i),0,top);A.at($(r,'r'+i),{x1:x,y1:pin.toFixed(1),x2:px.toFixed(1),y2:py.toFixed(1)});
  const c=r.querySelector('[data-c="'+i+'"]');A.at(c,{cx:px.toFixed(1),cy:py.toFixed(1)});
  const s=Math.floor(ph/180),q=ph/180-s;if(s==0)fire=i;
  const C=[['var(--fire)',1-.6*q],['#8a8f94',.5*(1-q)],['var(--gas)',.35],['var(--gas)',.35+.4*q]][s];
  A.at($(r,'g'+i),{height:Math.max(0,top-46).toFixed(1),fill:C[0],opacity:C[1]});A.at($(r,'f'+i),{opacity:s==0&&q<.15?1:0})});
 const o=$(r,'ord').querySelectorAll('text');const idx=[0,2,3,1].indexOf(fire);o.forEach((e,i)=>{e.style.fill=i==idx?'var(--red)':'';e.style.fontSize=i==idx?'17px':''})}};

/* 2. Hộp số tự động – bộ bánh răng hành tinh */
const PL=[0,1,2].map(i=>i*2*Math.PI/3);
ART['hop-so-o-to']={svg:'<svg viewBox="0 0 400 260">'+
'<g data-k="ring"><circle cx="140" cy="130" r="112" fill="var(--metal2)"/><path d="'+A.gear(140,130,96,40,-8)+'" fill="var(--bg)"/>'+A.spokes(140,130,0,1)+'<circle cx="140" cy="24" r="5" fill="var(--steel)"/></g>'+
'<g data-k="car"><path d="M140 130 '+PL.map(a=>'L'+(140+58*Math.cos(a)).toFixed(1)+' '+(130+58*Math.sin(a)).toFixed(1)).join(' ')+'Z" fill="var(--red)" opacity=".35"/>'+
PL.map((a,i)=>{const x=(140+58*Math.cos(a)).toFixed(1),y=(130+58*Math.sin(a)).toFixed(1);return '<g data-p="'+i+'" data-x="'+x+'" data-y="'+y+'"><path d="'+A.gear(+x,+y,26,12,6)+'" fill="var(--steel)" stroke="var(--metal2)"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="var(--red)"/><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(+y-20)+'" stroke="var(--dark)" stroke-width="3"/></g>'}).join('')+'</g>'+
'<g data-k="sun"><path d="'+A.gear(140,130,24,12,6)+'" fill="var(--oil)"/><circle cx="140" cy="130" r="8" fill="var(--dark)"/><line x1="140" y1="130" x2="140" y2="112" stroke="var(--dark)" stroke-width="3"/></g>'+
A.lb(140,130,'Mặt trời (lực vào)',262,40)+A.lb(190,160,'Bánh hành tinh',262,90)+A.lb(240,90,'Vành răng',262,140)+A.lb(150,100,'Cần dẫn (lực ra)',262,190)+
'<text data-k="st" class="lbl2" x="262" y="232">Số thấp</text><text data-k="sd" class="lbl" x="262" y="250">Khóa vành răng</text>'+
'</svg>',
tick(r,t,dt){const m=((t/8)%1)<.55?0:1,ws=2.4;let wc,wr,wp;
 if(m==0){wc=ws*24/(24+96);wr=0;wp=wc*(1-96/26)}else{wc=ws;wr=ws;wp=ws}
 r._s=(r._s||0)+dt*ws;r._c=(r._c||0)+dt*wc;r._r=(r._r||0)+dt*wr;r._p=(r._p||0)+dt*wp;const D=180/Math.PI;
 A.rot($(r,'sun'),r._s*D,140,130);A.rot($(r,'car'),r._c*D,140,130);A.rot($(r,'ring'),r._r*D,140,130);
 r.querySelectorAll('[data-p]').forEach(g=>A.rot(g,(r._p-r._c)*D,g.dataset.x,g.dataset.y));
 $(r,'st').textContent=m?'Số truyền thẳng':'Số thấp (giảm tốc)';$(r,'sd').textContent=m?'Khóa liền cả bộ, 1:1':'Vành răng bị giữ'}};

/* 3. Vi sai */
ART['vi-sai']={svg:'<svg viewBox="0 0 400 260">'+
'<rect x="20" y="70" width="44" height="110" rx="10" fill="var(--dark)"/><line data-k="tl" x1="42" y1="74" x2="42" y2="176" stroke="var(--metal)" stroke-width="36" stroke-dasharray="4 8"/>'+
'<rect x="336" y="70" width="44" height="110" rx="10" fill="var(--dark)"/><line data-k="tr" x1="358" y1="74" x2="358" y2="176" stroke="var(--metal)" stroke-width="36" stroke-dasharray="4 8"/>'+
'<rect x="64" y="119" width="90" height="12" fill="var(--metal2)"/><rect x="246" y="119" width="90" height="12" fill="var(--metal2)"/>'+
'<circle cx="200" cy="125" r="64" fill="var(--steel)" stroke="var(--metal2)" stroke-width="4"/>'+
'<rect x="190" y="40" width="20" height="170" rx="4" fill="var(--oil)" opacity=".85"/><line data-k="rg" x1="200" y1="42" x2="200" y2="208" stroke="var(--dark)" stroke-width="16" stroke-dasharray="3 7" opacity=".6"/>'+
'<path d="M154 95 L172 105 V145 L154 155 Z" fill="var(--blue)"/><path d="M246 95 L228 105 V145 L246 155 Z" fill="var(--blue)"/>'+
'<g data-k="sp"><circle cx="200" cy="125" r="18" fill="var(--red)"/>'+A.spokes(200,125,18,6,3).replace(/<line /g,'<line stroke="#fff" ')+'</g>'+
'<rect x="194" y="210" width="12" height="44" fill="var(--metal2)"/>'+
A.lb(200,60,'Vành chậu',236,44)+A.lb(200,125,'Bánh răng hành tinh',250,250)+A.lb(160,125,'Bánh răng bán trục',96,220,'middle')+A.lb(200,240,'Từ các-đăng',150,250,'end')+
'<text data-k="lt" class="lbl2" x="42" y="62" text-anchor="middle">100%</text><text data-k="rt" class="lbl2" x="358" y="62" text-anchor="middle">100%</text>'+
'<text data-k="st" class="lbl2" x="200" y="24" text-anchor="end">Đi thẳng</text>'+
'</svg>',
tick(r,t,dt){const p=(t/7)%1,k=p<.3?0:p<.4?(p-.3)/.1:p<.75?1:p<.85?1-(p-.75)/.1:0,d=.35*k,wl=1-d,wr=1+d,v=70;
 r._l=(r._l||0)+dt*v*wl;r._r=(r._r||0)+dt*v*wr;r._g=(r._g||0)+dt*v;r._s=(r._s||0)+dt*d*240;
 A.at($(r,'tl'),{'stroke-dashoffset':(-r._l%12).toFixed(1)});A.at($(r,'tr'),{'stroke-dashoffset':(-r._r%12).toFixed(1)});A.at($(r,'rg'),{'stroke-dashoffset':(-r._g%10).toFixed(1)});
 A.rot($(r,'sp'),r._s,200,125);$(r,'lt').textContent=Math.round(wl*100)+'%';$(r,'rt').textContent=Math.round(wr*100)+'%';
 const s=$(r,'st');s.textContent=k>.5?'Rẽ trái: bánh ngoài quay nhanh hơn':'Đi thẳng: hai bánh quay bằng nhau';A.at(s,{x:200,'text-anchor':'middle'})}};

/* 4. ABS */
ART['phanh-abs']={svg:'<svg viewBox="0 0 400 260">'+
'<g data-k="wh"><circle cx="90" cy="120" r="70" fill="var(--dark)"/><circle cx="90" cy="120" r="46" fill="var(--steel)"/>'+'<g stroke="var(--metal2)">'+A.spokes(90,120,44,5,7)+'</g><path d="'+A.gear(90,120,30,20,4)+'" fill="var(--metal2)"/><circle cx="90" cy="120" r="10" fill="var(--dark)"/></g>'+
'<rect x="118" y="88" width="30" height="12" rx="3" fill="var(--blue)" transform="rotate(-30 118 94)"/><path d="M146 80 C180 60 190 60 210 60" stroke="var(--blue)" stroke-width="2" fill="none" stroke-dasharray="4 3"/>'+
'<rect x="210" y="40" width="60" height="36" rx="6" fill="var(--blue)"/><text x="240" y="63" fill="#fff" text-anchor="middle" style="font:700 12px sans-serif">ABS</text>'+
'<rect x="200" y="100" width="190" height="120" rx="8" fill="var(--bg)" stroke="var(--line)"/>'+
'<text class="lbl" x="208" y="116">Áp suất phanh (chiếu chậm)</text>'+
'<path data-k="gr" d="" stroke="var(--red)" stroke-width="2.5" fill="none"/><path data-k="gv" d="" stroke="var(--ok)" stroke-width="2" fill="none"/>'+
'<text class="lbl" x="208" y="214" fill="var(--ok)">Tốc độ bánh</text>'+
A.lb(130,96,'Cảm biến',150,30)+A.lb(90,150,'Vòng răng',20,236)+
'<text data-k="st" class="lbl2" x="390" y="244" text-anchor="end">Đang chạy</text><text data-k="sk" class="lbl" x="390" y="88" text-anchor="end"></text>'+
'</svg>',
tick(r,t,dt){const p=(t/8)%1;let P=0,car=1;
 if(p<.15){P=0}else if(p<.85){const q=(p-.15)/.7;car=1-q;const f=(t*2.2)%1;P=f<.45?.4+f/.45*.6:f<.6?1:1-(f-.6)/.4*.6}else car=0;
 const slip=p>.15&&p<.85?Math.max(0,P-.55)*1.4:0,ws=Math.max(0,car*(1-slip));
 r._a=(r._a||0)+dt*ws*500;A.rot($(r,'wh'),r._a,90,120);
 r._h=r._h||[];r._h.push([P,ws]);if(r._h.length>120)r._h.shift();
 const H=r._h,X=i=>(208+i*1.5).toFixed(1);A.at($(r,'gr'),{d:H.map((v,i)=>(i?'L':'M')+X(i)+' '+(200-v[0]*70).toFixed(1)).join('')});A.at($(r,'gv'),{d:H.map((v,i)=>(i?'L':'M')+X(i)+' '+(200-v[1]*70).toFixed(1)).join('')});
 $(r,'st').textContent=p<.15?'Đang chạy':p<.85?(P>.9?'Bánh sắp khóa → giảm áp':P>.5?'Tăng áp – hãm mạnh':'Nhả bớt – bánh lăn lại'):'Xe dừng, vẫn lái được';
 $(r,'sk').textContent=p>.15&&p<.85?'Xe: '+Math.round(car*80)+' km/h':''}};

/* 5. Hệ thống lái */
ART['he-thong-lai']={svg:'<svg viewBox="0 0 400 260">'+
'<g data-k="sw"><circle cx="200" cy="66" r="48" fill="none" stroke="var(--dark)" stroke-width="12"/><path d="M152 66 H248 M200 66 V114" stroke="var(--dark)" stroke-width="9"/><circle cx="200" cy="66" r="14" fill="var(--red)"/></g>'+
'<rect x="196" y="114" width="8" height="40" fill="var(--metal2)"/>'+
'<g data-k="rk"><rect x="110" y="160" width="180" height="16" rx="4" fill="var(--metal)"/>'+Array.from({length:14},(_,i)=>'<rect x="'+(150+i*7)+'" y="156" width="4" height="6" fill="var(--metal2)"/>').join('')+'</g>'+
'<g data-k="pn"><path d="'+A.gear(200,150,8,8,3)+'" fill="var(--oil)"/></g>'+
'<line data-k="tl" stroke="var(--dark)" stroke-width="6" stroke-linecap="round"/><line data-k="tr" stroke="var(--dark)" stroke-width="6" stroke-linecap="round"/>'+
'<g data-k="wl"><rect x="36" y="134" width="30" height="76" rx="8" fill="var(--dark)"/><line x1="51" y1="172" x2="80" y2="190" stroke="var(--metal2)" stroke-width="6"/></g>'+
'<g data-k="wr"><rect x="334" y="134" width="30" height="76" rx="8" fill="var(--dark)"/><line x1="349" y1="172" x2="320" y2="190" stroke="var(--metal2)" stroke-width="6"/></g>'+
A.lb(240,40,'Vô lăng',300,24)+A.lb(204,150,'Bánh răng',300,120)+A.lb(260,170,'Thanh răng',300,232)+A.lb(90,194,'Rotuyn',110,232)+
'<text data-k="st" class="lbl2" x="14" y="24">Đi thẳng</text>'+
'</svg>',
tick(r,t){const s=Math.sin(t*2*Math.PI/6),a=s*120,dx=s*24;
 A.rot($(r,'sw'),a,200,66);A.rot($(r,'pn'),a*2,200,150);A.tr($(r,'rk'),dx,0);
 const al=s*(s<0?32:24)*-1,ar=s*(s<0?24:32)*-1,rad=Math.PI/180;
 const E=(cx,cy,ax,ay,ang)=>{const c=Math.cos(ang*rad),n=Math.sin(ang*rad),x=ax-cx,y=ay-cy;return[cx+x*c-y*n,cy+x*n+y*c]};
 A.rot($(r,'wl'),al,51,172);A.rot($(r,'wr'),ar,349,172);
 const L=E(51,172,80,190,al),R=E(349,172,320,190,ar);
 A.at($(r,'tl'),{x1:(112+dx).toFixed(1),y1:168,x2:L[0].toFixed(1),y2:L[1].toFixed(1)});A.at($(r,'tr'),{x1:(288+dx).toFixed(1),y1:168,x2:R[0].toFixed(1),y2:R[1].toFixed(1)});
 $(r,'st').textContent=Math.abs(s)<.2?'Đi thẳng':s>0?'Đánh lái sang phải':'Đánh lái sang trái'}};

/* 6. Làm mát */
ART['lam-mat']={svg:'<svg viewBox="0 0 400 260">'+
'<rect x="20" y="70" width="130" height="120" rx="10" fill="var(--metal)"/><text class="lbl2" x="85" y="210" text-anchor="middle">Động cơ</text>'+
'<rect data-k="eh" x="34" y="84" width="102" height="92" rx="6" fill="var(--fire)" opacity=".3"/>'+
'<path d="M40 100 H130 V160 H40 Z" stroke="var(--bg)" stroke-width="6" fill="none"/><path data-k="lp" d="M40 100 H130 V160 H40 Z" stroke="var(--gas)" stroke-width="3" fill="none" stroke-dasharray="6 8"/>'+
'<rect x="270" y="40" width="70" height="170" rx="6" fill="var(--metal2)"/>'+Array.from({length:16},(_,i)=>'<line x1="274" y1="'+(48+i*10)+'" x2="336" y2="'+(48+i*10)+'" stroke="var(--steel)" stroke-width="3"/>').join('')+
'<path d="M150 90 H200 V60 H270" stroke="var(--dark)" stroke-width="9" fill="none"/><path data-k="hh" d="M150 90 H200 V60 H270" stroke="#ff5a3c" stroke-width="5" fill="none" stroke-dasharray="8 8"/>'+
'<path d="M270 190 H180 V170 H150" stroke="var(--dark)" stroke-width="9" fill="none"/><path data-k="ch" d="M270 190 H180 V170 H150" stroke="var(--gas)" stroke-width="5" fill="none" stroke-dasharray="8 8"/>'+
'<rect x="190" y="80" width="20" height="20" rx="4" fill="var(--oil)"/><rect data-k="tv" x="194" y="70" width="12" height="4" fill="var(--dark)"/>'+
'<circle cx="190" cy="170" r="12" fill="var(--blue)"/><g data-k="pm" stroke="#fff">'+A.spokes(190,170,9,4,2)+'</g>'+
'<g data-k="fn" fill="var(--dark)" opacity=".85">'+[0,1,2,3].map(i=>'<ellipse cx="370" cy="105" rx="7" ry="26" transform="rotate('+(i*90)+' 370 125)"/>').join('')+'</g><circle cx="370" cy="125" r="6" fill="var(--red)"/>'+
'<path data-k="air" d="M398 125 H346" stroke="var(--gas)" stroke-width="3" stroke-dasharray="6 8" opacity="0"/>'+
A.lb(200,90,'Van hằng nhiệt',210,24)+A.lb(305,120,'Két nước',300,236)+A.lb(190,180,'Bơm nước',150,236,'end')+A.lb(370,150,'Quạt',380,236,'end')+
'<text data-k="tp" class="lbl2" x="14" y="40" style="font-size:20px">25 °C</text><text data-k="st" class="lbl" x="14" y="58">Máy nguội</text>'+
'</svg>',
tick(r,t,dt){const p=(t/12)%1,T=p<.4?25+65*(p/.4):90+5*Math.sin((p-.4)*30),open=T>84,fan=T>92||(p>.4&&Math.sin((p-.4)*30)>.3);
 const o=(-t*40%16).toFixed(1);A.at($(r,'lp'),{'stroke-dashoffset':o,opacity:open?.3:1});
 A.at($(r,'hh'),{'stroke-dashoffset':o,opacity:open?1:0});A.at($(r,'ch'),{'stroke-dashoffset':o,opacity:open?1:0});
 A.at($(r,'tv'),{y:open?62:70});A.at($(r,'eh'),{opacity:(.1+(T-25)/65*.45).toFixed(2)});
 r._f=(r._f||0)+dt*(fan?900:40);A.rot($(r,'fn'),r._f,370,125);r._p=(r._p||0)+dt*400;A.rot($(r,'pm'),r._p,190,170);
 A.at($(r,'air'),{opacity:fan?.8:0,'stroke-dashoffset':(t*60%14).toFixed(1)});
 $(r,'tp').textContent=Math.round(T)+' °C';$(r,'st').textContent=!open?'Máy nguội: van đóng, nước chạy vòng trong':fan?'Nóng: quạt bật, nước qua két':'Van mở: nước nóng ra két tỏa nhiệt'}};

/* 7. Turbo */
const blade=(cx,cy,r,n,col)=>{let s='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=a+.6;s+='<path d="M'+cx+' '+cy+' Q'+(cx+r*.7*Math.cos(a)).toFixed(1)+' '+(cy+r*.7*Math.sin(a)).toFixed(1)+' '+(cx+r*Math.cos(b)).toFixed(1)+' '+(cy+r*Math.sin(b)).toFixed(1)+'" stroke="'+col+'" stroke-width="4" fill="none"/>'}return s};
ART['turbo']={svg:'<svg viewBox="0 0 400 260">'+
'<rect x="120" y="170" width="160" height="70" rx="10" fill="var(--metal)"/><text class="lbl2" x="200" y="210" text-anchor="middle">Động cơ</text>'+
'<path d="M150 170 V120 H112" stroke="var(--dark)" stroke-width="12" fill="none"/><path data-k="ex" d="M150 170 V120 H112" stroke="var(--fire)" stroke-width="6" fill="none" stroke-dasharray="8 8"/>'+
'<path d="M80 60 V20 H10" stroke="var(--dark)" stroke-width="12" fill="none"/><path data-k="ex2" d="M80 60 V20 H10" stroke="#8a8f94" stroke-width="6" fill="none" stroke-dasharray="8 8"/>'+
'<circle cx="80" cy="100" r="46" fill="#c0522a"/><circle cx="80" cy="100" r="34" fill="var(--bg)"/><g data-k="tb">'+blade(80,100,32,8,'var(--fire)')+'</g>'+
'<rect x="126" y="94" width="148" height="12" fill="var(--metal2)"/>'+
'<circle cx="320" cy="100" r="46" fill="var(--blue)"/><circle cx="320" cy="100" r="34" fill="var(--bg)"/><g data-k="cp">'+blade(320,100,32,8,'var(--blue)')+'</g>'+
'<path d="M396 30 H320 V54" stroke="var(--dark)" stroke-width="12" fill="none"/><path data-k="ai" d="M396 30 H320 V54" stroke="var(--gas)" stroke-width="6" fill="none" stroke-dasharray="8 8"/>'+
'<path d="M366 100 H386 V200 H340 V190 H280" stroke="var(--dark)" stroke-width="12" fill="none"/><path data-k="ai2" d="M366 100 H386 V200 H340 V190 H280" stroke="var(--gas)" stroke-width="6" fill="none" stroke-dasharray="8 8"/>'+
'<rect x="372" y="130" width="26" height="50" rx="4" fill="var(--metal2)"/>'+Array.from({length:6},(_,i)=>'<line x1="374" y1="'+(136+i*8)+'" x2="396" y2="'+(136+i*8)+'" stroke="var(--steel)" stroke-width="2"/>').join('')+
A.lb(60,70,'Tuabin (khí xả)',14,236)+A.lb(340,70,'Máy nén (gió sạch)',392,236,'end')+A.lb(200,100,'Trục chung',200,70,'middle')+A.lb(372,150,'Intercooler',330,160,'end')+
'<text class="lbl" x="200" y="20" text-anchor="middle">Áp suất tăng áp</text><rect x="140" y="28" width="120" height="10" rx="5" fill="var(--line)"/><rect data-k="bs" x="140" y="28" width="20" height="10" rx="5" fill="var(--red)"/>'+
'</svg>',
tick(r,t,dt){const u=.5-.5*Math.cos(t*2*Math.PI/6);r._a=(r._a||0)+dt*(300+u*2200);
 A.rot($(r,'tb'),r._a,80,100);A.rot($(r,'cp'),r._a,320,100);
 r._o=(r._o||0)+dt*(30+u*90);const o=(-r._o%16).toFixed(1);['ex','ex2','ai','ai2'].forEach(k=>A.at($(r,k),{'stroke-dashoffset':o}));
 A.at($(r,'bs'),{width:(10+u*110).toFixed(1)})}};

/* 8. Máy phát */
ART['may-phat']={svg:'<svg viewBox="0 0 400 260">'+
'<circle cx="100" cy="120" r="86" fill="var(--metal2)"/>'+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return '<rect x="'+(92+70*Math.cos(a)).toFixed(1)+'" y="'+(112+70*Math.sin(a)).toFixed(1)+'" width="16" height="16" rx="3" fill="#c0702a" transform="rotate('+(i*30)+' '+(100+70*Math.cos(a)).toFixed(1)+' '+(120+70*Math.sin(a)).toFixed(1)+')"/>'}).join('')+
'<circle cx="100" cy="120" r="58" fill="var(--bg)"/>'+
'<g data-k="ro">'+Array.from({length:6},(_,i)=>{const a=i*Math.PI/3,c=i%2?'var(--red)':'var(--blue)';return '<path d="M100 120 L'+(100+52*Math.cos(a-.4)).toFixed(1)+' '+(120+52*Math.sin(a-.4)).toFixed(1)+' A52 52 0 0 1 '+(100+52*Math.cos(a+.4)).toFixed(1)+' '+(120+52*Math.sin(a+.4)).toFixed(1)+'Z" fill="'+c+'"/><text x="'+(100+36*Math.cos(a)).toFixed(1)+'" y="'+(124+36*Math.sin(a)).toFixed(1)+'" fill="#fff" text-anchor="middle" style="font:700 11px sans-serif">'+(i%2?'N':'S')+'</text>'}).join('')+'<circle cx="100" cy="120" r="10" fill="var(--dark)"/></g>'+
'<rect x="210" y="40" width="180" height="70" rx="8" fill="var(--bg)" stroke="var(--line)"/><text class="lbl" x="218" y="56">Điện xoay chiều (AC)</text><path data-k="ac" d="" stroke="var(--blue)" stroke-width="2.5" fill="none"/>'+
'<rect x="210" y="130" width="180" height="70" rx="8" fill="var(--bg)" stroke="var(--line)"/><text class="lbl" x="218" y="146">Sau đi-ốt: một chiều (DC)</text><path data-k="dc" d="" stroke="var(--ok)" stroke-width="2.5" fill="none"/>'+
'<path d="M300 110 V130" stroke="var(--dark)" stroke-width="3"/><text class="lbl" x="306" y="124">đi-ốt</text>'+
A.lb(100,60,'Rô-to (nam châm quay)',14,236)+A.lb(170,140,'Stato (cuộn dây)',210,236)+
'<text class="lbl2" x="390" y="226" text-anchor="end">≈ 14 V nạp ắc quy</text>'+
'</svg>',
tick(r,t){const w=3;A.rot($(r,'ro'),t*w*57.3,100,120);
 let a='',d='';for(let i=0;i<=80;i++){const x=216+i*2.1,ph=t*w*3-i*.18,v=Math.sin(ph);a+=(i?'L':'M')+x.toFixed(1)+' '+(84-v*20).toFixed(1);d+=(i?'L':'M')+x.toFixed(1)+' '+(186-Math.abs(v)*20-4).toFixed(1)}
 A.at($(r,'ac'),{d:a});A.at($(r,'dc'),{d:d})}};

/* 9. Treo: so sánh có / hết giảm chấn */
const q=(x,lab)=>'<g data-k="b'+x+'"><rect x="'+(x-70)+'" y="30" width="140" height="40" rx="10" fill="var(--red)"/><text x="'+x+'" y="55" fill="#fff" text-anchor="middle" style="font:700 12px sans-serif">'+lab+'</text></g>'+
'<path data-k="s'+x+'" stroke="var(--oil)" stroke-width="5" fill="none"/><line data-k="a'+x+'" stroke="var(--metal2)" stroke-width="7" stroke-linecap="round"/>'+
'<g data-k="w'+x+'"><circle cx="'+x+'" cy="0" r="34" fill="none" stroke="var(--dark)" stroke-width="11"/><circle cx="'+x+'" cy="0" r="7" fill="var(--metal2)"/></g>';
ART['he-thong-treo']={svg:'<svg viewBox="0 0 400 260">'+q(100,'Có giảm chấn')+q(300,'Hết dầu giảm chấn')+
'<path data-k="rd" fill="var(--metal2)" opacity=".55"/>'+
'<text class="lbl" x="200" y="20" text-anchor="middle">Cùng một gờ giảm tốc</text>'+
'</svg>',
tick(r,t,dt){const per=4,H=(x,o)=>{const bx=-60+((t+o)%per)/per*520;const u=(x-bx)/50;return Math.abs(u)<1?28*Math.cos(u*Math.PI/2)**2:0};
 [[100,16],[300,1.2]].forEach(([x,c])=>{const w=H(x,0),wp=(w-(r['w'+x]??w))/(dt||1);r['w'+x]=w;
  let z=r['z'+x]||0,v=r['v'+x]||0;const n=4,h=Math.min(dt,.05)/n;for(let i=0;i<n;i++){const ac=-150*(z-w)-c*(v-(dt?wp:0));v+=ac*h;z+=v*h}r['z'+x]=z;r['v'+x]=v;
  const ay=196-w,by=-z;A.tr($(r,'b'+x),0,by);A.tr($(r,'w'+x),0,ay);
  A.at($(r,'s'+x),{d:A.spring(x,70+by,ay-20,13,9)});A.at($(r,'a'+x),{x1:x-60,y1:(70+by).toFixed(1),x2:x,y2:ay.toFixed(1)})});
 let d='M0 260 L0 230';for(let x=0;x<=400;x+=8)d+=' L'+x+' '+(230-H(x,0)).toFixed(1);A.at($(r,'rd'),{d:d+' L400 260Z'})}};

/* Hình trang chủ: ô tô + xe máy chạy trên đường */
ART.hero={svg:'<svg viewBox="0 0 400 170">'+
'<rect x="0" y="138" width="400" height="32" fill="rgba(0,0,0,.25)"/><path data-k="ln" d="M0 154 H400" stroke="#fff" stroke-width="3" stroke-dasharray="22 18" opacity=".6"/>'+
'<path d="M40 120 L56 86 Q64 70 90 68 L150 66 Q172 66 192 82 L214 98 L250 104 Q268 108 268 122 V128 H40 Z" fill="#fff"/>'+
'<path d="M74 86 Q80 76 94 76 H128 V98 H66 Z M136 76 H150 Q166 76 182 92 L188 98 H136 Z" fill="#2a3036"/>'+
'<rect x="246" y="110" width="14" height="6" rx="2" fill="#ffd400"/>'+
'<g data-k="c1"><circle cx="86" cy="128" r="20" fill="#1b1f23"/><circle cx="86" cy="128" r="10" fill="#c9d0d5"/><path d="M86 118 V138 M76 128 H96" stroke="#1b1f23" stroke-width="3"/></g>'+
'<g data-k="c2"><circle cx="222" cy="128" r="20" fill="#1b1f23"/><circle cx="222" cy="128" r="10" fill="#c9d0d5"/><path d="M222 118 V138 M212 128 H232" stroke="#1b1f23" stroke-width="3"/></g>'+
'<g data-k="mb"><path d="M300 124 L318 100 H350 L364 88 H376 L370 100 L384 124" stroke="#1b1f23" stroke-width="6" fill="none" stroke-linejoin="round"/>'+
'<path d="M318 100 Q330 86 352 92 L346 104 H320 Z" fill="#fff"/><rect x="326" y="108" width="22" height="14" rx="3" fill="#c9d0d5"/>'+
'<g data-k="m1"><circle cx="300" cy="126" r="16" fill="none" stroke="#1b1f23" stroke-width="7"/><path d="M300 114 V138 M288 126 H312" stroke="#fff" stroke-width="2"/></g>'+
'<g data-k="m2"><circle cx="384" cy="126" r="16" fill="none" stroke="#1b1f23" stroke-width="7"/><path d="M384 114 V138 M372 126 H396" stroke="#fff" stroke-width="2"/></g></g>'+
'<g fill="#fff" opacity=".85"><text x="96" y="30" style="font:600 12px sans-serif">Động cơ</text><path d="M120 34 L196 92" stroke="#fff" stroke-width="1.2"/>'+
'<text x="10" y="56" style="font:600 12px sans-serif">Phanh</text><path d="M30 60 L80 122" stroke="#fff" stroke-width="1.2"/>'+
'<text x="290" y="56" style="font:600 12px sans-serif">Nhông xích</text><path d="M318 60 L340 116" stroke="#fff" stroke-width="1.2"/></g>'+
'</svg>',
tick(r,t){A.at($(r,'ln'),{'stroke-dashoffset':(t*160%40).toFixed(1)});const a=t*500;
 A.rot($(r,'c1'),a,86,128);A.rot($(r,'c2'),a,222,128);A.rot($(r,'m1'),a*1.2,300,126);A.rot($(r,'m2'),a*1.2,384,126);
 A.tr($(r,'mb'),Math.sin(t*.7)*4,Math.sin(t*9)*.6)}};
}
