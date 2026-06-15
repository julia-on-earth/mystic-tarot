'use strict';
/* ═══════════════════════════════════════════════════════
   MYSTIC TAROT — 3D Ring Edition
   Ring logic + card data + reading page
════════════════════════════════════════════════════════ */

/* ── Config ── */
const CFG = {
  count:   28,    // cards in the ring
  radius:  520,   // ring radius px — wider spread to fill viewport
  tiltX:  -14,    // rotateX tilt degrees — shallower tilt shows more side cards
  sens:    0.14,  // drag sensitivity
  inertia: 0.95,  // inertia coefficient
};

/* ── Spread Definitions ────────────────────────────── */
const SPREADS = {
  single:{ id:'single', name:'单张牌', count:1,
    positions:['当下启示'],
    title:'✦ 单张牌启示 ✦' },
  three: { id:'three',  name:'三牌阵', count:3,
    positions:['过去','现在','未来'],
    title:'✦ 时间三角阵 ✦' },
  five:  { id:'five',   name:'五牌阵', count:5,
    positions:['过去','现在','未来','潜在影响','行动建议'],
    title:'✦ 五维解析阵 ✦' },
};
let currentSpread   = SPREADS.three;
let currentQuestion = '';

/* ════════════════════════════════════════════════════════
   CARD DATA — 78 Rider-Waite cards
════════════════════════════════════════════════════════ */
// Six luxurious card back designs — deep purple-black + astrology dark-patterns + gold frame
function makeBackSVGs(){
  // Bright pure-gold palette — opacity raised to 0.75+
  const GH='rgba(255,215,0,0.92)', GM='rgba(255,215,0,0.78)', G1='rgba(255,215,0,0.75)', G2='rgba(255,215,0,0.52)';
  const P1='rgba(190,110,255,0.55)', P2='rgba(190,110,255,0.32)';
  const enc=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);

  // Deep purple-black bg + gold glow filter for patterns
  function card(id, motif){
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320">'
    +'<defs>'
    +'<radialGradient id="bg'+id+'" cx="50%" cy="38%" r="72%">'
    +'<stop offset="0%" stop-color="#1a0538"/>'
    +'<stop offset="52%" stop-color="#0d0226"/>'
    +'<stop offset="100%" stop-color="#05010e"/>'
    +'</radialGradient>'
    +'<radialGradient id="cg'+id+'" cx="50%" cy="48%" r="46%">'
    +'<stop offset="0%" stop-color="rgba(147,51,234,0.28)"/>'
    +'<stop offset="65%" stop-color="rgba(147,51,234,0.08)"/>'
    +'<stop offset="100%" stop-color="rgba(147,51,234,0)"/>'
    +'</radialGradient>'
    // Pattern glow: golden bloom behind each stroke
    +'<filter id="gf'+id+'" x="-35%" y="-35%" width="170%" height="170%">'
    +'<feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/>'
    +'<feFlood flood-color="#ffd700" flood-opacity="0.70" result="c"/>'
    +'<feComposite in="c" in2="b" operator="in" result="g"/>'
    +'<feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>'
    +'</filter>'
    // Frame glow: lighter bloom for borders & corners
    +'<filter id="ff'+id+'" x="-20%" y="-20%" width="140%" height="140%">'
    +'<feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/>'
    +'<feFlood flood-color="#ffd700" flood-opacity="0.55" result="c"/>'
    +'<feComposite in="c" in2="b" operator="in" result="g"/>'
    +'<feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>'
    +'</filter>'
    +'</defs>'
    +'<rect width="200" height="320" rx="8" fill="url(#bg'+id+')"/>'
    +'<ellipse cx="100" cy="160" rx="90" ry="112" fill="url(#cg'+id+')"/>'
    // ── Pattern with golden bloom ──
    +'<g filter="url(#gf'+id+')">'
    +motif
    +'</g>'
    // ── Frame with softer bloom ──
    +'<g filter="url(#ff'+id+')">'
    // outer gold border
    +'<rect x="3.5" y="3.5" width="193" height="313" rx="6.5" fill="none" stroke="'+GH+'" stroke-width="1.2"/>'
    // inner dark-gold hairline (double border)
    +'<rect x="6" y="6" width="188" height="308" rx="5" fill="none" stroke="rgba(255,200,50,0.28)" stroke-width="0.7"/>'
    // fine dashed inner accent
    +'<rect x="11" y="11" width="178" height="298" rx="3" fill="none" stroke="'+G2+'" stroke-width="0.6" stroke-dasharray="3,7"/>'
    // TL corner
    +'<path d="M3.5,30 L3.5,3.5 L30,3.5" fill="none" stroke="'+GH+'" stroke-width="2.2"/>'
    +'<path d="M8,32 L8,8 L32,8" fill="none" stroke="'+GM+'" stroke-width="0.9"/>'
    +'<circle cx="3.5" cy="3.5" r="4.5" fill="'+GH+'"/>'
    +'<circle cx="3.5" cy="3.5" r="2" fill="#0d0226"/>'
    +'<path d="M12,12 L20,8 L28,12 L20,16 Z" fill="'+GM+'"/>'
    // TR corner
    +'<path d="M196.5,30 L196.5,3.5 L170,3.5" fill="none" stroke="'+GH+'" stroke-width="2.2"/>'
    +'<path d="M192,32 L192,8 L168,8" fill="none" stroke="'+GM+'" stroke-width="0.9"/>'
    +'<circle cx="196.5" cy="3.5" r="4.5" fill="'+GH+'"/>'
    +'<circle cx="196.5" cy="3.5" r="2" fill="#0d0226"/>'
    +'<path d="M188,12 L180,8 L172,12 L180,16 Z" fill="'+GM+'"/>'
    // BL corner
    +'<path d="M3.5,290 L3.5,316.5 L30,316.5" fill="none" stroke="'+GH+'" stroke-width="2.2"/>'
    +'<path d="M8,288 L8,312 L32,312" fill="none" stroke="'+GM+'" stroke-width="0.9"/>'
    +'<circle cx="3.5" cy="316.5" r="4.5" fill="'+GH+'"/>'
    +'<circle cx="3.5" cy="316.5" r="2" fill="#0d0226"/>'
    +'<path d="M12,308 L20,312 L28,308 L20,304 Z" fill="'+GM+'"/>'
    // BR corner
    +'<path d="M196.5,290 L196.5,316.5 L170,316.5" fill="none" stroke="'+GH+'" stroke-width="2.2"/>'
    +'<path d="M192,288 L192,312 L168,312" fill="none" stroke="'+GM+'" stroke-width="0.9"/>'
    +'<circle cx="196.5" cy="316.5" r="4.5" fill="'+GH+'"/>'
    +'<circle cx="196.5" cy="316.5" r="2" fill="#0d0226"/>'
    +'<path d="M188,308 L180,312 L172,308 L180,304 Z" fill="'+GM+'"/>'
    // top flourish
    +'<line x1="36" y1="7" x2="78" y2="7" stroke="'+GH+'" stroke-width="1.1"/>'
    +'<line x1="122" y1="7" x2="164" y2="7" stroke="'+GH+'" stroke-width="1.1"/>'
    +'<path d="M93,1 L100,5 L107,1 L100,-2 Z" fill="'+GH+'"/>'
    +'<circle cx="78" cy="7" r="1.8" fill="'+GH+'"/>'
    +'<circle cx="122" cy="7" r="1.8" fill="'+GH+'"/>'
    // bottom flourish
    +'<line x1="36" y1="313" x2="78" y2="313" stroke="'+GH+'" stroke-width="1.1"/>'
    +'<line x1="122" y1="313" x2="164" y2="313" stroke="'+GH+'" stroke-width="1.1"/>'
    +'<path d="M93,319 L100,315 L107,319 L100,322 Z" fill="'+GH+'"/>'
    +'<circle cx="78" cy="313" r="1.8" fill="'+GH+'"/>'
    +'<circle cx="122" cy="313" r="1.8" fill="'+GH+'"/>'
    // side ticks
    +'<line x1="3.5" y1="86" x2="9" y2="86" stroke="'+GH+'" stroke-width="1.1"/>'
    +'<line x1="3.5" y1="160" x2="12" y2="160" stroke="'+GH+'" stroke-width="1.7"/>'
    +'<line x1="3.5" y1="234" x2="9" y2="234" stroke="'+GH+'" stroke-width="1.1"/>'
    +'<line x1="196.5" y1="86" x2="191" y2="86" stroke="'+GH+'" stroke-width="1.1"/>'
    +'<line x1="196.5" y1="160" x2="188" y2="160" stroke="'+GH+'" stroke-width="1.7"/>'
    +'<line x1="196.5" y1="234" x2="191" y2="234" stroke="'+GH+'" stroke-width="1.1"/>'
    +'</g>'
    +'</svg>';
  }

  /* ─────────────────────────────────────────
     0: ASTROLABE — 星轨罗盘暗纹
  ─────────────────────────────────────────*/
  const astrolabe=(()=>{
    let ticks='';
    for(let i=0;i<72;i++){
      const a=i*5*Math.PI/180, r1=82, r2=i%9===0?73:i%3===0?76:79;
      ticks+='<line x1="'+(100+r1*Math.sin(a)).toFixed(1)+'" y1="'+(160-r1*Math.cos(a)).toFixed(1)+'"'
            +' x2="'+(100+r2*Math.sin(a)).toFixed(1)+'" y2="'+(160-r2*Math.cos(a)).toFixed(1)+'"'
            +' stroke="'+G1+'" stroke-width="'+(i%9===0?1.1:0.55)+'"/>';
    }
    let stars='';
    [[85,118],[115,120],[68,142],[135,145],[58,170],[144,170],[78,195],[125,196],[100,108],[100,212]].forEach(([x,y])=>{
      stars+='<circle cx="'+x+'" cy="'+y+'" r="1" fill="'+G1+'" opacity="0.8"/>'
            +'<line x1="'+(x-4)+'" y1="'+y+'" x2="'+(x+4)+'" y2="'+y+'" stroke="'+G2+'" stroke-width="0.4"/>'
            +'<line x1="'+x+'" y1="'+(y-4)+'" x2="'+x+'" y2="'+(y+4)+'" stroke="'+G2+'" stroke-width="0.4"/>';
    });
    return card('0',
      '<circle cx="100" cy="160" r="84" fill="none" stroke="'+P1+'" stroke-width="0.6"/>'
      +'<circle cx="100" cy="160" r="73" fill="none" stroke="'+G1+'" stroke-width="0.8"/>'
      +'<circle cx="100" cy="160" r="58" fill="none" stroke="'+P1+'" stroke-width="0.55"/>'
      +'<circle cx="100" cy="160" r="44" fill="none" stroke="'+G2+'" stroke-width="0.5"/>'
      +'<circle cx="100" cy="160" r="28" fill="none" stroke="'+P2+'" stroke-width="0.5" stroke-dasharray="2,3"/>'
      +'<circle cx="100" cy="160" r="14" fill="none" stroke="'+G2+'" stroke-width="0.5"/>'
      +ticks
      +'<ellipse cx="100" cy="155" rx="64" ry="42" fill="none" stroke="'+P1+'" stroke-width="0.7" transform="rotate(-25,100,155)"/>'
      +'<line x1="100" y1="76" x2="100" y2="244" stroke="'+G2+'" stroke-width="0.5"/>'
      +'<line x1="16" y1="160" x2="184" y2="160" stroke="'+G2+'" stroke-width="0.5"/>'
      +'<line x1="42" y1="97" x2="158" y2="223" stroke="'+P2+'" stroke-width="0.4"/>'
      +'<line x1="158" y1="97" x2="42" y2="223" stroke="'+P2+'" stroke-width="0.4"/>'
      +stars
      +'<circle cx="100" cy="160" r="5" fill="none" stroke="'+G1+'" stroke-width="0.9"/>'
      +'<circle cx="100" cy="160" r="2" fill="'+G1+'" opacity="0.5"/>'
    );
  })();

  /* ─────────────────────────────────────────
     1: ZODIAC WHEEL — 黄道十二宫
  ─────────────────────────────────────────*/
  const zodiac=(()=>{
    const syms=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
    let segs='',glyphs='';
    for(let i=0;i<12;i++){
      const a=(i*30-90)*Math.PI/180, am=((i*30+15-90))*Math.PI/180;
      segs+='<line x1="'+(100+54*Math.cos(a)).toFixed(1)+'" y1="'+(160+54*Math.sin(a)).toFixed(1)+'"'
           +' x2="'+(100+80*Math.cos(a)).toFixed(1)+'" y2="'+(160+80*Math.sin(a)).toFixed(1)+'"'
           +' stroke="'+G1+'" stroke-width="0.7"/>';
      const tx=(100+67*Math.cos(am)).toFixed(1), ty=(160+67*Math.sin(am)+2.5).toFixed(1);
      glyphs+='<text x="'+tx+'" y="'+ty+'" text-anchor="middle" fill="'+G1+'" font-size="7" font-family="serif" opacity="0.55">'+syms[i]+'</text>';
    }
    const hex=[];for(let i=0;i<6;i++){const a=i*60*Math.PI/180;hex.push([(100+30*Math.cos(a)).toFixed(1),(160+30*Math.sin(a)).toFixed(1)]);}
    return card('1',
      '<circle cx="100" cy="160" r="84" fill="none" stroke="'+P1+'" stroke-width="0.6"/>'
      +'<circle cx="100" cy="160" r="80" fill="none" stroke="'+G1+'" stroke-width="0.8"/>'
      +'<circle cx="100" cy="160" r="54" fill="none" stroke="'+G1+'" stroke-width="0.7"/>'
      +'<circle cx="100" cy="160" r="36" fill="none" stroke="'+P1+'" stroke-width="0.5" stroke-dasharray="2,4"/>'
      +'<circle cx="100" cy="160" r="16" fill="none" stroke="'+G2+'" stroke-width="0.5"/>'
      +segs+glyphs
      +'<polygon points="'+hex[0]+' '+hex[2]+' '+hex[4]+'" fill="none" stroke="'+G1+'" stroke-width="0.7"/>'
      +'<polygon points="'+hex[1]+' '+hex[3]+' '+hex[5]+'" fill="none" stroke="'+G1+'" stroke-width="0.7"/>'
      +'<circle cx="100" cy="160" r="6" fill="none" stroke="'+G2+'" stroke-width="0.8"/>'
      +'<circle cx="100" cy="160" r="2.5" fill="'+G1+'" opacity="0.45"/>'
    );
  })();

  /* ─────────────────────────────────────────
     2: CELESTIAL GLOBE — 天球经纬
  ─────────────────────────────────────────*/
  const celestial=(()=>{
    let lons='';
    [0,22.5,45,67.5,90,112.5,135,157.5].forEach((deg,i)=>{
      const rx=(83*Math.abs(Math.sin(deg*Math.PI/180))||1).toFixed(1);
      lons+='<ellipse cx="100" cy="160" rx="'+rx+'" ry="83" fill="none" stroke="'+(i%4===0?G1:P2)+'" stroke-width="'+(i%4===0?0.7:0.4)+'" transform="rotate('+deg+',100,160)"/>';
    });
    let lats='';
    [-60,-30,0,30,60].forEach(lat=>{
      const y=(160-83*Math.sin(lat*Math.PI/180)).toFixed(1);
      const rx=(83*Math.cos(lat*Math.PI/180)).toFixed(1);
      lats+='<ellipse cx="100" cy="'+y+'" rx="'+rx+'" ry="'+Math.max(parseFloat(rx)*0.1,1).toFixed(1)+'" fill="none" stroke="'+(lat===0?G1:P1)+'" stroke-width="'+(lat===0?0.8:0.5)+'"/>';
    });
    let stars='';
    [[62,108],[140,112],[52,152],[150,156],[58,200],[145,196],[100,118],[100,202]].forEach(([x,y])=>{
      stars+='<circle cx="'+x+'" cy="'+y+'" r="0.9" fill="'+G1+'" opacity="0.6"/>';
    });
    return card('2',
      '<circle cx="100" cy="160" r="83" fill="none" stroke="'+G1+'" stroke-width="0.9"/>'
      +lons+lats
      +'<circle cx="100" cy="77" r="4.5" fill="none" stroke="'+G1+'" stroke-width="0.9"/>'
      +'<circle cx="100" cy="77" r="1.8" fill="'+G1+'" opacity="0.45"/>'
      +'<circle cx="100" cy="243" r="4.5" fill="none" stroke="'+G1+'" stroke-width="0.9"/>'
      +'<circle cx="100" cy="243" r="1.8" fill="'+G1+'" opacity="0.45"/>'
      +'<line x1="100" y1="79" x2="100" y2="241" stroke="'+G2+'" stroke-width="0.4" stroke-dasharray="3,5"/>'
      +stars
    );
  })();

  /* ─────────────────────────────────────────
     3: FLOWER OF LIFE — 神圣几何
  ─────────────────────────────────────────*/
  const flowerLife=(()=>{
    const R=25;
    let circles='';
    [[100,160],[100,135],[100,185],[78.3,147.5],[121.7,147.5],[78.3,172.5],[121.7,172.5]].forEach(([cx,cy])=>{
      circles+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+R+'" fill="none" stroke="'+P1+'" stroke-width="0.65"/>';
    });
    for(let i=0;i<6;i++){
      const a=i*60*Math.PI/180;
      circles+='<circle cx="'+(100+R*2*Math.cos(a)).toFixed(1)+'" cy="'+(160+R*2*Math.sin(a)).toFixed(1)+'" r="'+R+'" fill="none" stroke="'+P2+'" stroke-width="0.5"/>';
    }
    let star12='';
    const pts=[];for(let i=0;i<24;i++){const a=i*15*Math.PI/180,r=i%2===0?85:74;pts.push((100+r*Math.sin(a)).toFixed(1)+','+(160-r*Math.cos(a)).toFixed(1));}
    return card('3',
      circles
      +'<circle cx="100" cy="160" r="83" fill="none" stroke="'+G1+'" stroke-width="0.9"/>'
      +'<circle cx="100" cy="160" r="70" fill="none" stroke="'+G2+'" stroke-width="0.5" stroke-dasharray="2,5"/>'
      +'<circle cx="100" cy="160" r="48" fill="none" stroke="'+P1+'" stroke-width="0.5"/>'
      +'<polygon points="'+pts.join(' ')+'" fill="none" stroke="'+G2+'" stroke-width="0.6"/>'
      +'<circle cx="100" cy="160" r="5" fill="none" stroke="'+G1+'" stroke-width="0.9"/>'
      +'<circle cx="100" cy="160" r="2" fill="'+G1+'" opacity="0.5"/>'
    );
  })();

  /* ─────────────────────────────────────────
     4: STAR MAP — 星图星座
  ─────────────────────────────────────────*/
  const starMap=(()=>{
    let grid='';
    for(let i=1;i<9;i++){
      grid+='<line x1="'+(18+i*20)+'" y1="75" x2="'+(18+i*20)+'" y2="245" stroke="'+P2+'" stroke-width="0.3"/>'
           +'<line x1="18" y1="'+(75+i*21.25)+'" x2="182" y2="'+(75+i*21.25)+'" stroke="'+P2+'" stroke-width="0.3"/>';
    }
    const consts=[
      {s:[[82,100],[100,96],[118,100],[90,124],[112,124]],l:[[0,1],[1,2],[0,3],[1,4],[3,4]]},
      {s:[[55,172],[68,160],[83,172],[98,160],[113,172]],l:[[0,1],[1,2],[2,3],[3,4]]},
      {s:[[138,122],[152,136],[142,153]],l:[[0,1],[1,2],[2,0]]},
      {s:[[140,192],[155,178],[162,196],[148,208]],l:[[0,1],[1,2],[0,3]]},
    ];
    let lines='',dots='';
    consts.forEach(c=>{
      c.l.forEach(([a,b])=>{ lines+='<line x1="'+c.s[a][0]+'" y1="'+c.s[a][1]+'" x2="'+c.s[b][0]+'" y2="'+c.s[b][1]+'" stroke="'+P1+'" stroke-width="0.55"/>'; });
      c.s.forEach(([x,y],j)=>{ const r=j===0?1.5:0.9; dots+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+G1+'" opacity="'+(r>1?0.85:0.6)+'"/>'; });
    });
    [[42,90],[168,88],[32,138],[174,130],[28,198],[178,206],[46,248],[162,244],[130,80],[75,78]].forEach(([x,y])=>{
      dots+='<circle cx="'+x+'" cy="'+y+'" r="0.6" fill="'+G2+'" opacity="0.5"/>';
    });
    return card('4',
      '<circle cx="100" cy="160" r="83" fill="none" stroke="'+P1+'" stroke-width="0.7"/>'
      +'<circle cx="100" cy="160" r="79" fill="none" stroke="'+P2+'" stroke-width="0.35" stroke-dasharray="1,5"/>'
      +grid+lines+dots
      +'<path d="M38,80 Q78,118 80,160 Q82,202 56,242" fill="none" stroke="'+P2+'" stroke-width="9" stroke-linecap="round" opacity="0.35"/>'
    );
  })();

  /* ─────────────────────────────────────────
     5: HERMETIC SEAL — 赫尔墨斯印记
  ─────────────────────────────────────────*/
  const hermetic=(()=>{
    const hex=[];for(let i=0;i<6;i++){const a=i*60*Math.PI/180;hex.push([(100+32*Math.cos(a)).toFixed(1),(160+32*Math.sin(a)).toFixed(1)]);}
    return card('5',
      '<circle cx="100" cy="160" r="83" fill="none" stroke="'+G1+'" stroke-width="0.7"/>'
      +'<circle cx="100" cy="160" r="76" fill="none" stroke="'+P1+'" stroke-width="3.5" stroke-dasharray="7,2.5" opacity="0.42"/>'
      +'<path d="M100,84 Q108,80 114,87 Q108,93 100,90 Z" fill="'+P1+'"/>'
      +'<polygon points="'+hex[0]+' '+hex[2]+' '+hex[4]+'" fill="none" stroke="'+G1+'" stroke-width="0.8"/>'
      +'<polygon points="'+hex[1]+' '+hex[3]+' '+hex[5]+'" fill="none" stroke="'+G1+'" stroke-width="0.8"/>'
      +'<circle cx="100" cy="160" r="52" fill="none" stroke="'+G2+'" stroke-width="0.5" stroke-dasharray="2,4"/>'
      +'<circle cx="100" cy="160" r="28" fill="none" stroke="'+P1+'" stroke-width="0.55"/>'
      +'<polygon points="100,118 132,172 68,172" fill="none" stroke="'+G1+'" stroke-width="0.7"/>'
      +'<polygon points="100,202 68,148 132,148" fill="none" stroke="'+G1+'" stroke-width="0.7"/>'
      +'<line x1="100" y1="102" x2="100" y2="228" stroke="'+G1+'" stroke-width="1.2"/>'
      +'<path d="M100,108 Q80,96 74,104 Q82,114 100,110 Z" fill="none" stroke="'+G1+'" stroke-width="0.8"/>'
      +'<path d="M100,108 Q120,96 126,104 Q118,114 100,110 Z" fill="none" stroke="'+G1+'" stroke-width="0.8"/>'
      +'<path d="M96,118 Q84,130 96,144 Q108,158 96,172 Q84,186 96,200 Q108,214 96,224" fill="none" stroke="'+P1+'" stroke-width="1.1"/>'
      +'<path d="M104,118 Q116,130 104,144 Q92,158 104,172 Q116,186 104,200 Q92,214 104,224" fill="none" stroke="'+P1+'" stroke-width="1.1"/>'
      +'<circle cx="100" cy="160" r="6" fill="none" stroke="'+G2+'" stroke-width="0.9"/>'
      +'<circle cx="100" cy="160" r="2.5" fill="'+G1+'" opacity="0.45"/>'
    );
  })();

  return [astrolabe,zodiac,celestial,flowerLife,starMap,hermetic].map(enc);
}

const BACK_URLS = makeBackSVGs();


// Local image paths
const IMG = {
  major: i => `./images/cards/major-${String(i).padStart(2,'0')}.jpg`,
  suit:  (s,i)=> `./images/cards/${s}-${String(i).padStart(2,'0')}.jpg`,
};

// Major arcana data
const MAJOR = [
  {cn:'愚者',     en:'The Fool',          num:'0',
   up:{s:'踏出去，宇宙会托住你',           f:'愚者代表纯粹的新开始，充满可能性的旅程即将开启。你不需要一切准备就绪，信任这股自发的冲动，带着好奇心踏出去。'},
   dw:{s:'盲目冲动正在消耗你的能量',       f:'逆位愚者提示你可能在没有方向的情况下仓促前行，或因过度谨慎而裹足不前。找回内心真实的渴望再出发。'}},
  {cn:'魔术师',   en:'The Magician',       num:'I',
   up:{s:'你拥有所需的一切，是行动的时机', f:'魔术师告诉你，你手中已握有实现目标所需的全部工具。专注你的意图，将想法转化为现实。'},
   dw:{s:'能量分散或被误用，需要重新聚焦', f:'逆位魔术师暗示力量正在被浪费或滥用。重新审视你的动机，把分散的能量收回。'}},
  {cn:'女祭司',   en:'The High Priestess', num:'II',
   up:{s:'答案已在你心中，聆听内在的声音', f:'女祭司邀请你向内看，而非向外寻求答案。信任那些无法用逻辑解释的感受，它们往往指向最深的真相。'},
   dw:{s:'忽视直觉，被表面现象所迷惑',     f:'逆位女祭司提示你可能正在压制自己的内在声音，过度依赖外部意见。重新建立与内心的连接。'}},
  {cn:'女皇',     en:'The Empress',        num:'III',
   up:{s:'丰收季节到来，用爱滋养你所珍视的', f:'女皇代表生命的丰盛与创造力的绽放。给予自己和他人充分的爱与滋养，耐心培育而非急于收割。'},
   dw:{s:'过度依赖或忽略自我照顾',         f:'逆位女皇提示关系或创作中出现了不平衡。回归对自身需求的关注，才能再次流动。'}},
  {cn:'皇帝',     en:'The Emperor',        num:'IV',
   up:{s:'建立秩序与边界，用稳定的力量守护你的王国', f:'皇帝提醒你，真正的自由来自有序的根基。建立规则、设定边界，为你所重视的事物创造稳固的基础。'},
   dw:{s:'权力失控或过于僵化，需要学会放手', f:'逆位皇帝警示控制欲或权威带来的问题。学会在结构与弹性之间找到中道。'}},
  {cn:'教皇',     en:'The Hierophant',     num:'V',
   up:{s:'寻求智慧导师的指引，或回归传统的力量', f:'教皇邀请你思考信仰、传统与精神归属的价值。向经验丰富的导师请教，或回顾已被时间验证的智慧。'},
   dw:{s:'质疑权威，寻找属于自己的真理',   f:'逆位教皇鼓励你挑战陈旧的规范，建立真正属于自己的价值体系。'}},
  {cn:'恋人',     en:'The Lovers',         num:'VI',
   up:{s:'一个重要的选择等待你，跟随内心最真实的价值观', f:'恋人牌代表的不仅是爱情，更是一个关键的选择时刻。诚实面对自己真正想要什么，而非应该想要什么。'},
   dw:{s:'价值观冲突或回避重要选择',       f:'逆位恋人提示内心的撕裂与矛盾。面对这种不和谐，是走向真正联结的第一步。'}},
  {cn:'战车',     en:'The Chariot',        num:'VII',
   up:{s:'集中意志，以坚定的决心冲破障碍', f:'战车象征通过意志力和决心取得的胜利。掌控好内心对立的冲动，将能量聚焦于目标，成功就在前方。'},
   dw:{s:'失去方向或内心冲突导致停滞',     f:'逆位战车暗示方向感的丧失。暂停，重新明确你真正想去的方向。'}},
  {cn:'力量',     en:'Strength',           num:'VIII',
   up:{s:'温柔的力量比蛮力更有效，以爱驯服恐惧', f:'力量牌关于以温柔和慈悲驯服内心的野兽。你拥有足够的内在资源面对挑战，只需深沉的信念。'},
   dw:{s:'内心怀疑或软弱，需要重建自信',   f:'逆位力量提示你正在经历内心力量的动摇。温柔地对待自己，重建内在的稳定感。'}},
  {cn:'隐士',     en:'The Hermit',         num:'IX',
   up:{s:'独处与沉默中，你将找到最需要的答案', f:'隐士提醒你，此刻的独处不是孤独，而是必要的内省之旅。在静默中倾听内心的智慧，为下一段旅程积蓄光明。'},
   dw:{s:'过度孤立或拒绝接受他人帮助',     f:'逆位隐士警示你可能陷入了过度的孤立或固执。学会适时走出内心的洞穴。'}},
  {cn:'命运之轮', en:'Wheel of Fortune',   num:'X',
   up:{s:'命运的轮盘正在转动，把握这波上升的浪潮', f:'命运之轮象征生命中不断循环的变化与机遇。此刻轮盘对你有利，是把握机会、顺势而为的好时机。'},
   dw:{s:'与变化抗拒，或遭遇不利的转折',   f:'逆位命运之轮提示你正在经历阻力期。放下控制的幻觉，接受生命的节律。'}},
  {cn:'正义',     en:'Justice',            num:'XI',
   up:{s:'因果法则正在运作，诚实面对真相与责任', f:'正义牌提醒你，宇宙的因果法则公正而精准。客观审视局势，承担属于自己的责任。'},
   dw:{s:'逃避责任或感到不公平对待',       f:'逆位正义揭示不公或不诚实的存在。逃避只会延迟平衡的到来。'}},
  {cn:'倒吊人',   en:'The Hanged Man',     num:'XII',
   up:{s:'主动暂停，换一个视角看世界，会有新的顿悟', f:'倒吊人选择了一种特殊的暂停，以换取全新的视角。宇宙邀请你放下行动的冲动，在静止中等待更深的领悟。'},
   dw:{s:'拖延或无谓的牺牲，是时候行动了', f:'逆位倒吊人提示你可能已经暂停太久。重新评估这种停滞，决定是继续等待还是迈出下一步。'}},
  {cn:'死神',     en:'Death',              num:'XIII',
   up:{s:'旧的章节正在结束，为新生腾出空间', f:'死神牌代表重大转变——旧的事物正在结束，新的正在萌芽。放下那些不再服务于你的东西，才能接纳新的可能性。'},
   dw:{s:'抗拒改变，执着于已经结束的事物', f:'逆位死神提示你正在抗拒一个必要的转变。勇敢面对结束，才是真正的解脱。'}},
  {cn:'节制',     en:'Temperance',         num:'XIV',
   up:{s:'在两极之间寻找和谐，耐心是此刻的礼物', f:'节制象征完美的平衡与调和。在急躁与拖延之间找到中道，相信时间的力量，疗愈正在悄然发生。'},
   dw:{s:'失去平衡，过度或不及都在消耗你', f:'逆位节制提示生活中某个领域出现了失衡。重新审视你的日常节奏，找回内在的平和。'}},
  {cn:'恶魔',     en:'The Devil',          num:'XV',
   up:{s:'看清束缚你的枷锁，它没有你想象的那么牢固', f:'恶魔牌揭示你正处于某种执念或束缚中。意识到它们的存在，就是走向自由的第一步。'},
   dw:{s:'开始挣脱束缚，重获自由与力量',   f:'逆位恶魔是积极信号——你正从某种执念或有害模式中解脱。继续面对阴影，你将找到真正的自由。'}},
  {cn:'塔',       en:'The Tower',          num:'XVI',
   up:{s:'旧的结构正在崩塌，废墟之上将长出新的根基', f:'塔牌代表突如其来的颠覆——可能是外部冲击，也可能是信念体系的崩塌。建立在虚假基础上的终将崩塌，而真正牢固的会留下来。'},
   dw:{s:'逃避不可避免的变化，或已过最艰难的时期', f:'逆位塔提示你正在经历或刚走过剧烈的变化，正在慢慢重建。'}},
  {cn:'星星',     en:'The Star',           num:'XVII',
   up:{s:'在黑暗之后，星光照耀——希望与疗愈正在到来', f:'星星在经历了考验与混乱之后，带来平静、希望与更新的能量。相信自己，疗愈正在悄悄发生。'},
   dw:{s:'失去希望，需要重新连接内心之光', f:'逆位星星提示你可能陷入悲观或疲惫。内心之光从未消失，只是需要你重新点燃。'}},
  {cn:'月亮',     en:'The Moon',           num:'XVIII',
   up:{s:'事情并非表面所见，深入潜意识找寻真实', f:'月亮用迷雾笼罩现实，此刻的感知可能受到恐惧或幻觉的扭曲。不要急于判断，在不确定中保持开放，真相会自己显现。'},
   dw:{s:'迷雾开始散去，真相逐渐清晰',     f:'逆位月亮意味着迷惑与恐惧正在消散。你开始能够更清晰地看见之前被隐藏的真相。'}},
  {cn:'太阳',     en:'The Sun',            num:'XIX',
   up:{s:'光明、成功与纯粹的喜悦正向你涌来', f:'太阳带来清晰、活力与真实的喜悦。此刻的你正处于生命力最旺盛的阶段，拥抱这份光，与周围的人分享温暖。'},
   dw:{s:'暂时被乌云遮蔽，但阳光从未消失', f:'逆位太阳提示你暂时难以感受到喜悦。太阳始终存在，此刻是休息与内省的时刻。'}},
  {cn:'审判',     en:'Judgement',          num:'XX',
   up:{s:'一次深刻的觉醒正在召唤你，回应内心最真实的呼唤', f:'审判牌象征深刻的觉醒与重生。审视自己的生命，宽恕过去，以全新的状态回应更高的呼唤。'},
   dw:{s:'回避自我审视或拒绝蜕变的机会',   f:'逆位审判提示你正在回避一个重要的自我审视。温柔地面对自己，宽恕才能带来真正的解脱。'}},
  {cn:'世界',     en:'The World',          num:'XXI',
   up:{s:'一个重要的循环圆满完成，准备好迎接下一个新的开始', f:'世界牌象征着圆满与成就。你已完成了一段重要的旅程，整合了所有的经历与智慧。庆祝你走过的一切，以开放的心态迎接下一个循环。'},
   dw:{s:'尚未完成，或对圆满的渴望无法满足', f:'逆位世界提示还有一些事情尚未完成。检视是否有心愿或功课被遗留，完成它，才能真正进入新的篇章。'}},
];

// Minor arcana template readings
const SI={
  wands:    {cn:'权杖',area:'事业与热情'},
  cups:     {cn:'圣杯',area:'情感与关系'},
  swords:   {cn:'宝剑',area:'思维与真相'},
  pentacles:{cn:'星币',area:'物质与财富'},
};
const RU=[
  s=>`${s.cn}王牌在${s.area}中带来最纯粹的新开始，放下顾虑，全然迎接这股新鲜能量。`,
  s=>`${s.cn}二在${s.area}中呈现两种力量的拉扯，在动态流动中保持弹性，适合的节奏自然显现。`,
  s=>`${s.cn}三象征${s.area}中合作与创造开始结出果实，来自他人的联结为你带来新视角。`,
  s=>`${s.cn}四代表${s.area}中的稳固基础与休整期，深根扎稳，才能长出更高的枝叶。`,
  s=>`${s.cn}五揭示${s.area}中的摩擦与挑战，审视紧张背后的真实需求，寻找超越对立的出路。`,
  s=>`${s.cn}六在${s.area}中带来和谐的流动，欣赏眼前的平衡，并将善意传递出去。`,
  s=>`${s.cn}七邀请你在${s.area}中以耐心与策略思考，等待正确时机也是一种成熟的力量。`,
  s=>`${s.cn}八代表${s.area}中速度与动能的汇聚，聚焦方向、乘势而为，进展将超乎预期。`,
  s=>`${s.cn}九站在${s.area}旅程接近完成的关口，你已积累了丰富的经验，远比自己意识到的更强大。`,
  s=>`${s.cn}十代表${s.area}中一段旅程的圆满终章，带着所学踏入崭新的起点。`,
  s=>`${s.cn}侍者带着${s.area}中年轻、好奇而开放的能量，以初学者的心态探索新的可能性。`,
  s=>`${s.cn}骑士展现出${s.area}中强烈的行动驱动力，将热情与方向感结合，勇往直前。`,
  s=>`${s.cn}王后将${s.area}中的智慧与温柔融为一体，以关怀与内在力量，照料你所珍视的一切。`,
  s=>`${s.cn}国王在${s.area}中展现出完全的掌握，以清晰的判断力与稳定的内心，为自己树立方向。`,
];
const RD=[
  s=>`逆位${s.cn}王牌提示${s.area}中的新起点受阻，检视是什么在阻止你开始，耐心等待真正的时机。`,
  s=>`逆位${s.cn}二显示${s.area}中的失衡与优柔寡断，内心深处你已有答案，鼓起勇气去选择。`,
  s=>`逆位${s.cn}三揭示${s.area}中合作遇阻，重新建立信任与开放对话，是目前最重要的一步。`,
  s=>`逆位${s.cn}四提示${s.area}中过度的安全感正在束缚前进，诚实问自己：是在休整，还是在逃避？`,
  s=>`逆位${s.cn}五意味着${s.area}中的冲突正在消退，疗愈与和解已成为可能，放下防御。`,
  s=>`逆位${s.cn}六提示${s.area}中给予与接受出现失衡，找回流动的平衡是此刻的功课。`,
  s=>`逆位${s.cn}七揭示${s.area}中的自我怀疑，迈出哪怕一小步，都好过原地踟蹰。`,
  s=>`逆位${s.cn}八提示${s.area}中的推进遇到阻碍，确认你的行动是否真正指向你想要的目标。`,
  s=>`逆位${s.cn}九揭示${s.area}中的自我设限，那份怀疑是幻象，你比它所说的更有力量。`,
  s=>`逆位${s.cn}十提示${s.area}中的结束尚未完全接受，放下执着，翻页即将发生。`,
  s=>`逆位${s.cn}侍者提示${s.area}中信息迟来，慢下来反而会让你做出更明智的判断。`,
  s=>`逆位${s.cn}骑士揭示${s.area}中的冲动行事，先停一步，重新评估方向与动机再出发。`,
  s=>`逆位${s.cn}王后提示${s.area}中的控制倾向，此刻需要以最温柔的方式面对自己。`,
  s=>`逆位${s.cn}国王警示${s.area}中权威被过度运用，谦逊与倾听，是此刻最深沉的力量。`,
];
const SUITS=['wands','cups','swords','pentacles'];
const RES=['Ace','II','III','IV','V','VI','VII','VIII','IX','X','Page','Knight','Queen','King'];
const RNS=['权杖','圣杯','宝剑','星币'];
const RANKS_CN=['王牌','二','三','四','五','六','七','八','九','十','侍者','骑士','王后','国王'];
const SUIT_EN_CAP={wands:'Wands',cups:'Cups',swords:'Swords',pentacles:'Pentacles'};

// Build full 78-card DECK
const DECK = [];
MAJOR.forEach((m,i)=>{
  DECK.push({id:i, type:'major', cn:m.cn, en:m.en, num:m.num,
    img: IMG.major(i),
    up:m.up, dw:m.dw });
});
SUITS.forEach((suit,si)=>{
  RES.forEach((rank,ri)=>{
    const suitCN = RNS[si];
    const rankCN = RANKS_CN[ri];
    const cn = `${suitCN}${rankCN}`;
    const en = `${rank} of ${SUIT_EN_CAP[suit]}`;
    const s = SI[suit];
    DECK.push({
      id: 22+si*14+ri, type:'minor', suit, cn, en, num:`${si*14+ri+1}`,
      img: IMG.suit(suit.slice(0,4)==='pent'?'pents':suit.slice(0,4)==='pent'?'pents':suit==='pentacles'?'pents':suit, ri+1),
      up:{ s: RU[ri](s).slice(0,40)+'…', f: RU[ri](s) },
      dw:{ s: RD[ri](s).slice(0,40)+'…', f: RD[ri](s) },
    });
  });
});
// Fix pentacles image path
DECK.forEach(c=>{ if(c.suit==='pentacles') c.img=IMG.suit('pents',parseInt(c.num)-21); });
SUITS.forEach((suit,si)=>{
  for(let ri=0;ri<14;ri++){
    DECK[22+si*14+ri].img = IMG.suit(suit==='pentacles'?'pents':suit, ri+1);
  }
});

/* ════════════════════════════════════════════════════════
   STAR FIELD (bg-canvas)
════════════════════════════════════════════════════════ */
function initStars(){
  // 轻量叠加层：少量彩色闪烁静态星点，浮于银河漩涡之上
  const cvs = document.getElementById('bg-canvas');
  if(!cvs) return;
  function resize(){ cvs.width=window.innerWidth; cvs.height=window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, {passive:true});
  const ctx = cvs.getContext('2d');
  const SCOL = ['rgba(255,215,0,', 'rgba(196,181,253,', 'rgba(248,250,252,', 'rgba(167,139,250,'];
  const N = 70;
  const stars = Array.from({length:N}, ()=>({
    x: Math.random(), y: Math.random(),
    r: Math.random()*1.3+0.3,
    base: Math.random()*0.55+0.15,
    speed: Math.random()*0.6+0.15,
    phase: Math.random()*Math.PI*2,
    col: SCOL[Math.floor(Math.random()*SCOL.length)],
  }));
  function draw(ts){
    ctx.clearRect(0,0,cvs.width,cvs.height);
    const t = ts * 0.001;
    stars.forEach(s=>{
      const a = s.base*(0.35+0.65*Math.abs(Math.sin(t*s.speed+s.phase)));
      ctx.beginPath();
      ctx.arc(s.x*cvs.width, s.y*cvs.height, s.r, 0, Math.PI*2);
      ctx.fillStyle = s.col + a.toFixed(3) + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ════════════════════════════════════════════════════════
   RING STATE
════════════════════════════════════════════════════════ */
let rotY      = 0;       // current ring rotation (degrees)
let velocity  = 0;       // rotation velocity
let rafId     = null;    // animation frame
let isDrag    = false;
let lastX     = 0;
let pressX    = 0, pressY = 0;
let hasDragged= false;
let focusIdx  = 0;       // index of front-facing card
// (long-press state removed — click interaction)
let ringDeck  = [];      // 22 shuffled cards for this session
let selected  = [];      // [{card, slotIdx, reversed}]
const DRAG_THR= 6;       // px movement to cancel press


/* ════════════════════════════════════════════════════════
   DOM REFERENCES
════════════════════════════════════════════════════════ */
let ringWrap, slots, pickCount;

/* ════════════════════════════════════════════════════════
   SCREEN NAVIGATION
════════════════════════════════════════════════════════ */
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* ════════════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  ringWrap  = document.getElementById('ring-wrap');
  pickCount = document.getElementById('pick-count');

  /* ── Fixed buttons ── */
  document.getElementById('btn-reset').addEventListener('click', resetAll);
  document.getElementById('btn-fullscreen').addEventListener('click', toggleFullscreen);
  document.getElementById('btn-camera').addEventListener('click', toggleCamera);
  document.getElementById('cam-close').addEventListener('click', stopCamera);

  /* ── Cover screen → combined question+spread page ── */
  document.getElementById('btn-cover-start').addEventListener('click', () => showScreen('s-question'));

  /* ── Spread selection (now inline on s-question) ── */
  document.querySelectorAll('.spread-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.spread-opt').forEach(o => o.classList.remove('sel'));
      opt.classList.add('sel');
      currentSpread = SPREADS[opt.dataset.spread];
    });
  });

  /* ── Question input ── */
  const qInput  = document.getElementById('q-input');
  const qChars  = document.getElementById('q-chars');
  qInput.addEventListener('input', () => { qChars.textContent = qInput.value.length; });
  document.getElementById('btn-q-begin').addEventListener('click', () => {
    currentQuestion = qInput.value.trim();
    preparePickScreen();

    if(window.ShuffleAnim){
      /* Phase 3 start → show ring behind dissolving overlay */
      ShuffleAnim.start(
        () => showScreen('s-pick'),   // onReady  (Phase 3 begins)
        null                           // onComplete (overlay gone — nothing extra needed)
      );
    } else {
      showScreen('s-pick');
    }
  });

  /* ── Universal back buttons ── */
  document.querySelectorAll('[data-to]').forEach(btn => {
    btn.addEventListener('click', () => showScreen(btn.dataset.to));
  });

  /* ── Init background ── */
  initStars();
  bindPointer();
});

/* ════════════════════════════════════════════════════════
   PICK SCREEN SETUP
════════════════════════════════════════════════════════ */
function preparePickScreen(){
  /* update sidebar labels */
  document.getElementById('pick-spread-name').textContent =
    currentSpread.positions.join(' · ');
  document.getElementById('pick-total').textContent = currentSpread.count;

  /* show question if provided */
  const qEl = document.getElementById('pick-question');
  if(currentQuestion){
    qEl.textContent = '「' + currentQuestion + '」';
    qEl.style.display = 'block';
  } else {
    qEl.style.display = 'none';
  }

  /* (re)build slot elements */
  buildSlots(currentSpread);

  /* reset ring state */
  selected = [];
  pickCount.textContent = '0';
  dealNewRing();
}

function buildSlots(spread){
  const row = document.getElementById('slots-row');
  row.innerHTML = '';
  row.className = spread.count >= 4 ? 'slots-compact' : '';

  spread.positions.forEach((pos, i) => {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.id = `slot-${i}`;
    slot.innerHTML =
      `<div class="slot-label">${pos}</div>`+
      `<div class="slot-frame"><div class="slot-img"></div><span class="slot-rev">逆位</span></div>`+
      `<div class="slot-name"></div>`;
    row.appendChild(slot);
  });

  /* refresh DOM reference used by flyCardToSlot */
  slots = spread.positions.map((_, i) => document.getElementById(`slot-${i}`));
}

/* ════════════════════════════════════════════════════════
   RING BUILD
════════════════════════════════════════════════════════ */
function shuffle(arr){
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){
    const j=Math.random()*i+1|0;
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function dealNewRing(){
  if(rafId){ cancelAnimationFrame(rafId); rafId = null; }   // cancel any snap/inertia
  ringDeck = shuffle(DECK).slice(0, CFG.count).map(c=>({
    ...c, reversed: Math.random()<0.3
  }));
  buildRingDOM();
  rotY=0; velocity=0; focusIdx=0;
  updateRing();
}

function buildRingDOM(){
  ringWrap.innerHTML='';
  const step = 360 / CFG.count;
  ringDeck.forEach((card,i)=>{
    const el = document.createElement('div');
    el.className='rc';
    el.dataset.i = i;

    const inner = document.createElement('div');
    inner.className='rc-in';

    const back = document.createElement('div');
    back.className='rc-back';
    const bImg = document.createElement('div');
    bImg.className='back-img';
    bImg.style.backgroundImage=`url('${BACK_URLS[i % BACK_URLS.length]}')`;
    back.appendChild(bImg);

    const front = document.createElement('div');
    front.className='rc-front';
    front.style.backgroundImage=`url('${card.img}')`;
    if(card.reversed) front.style.transform='rotateY(180deg) rotate(180deg)';

    inner.append(back, front);
    el.appendChild(inner);

    const angle = i * step;
    el.style.transform=`rotateY(${angle}deg) translateZ(${CFG.radius}px)`;
    el.dataset.angle = angle;

    /* ── Hover: float card + breathing glow ── */
    el.addEventListener('mouseenter', () => {
      if(!isDrag) el.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      el.classList.remove('hovered');
    });

    ringWrap.appendChild(el);
  });
}

/* ════════════════════════════════════════════════════════
   RING UPDATE / FOCUS
════════════════════════════════════════════════════════ */
function updateRing(){
  ringWrap.style.transform=`rotateX(${CFG.tiltX}deg) rotateY(${rotY}deg)`;
  updateFocus();
}

function updateFocus(){
  const step = 360 / CFG.count;
  const newFocus = ((-Math.round(rotY/step)) % CFG.count + CFG.count) % CFG.count;
  const cards = ringWrap.querySelectorAll('.rc');

  cards.forEach((el,i)=>{
    const dist = Math.min(
      Math.abs(i - newFocus),
      CFG.count - Math.abs(i - newFocus)
    );
    const isFocus = dist===0;
    el.classList.toggle('focused', isFocus);

    // World angle → cos factor: 1=front centre, -1=back centre
    const angle = parseFloat(el.dataset.angle);
    const worldAngle = ((angle + rotY) % 360 + 360) % 360;
    const cosA = Math.cos(worldAngle * Math.PI / 180);

    // Opacity: front full, sides bright, only the very back truly dims
    const opacity = isFocus ? 1.0 : Math.max(0.38, 0.38 + (cosA + 1) / 2 * 0.56);
    el.style.opacity = opacity;

    // Depth-of-field blur: only deep back half, very gentle
    const blurPx = cosA < -0.65 ? 1.2 : 0;
    const backImg = el.querySelector('.back-img');
    if(backImg) backImg.style.filter = blurPx > 0 ? `blur(${blurPx}px)` : '';

    const scale = isFocus ? 1.13 : 1.0;
    el.style.transform = `rotateY(${angle}deg) translateZ(${CFG.radius}px) scale(${scale})`;
  });
  focusIdx = newFocus;
}

/* ════════════════════════════════════════════════════════
   INERTIA + SNAP
════════════════════════════════════════════════════════ */
function startInertia(){
  if(rafId) cancelAnimationFrame(rafId);
  function tick(){
    velocity *= CFG.inertia;
    rotY += velocity;
    updateRing();
    if(Math.abs(velocity) > 0.15){
      rafId = requestAnimationFrame(tick);
    } else {
      snapToNearest();
    }
  }
  rafId = requestAnimationFrame(tick);
}

function snapToNearest(){
  const step = 360 / CFG.count;
  const target = Math.round(rotY / step) * step;
  if(rafId) cancelAnimationFrame(rafId);
  function lerp(){
    rotY += (target - rotY) * 0.10;
    updateRing();
    if(Math.abs(target - rotY) > 0.05){
      rafId = requestAnimationFrame(lerp);
    } else {
      rotY = target;
      velocity = 0;   // allow auto-spin to resume after snap
      updateRing();
    }
  }
  rafId = requestAnimationFrame(lerp);
}

/* ════════════════════════════════════════════════════════
   POINTER EVENTS (mouse + touch)
════════════════════════════════════════════════════════ */
function bindPointer(){
  const scene = document.getElementById('ring-scene');
  scene.addEventListener('mousedown',  onDown,  {passive:false});
  scene.addEventListener('touchstart', onDown,  {passive:false});
  scene.addEventListener('wheel',      onWheel, {passive:false});
  window.addEventListener('mousemove', onMove,  {passive:false});
  window.addEventListener('touchmove', onMove,  {passive:false});
  window.addEventListener('mouseup',   onUp);
  window.addEventListener('touchend',  onUp);
  window.addEventListener('touchcancel',onUp);
}

function onWheel(e){
  e.preventDefault();
  // Use horizontal axis if larger (two-finger horizontal swipe), else vertical scroll
  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  velocity += delta * 0.04;
  if(rafId) cancelAnimationFrame(rafId);
  startInertia();
}

function px(e){ return e.touches ? e.touches[0].clientX : e.clientX; }
function py(e){ return e.touches ? e.touches[0].clientY : e.clientY; }

function onDown(e){
  e.preventDefault();
  isDrag=false; hasDragged=false;
  lastX = pressX = px(e); pressY = py(e);
  if(rafId){ cancelAnimationFrame(rafId); rafId=null; }
  velocity=0;
}

function onMove(e){
  if(!e.buttons && !e.touches) return;
  const dx = px(e) - lastX;
  const tdx= px(e) - pressX;
  const tdy= py(e) - pressY;

  if(!hasDragged && Math.hypot(tdx,tdy) > DRAG_THR){
    hasDragged=true;
    isDrag=true;
  }
  if(isDrag){
    velocity = dx * CFG.sens;
    rotY += velocity;
    updateRing();
  }
  lastX = px(e);
}

function onUp(){
  if(isDrag){
    isDrag=false;
    startInertia();
  } else if(!hasDragged){
    completePick();
  }
}

function completePick(){
  if(selected.length >= currentSpread.count) return;
  const slotIdx = selected.length;
  const card = ringDeck[focusIdx];
  const focusEl = ringWrap.querySelectorAll('.rc')[focusIdx];
  if(!focusEl || focusEl.dataset.picked) return;
  focusEl.dataset.picked='1';
  focusEl.classList.add('selecting');
  setTimeout(()=> flyCardToSlot(focusEl, card, slotIdx), 320);
}

/* ════════════════════════════════════════════════════════
   CARD FLY ANIMATION → SLOT
════════════════════════════════════════════════════════ */
function flyCardToSlot(cardEl, card, slotIdx){
  const slot      = slots[slotIdx];
  const slotFrame = slot.querySelector('.slot-frame');

  // Screen positions
  const fromRect = cardEl.getBoundingClientRect();
  const toRect   = slotFrame.getBoundingClientRect();

  // Hide original
  cardEl.style.visibility='hidden';

  // Create flying clone
  const fly = document.createElement('div');
  fly.className='flying-card';
  fly.style.left   = fromRect.left + 'px';
  fly.style.top    = fromRect.top  + 'px';
  fly.style.width  = fromRect.width + 'px';
  fly.style.height = fromRect.height + 'px';
  fly.style.backgroundImage = `url('${card.img}')`;
  if(card.reversed) fly.style.transform='rotate(180deg)';
  document.body.appendChild(fly);

  // Animate to slot (double rAF ensures initial paint)
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    fly.style.transition='left .72s cubic-bezier(.4,0,.2,1),top .72s cubic-bezier(.4,0,.2,1),width .72s cubic-bezier(.4,0,.2,1),height .72s cubic-bezier(.4,0,.2,1),box-shadow .72s';
    fly.style.left   = toRect.left + 'px';
    fly.style.top    = toRect.top  + 'px';
    fly.style.width  = toRect.width + 'px';
    fly.style.height = toRect.height + 'px';
    fly.style.boxShadow='0 0 60px rgba(212,175,55,.55)';
    if(card.reversed) fly.style.transform='rotate(180deg) scale(1)';
  }));

  fly.addEventListener('transitionend', ()=>{
    fly.remove();
    // Fill slot
    const sImg  = slot.querySelector('.slot-img');
    const sName = slot.querySelector('.slot-name');
    sImg.style.backgroundImage = `url('${card.img}')`;
    sName.textContent = card.cn;
    slot.classList.add('filled');
    if(card.reversed) slot.classList.add('rev');

    // Track selection
    selected.push({card, slotIdx, reversed:card.reversed});
    pickCount.textContent = selected.length;

    // All cards selected → reading
    if(selected.length === currentSpread.count){
      setTimeout(goToReading, 900);
    }
  }, {once:true});
}

/* ════════════════════════════════════════════════════════
   READING PAGE
════════════════════════════════════════════════════════ */
function goToReading(){
  buildReadingPage();
  showScreen('s-reading');
  document.getElementById('rv-inner').scrollTop = 0;
}

function buildReadingPage(){
  const headerEl   = document.getElementById('rv-header');
  const cardsRow   = document.getElementById('rv-cards-row');
  const readingsEl = document.getElementById('rv-readings');
  const overallEl  = document.getElementById('rv-overall');
  const pos        = currentSpread.positions;

  headerEl.innerHTML = '';
  cardsRow.innerHTML = '';
  readingsEl.innerHTML = '';
  overallEl.innerHTML = '';

  /* ── Reading title + question ── */
  const titleEl = el('div','rv-reading-title', currentSpread.title);
  headerEl.appendChild(titleEl);
  if(currentQuestion){
    headerEl.appendChild(el('div','rv-reading-q',`「${currentQuestion}」`));
  }

  /* ── Cards row + reading blocks ── */
  selected.forEach(({card,reversed},i)=>{
    const block = document.createElement('div');
    block.className='rv-card-block';

    const frame = document.createElement('div');
    frame.className='rv-card-frame'+(reversed?' rev':'');
    frame.style.backgroundImage=`url('${card.img}')`;

    block.append(el('div','rv-pos',pos[i]),frame,el('div','rv-name',card.cn));
    if(reversed) block.appendChild(el('div','rv-rev-tag','逆位'));
    cardsRow.appendChild(block);

    const rb = document.createElement('div');
    rb.className='rv-block';
    rb.appendChild(el('div','rv-block-pos',`✦ ${pos[i]} · ${reversed?'逆位':'正位'}`));
    rb.appendChild(el('div','rv-block-name',`${card.cn} · ${card.en}`));
    rb.appendChild(el('div','rv-block-text',reversed?card.dw.f:card.up.f));
    readingsEl.appendChild(rb);
  });

  /* ── Overall reading ── */
  overallEl.innerHTML =
    `<div class="rv-overall-ttl">✦ 牌阵综合解读 ✦</div>`+
    `<div class="rv-overall-txt rv-ai-loading"><span class="rv-ai-hint">宇宙正在感应……</span></div>`;

  const txtEl = overallEl.querySelector('.rv-overall-txt');
  streamAIReading(txtEl).catch(() => {
    txtEl.classList.remove('rv-ai-loading');
    txtEl.textContent = buildOverall();
  });
}

function el(tag,cls,txt){
  const e = document.createElement(tag);
  e.className = cls;
  if(txt !== undefined) e.textContent = txt;
  return e;
}

/* ════════════════════════════════════════════════════════
   AI STREAMING READING
════════════════════════════════════════════════════════ */
async function streamAIReading(targetEl) {
  const cards = selected.map(({ card, reversed }, i) => ({
    cn:      card.cn,
    en:      card.en,
    reversed,
    pos:     currentSpread.positions[i],
    meaning: reversed ? card.dw.f : card.up.f,   // 完整牌义文本
    keywords: reversed
      ? (card.dw.s || card.up.s)
      : card.up.s,                                 // 关键词摘要
  }));

  const res = await fetch('/api/reading', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question:   currentQuestion || '（开放式求问，无特定问题）',
      cards,
      spreadName: currentSpread.name,
      positions:  currentSpread.positions,
    }),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  // Clear loading state and prepare for streaming text
  targetEl.classList.remove('rv-ai-loading');
  targetEl.textContent = '';

  // Append blinking cursor
  const cursor = document.createElement('span');
  cursor.className = 'ai-type-cursor';
  targetEl.appendChild(cursor);

  const reader  = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    cursor.insertAdjacentText('beforebegin', chunk);
  }

  cursor.remove();
}

function buildOverall(){
  const s = id => {
    const {card,reversed} = selected[id];
    return { name:card.cn, rev:reversed, short:reversed?card.dw.s:card.up.s };
  };

  if(currentSpread.id === 'single'){
    const {name,rev,short} = s(0);
    return `在此刻，${name}${rev?'（逆位）':''}为你传递了一个核心信息：${short}。`+
           `\n\n这张牌如同一面镜子，映照出你内心深处已知的答案。带着这份觉察，重新面对你的问题——`+
           `答案，往往早已存在于你的心中。`;
  }

  if(currentSpread.id === 'three'){
    const [p,c,f] = [s(0),s(1),s(2)];
    return `过去，${p.name}${p.rev?'（逆位）':''}提示你：${p.short}。正是这段经历，塑造了你此刻的处境。\n\n`+
           `在当下，${c.name}${c.rev?'（逆位）':''}的能量环绕着你：${c.short}。这是你现在最需要觉察与接纳的核心课题。\n\n`+
           `而关于未来，${f.name}${f.rev?'（逆位）':''}带来的信息是：${f.short}。不必将其视为命运的判决，而是宇宙对你温柔的提醒——你始终有选择。`;
  }

  if(currentSpread.id === 'five'){
    const [p,c,f,h,a] = [s(0),s(1),s(2),s(3),s(4)];
    return `从过去的${p.name}（${p.short}）到当下的${c.name}（${c.short}），你的故事正沿着这条脉络展开。\n\n`+
           `向前看，${f.name}预示着：${f.short}。但在表面之下，${h.name}所揭示的潜在影响不容忽视——${h.short}。\n\n`+
           `最终，命运借${a.name}向你传递行动的方向：${a.short}。`+
           `记住，牌阵是一面镜子，而非铁律——你的选择，永远是故事最后的主角。`;
  }

  return '';
}

/* ════════════════════════════════════════════════════════
   RESET
════════════════════════════════════════════════════════ */
function resetAll(){
  selected = [];
  currentQuestion = '';
  document.getElementById('q-input').value = '';
  document.getElementById('q-chars').textContent = '0';
  // Reset spread to default (three)
  currentSpread = SPREADS.three;
  document.querySelectorAll('.spread-opt').forEach(o => o.classList.remove('sel'));
  const defaultOpt = document.querySelector('[data-spread="three"]');
  if(defaultOpt) defaultOpt.classList.add('sel');
  showScreen('s-cover');
}

/* ════════════════════════════════════════════════════════
   FULLSCREEN
════════════════════════════════════════════════════════ */
function toggleFullscreen(){
  if(!document.fullscreenElement){
    document.documentElement.requestFullscreen().catch(()=>{});
  } else {
    document.exitFullscreen().catch(()=>{});
  }
}

/* ════════════════════════════════════════════════════════
   GESTURE CAMERA CONTROL  (MediaPipe Hands — lazy CDN)
   ─────────────────────────────────────────────────────
   Gestures:
     ↔  Wrist sweeps left / right  → rotate the ring
     👌  Pinch (thumb+index <7%)   → hold ~0.9 s → select card
════════════════════════════════════════════════════════ */
const CAM_W = 240, CAM_H = 180;
const CAM_SENS = 30;        // px-like scale for wrist-Δx → velocity
const PINCH_THRESH = 0.068; // normalised thumb-index distance
const PINCH_FILL_RATE = 0.048; // progress per frame at ~30fps → ~0.9 s to fill
const PINCH_DRAIN_RATE= 0.06;

const HAND_BONES = [
  [0,1],[1,2],[2,3],[3,4],
  [0,5],[5,6],[6,7],[7,8],
  [0,9],[9,10],[10,11],[11,12],
  [0,13],[13,14],[14,15],[15,16],
  [0,17],[17,18],[18,19],[19,20],
  [5,9],[9,13],[13,17]
];

let camActive      = false;
let mpHandsInst    = null;
let camInstance    = null;
let prevPalmX      = null;
let pinchProgress  = 0;
let camPickCooldown= 0;   // frames to ignore pinch after a pick

/* ── script loader (no-op if already injected) ─────── */
function loadScript(src, cb){
  if(document.querySelector(`script[src="${src}"]`)){ cb(); return; }
  const s = document.createElement('script');
  s.src = src;
  s.onload = cb;
  s.onerror = () => {
    setCamLabel('⚠ 库加载失败，请检查网络');
    document.getElementById('btn-camera').classList.remove('cam-on');
    camActive = false;
  };
  document.head.appendChild(s);
}

/* ── button toggle ──────────────────────────────────── */
function toggleCamera(){
  if(camActive){ stopCamera(); return; }
  document.getElementById('cam-overlay').classList.add('visible');
  setCamLabel('正在加载 AI 模型…');

  loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/hands.js', ()=>{
    loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils@0.3.1675466862/camera_utils.js', ()=>{
      initGestureControl();
    });
  });
}

/* ── initialise MediaPipe + Camera util ─────────────── */
function initGestureControl(){
  const videoEl  = document.getElementById('cam-video');
  const canvasEl = document.getElementById('cam-canvas');
  const ctx      = canvasEl.getContext('2d');
  canvasEl.width = CAM_W; canvasEl.height = CAM_H;

  /* build Hands instance */
  mpHandsInst = new Hands({   // eslint-disable-line no-undef
    locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${f}`
  });
  mpHandsInst.setOptions({
    maxNumHands: 1,
    modelComplexity: 0,
    minDetectionConfidence: 0.65,
    minTrackingConfidence : 0.50
  });
  mpHandsInst.onResults(results => handleGesture(results, ctx));

  /* Camera utility feeds frames to Hands */
  camInstance = new Camera(videoEl, {  // eslint-disable-line no-undef
    onFrame: async () => {
      if(mpHandsInst) await mpHandsInst.send({ image: videoEl });
    },
    width: CAM_W, height: CAM_H
  });

  camInstance.start()
    .then(()=>{
      camActive = true;
      document.getElementById('btn-camera').classList.add('cam-on');
      document.getElementById('cam-status-dot').classList.add('live');
      setCamLabel('请将手放在摄像头前');
    })
    .catch(err => {
      console.warn('[CAM]', err);
      const name = (err && err.name) || String(err);
      let msg = '⚠ 摄像头访问失败';
      if(name === 'NotAllowedError' || name.includes('Permission')){
        msg = '⚠ 权限被拒绝 — 请点击地址栏左侧🔒图标 → 摄像头 → 允许，然后刷新页面';
      } else if(name === 'NotFoundError'){
        msg = '⚠ 未检测到摄像头设备';
      } else if(name === 'NotReadableError'){
        msg = '⚠ 摄像头被其他应用占用，请关闭其他视频软件后重试';
      }
      setCamLabel(msg);
      /* 让提示可读，延迟 4 秒再关闭浮层 */
      setTimeout(stopCamera, 4000);
    });
}

/* ── stop + cleanup ─────────────────────────────────── */
function stopCamera(){
  if(camInstance){ camInstance.stop(); camInstance = null; }
  if(mpHandsInst){ mpHandsInst.close(); mpHandsInst = null; }
  camActive = false;
  prevPalmX = null;
  pinchProgress = 0;
  updatePinchRing(0);
  document.getElementById('cam-overlay').classList.remove('visible');
  document.getElementById('btn-camera').classList.remove('cam-on');
  document.getElementById('cam-status-dot').classList.remove('live');
}

/* ── per-frame gesture handler ───────────────────────── */
function handleGesture(results, ctx){
  const W = CAM_W, H = CAM_H;

  /* draw mirrored video frame */
  ctx.save();
  ctx.translate(W, 0); ctx.scale(-1, 1);
  ctx.drawImage(results.image, 0, 0, W, H);
  ctx.restore();

  /* cooldown tick */
  if(camPickCooldown > 0) camPickCooldown--;

  if(!results.multiHandLandmarks?.length){
    /* no hand → drain pinch */
    prevPalmX = null;
    pinchProgress = Math.max(0, pinchProgress - PINCH_DRAIN_RATE);
    updatePinchRing(pinchProgress);
    setCamLabel('请将手放在摄像头前');
    return;
  }

  const lm = results.multiHandLandmarks[0];

  /* draw skeleton (also mirrored so it aligns with the flipped video) */
  ctx.save();
  ctx.translate(W, 0); ctx.scale(-1, 1);
  drawHandBones(ctx, lm, W, H);
  ctx.restore();

  /* mirror wrist x: 0 = screen-left, 1 = screen-right */
  const palmX = 1 - lm[0].x;

  /* ── pinch detection ──────────────────────────────── */
  const pinchDist = Math.hypot(lm[4].x - lm[8].x, lm[4].y - lm[8].y);
  const pinching  = pinchDist < PINCH_THRESH;

  if(pinching){
    pinchProgress = Math.min(1, pinchProgress + PINCH_FILL_RATE);
    const pct = Math.round(pinchProgress * 100);
    setCamLabel(`👌 捏合选牌 ${pct}%`);
    updatePinchRing(pinchProgress);

    if(pinchProgress >= 1 && camPickCooldown === 0){
      completePick();
      pinchProgress  = 0;
      camPickCooldown = 45;  // ~1.5 s at 30fps
    }
    prevPalmX = palmX; // update position so swipe doesn't glitch after pinch
    return;
  }

  /* ── swipe → ring rotation ────────────────────────── */
  pinchProgress = Math.max(0, pinchProgress - PINCH_DRAIN_RATE);
  updatePinchRing(pinchProgress);

  if(prevPalmX !== null){
    const dx = palmX - prevPalmX;
    if(Math.abs(dx) > 0.003){
      /* cancel any current RAF so our velocity takes effect */
      if(rafId){ cancelAnimationFrame(rafId); rafId = null; }
      velocity = dx * CAM_SENS;
      rotY += velocity;
      updateRing();
      startInertia();
    }
  }
  prevPalmX = palmX;

  const spd = Math.abs(velocity);
  setCamLabel(spd > 0.5 ? (velocity > 0 ? '← 旋转' : '→ 旋转') : '✋ 就绪');
}

/* ── draw hand skeleton on canvas ────────────────────── */
function drawHandBones(ctx, lm, W, H){
  ctx.strokeStyle = 'rgba(212,145,42,.85)';
  ctx.lineWidth   = 2;
  for(const [a,b] of HAND_BONES){
    ctx.beginPath();
    ctx.moveTo(lm[a].x * W, lm[a].y * H);
    ctx.lineTo(lm[b].x * W, lm[b].y * H);
    ctx.stroke();
  }
  /* highlight wrist (0), thumb tip (4), index tip (8) */
  const pts = [[0,'#d4912a',7],[4,'rgba(255,220,80,.95)',5],[8,'rgba(255,220,80,.95)',5]];
  for(const [i, color, r] of pts){
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(lm[i].x * W, lm[i].y * H, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ── pinch-progress arc drawn on the focused card ─────── */
function updatePinchRing(progress){
  const cards = ringWrap ? ringWrap.querySelectorAll('.rc') : null;
  if(!cards) return;
  const el = cards[focusIdx];
  if(!el) return;

  let cvs = el.querySelector('.pinch-cvs');

  if(progress < 0.02){
    if(cvs) cvs.style.opacity = '0';
    return;
  }

  if(!cvs){
    cvs = document.createElement('canvas');
    cvs.className = 'pinch-cvs';
    const pw = el.offsetWidth  + 60;
    const ph = el.offsetHeight + 60;
    cvs.width  = pw;
    cvs.height = ph;
    el.appendChild(cvs);
  }
  cvs.style.opacity = '1';

  const c  = cvs.getContext('2d');
  const cx = cvs.width  / 2;
  const cy = cvs.height / 2;
  const rx = cx * 0.90;
  const ry = cy * 0.90;

  c.clearRect(0, 0, cvs.width, cvs.height);

  /* background track */
  c.strokeStyle = 'rgba(212,145,42,.15)';
  c.lineWidth   = 3.5;
  c.beginPath();
  c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  c.stroke();

  /* filled arc */
  const alpha = 0.35 + progress * 0.60;
  c.strokeStyle = `rgba(255,200,70,${alpha.toFixed(2)})`;
  c.lineWidth   = 3.5;
  c.lineCap     = 'round';
  c.beginPath();
  c.ellipse(cx, cy, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
  c.stroke();
}

/* ── tiny UI helper ──────────────────────────────────── */
function setCamLabel(txt){
  const el = document.getElementById('cam-label');
  if(el) el.textContent = txt;
}
