// ══════════════════════════════════════
// STARS
// ══════════════════════════════════════
const cvs=document.getElementById('starCanvas');
const ctx=cvs.getContext('2d');
let W,H,stars=[];
function initStars(){
  W=cvs.width=innerWidth; H=cvs.height=innerHeight;
  stars=Array.from({length:280},()=>({
    x:Math.random()*W,y:Math.random()*H,
    r:Math.random()*1.5+.2,
    a:Math.random(),da:(Math.random()-.5)*.007,
    vy:Math.random()*.13+.03,
    gold:Math.random()>.8
  }));
}
function drawStars(){
  ctx.clearRect(0,0,W,H);
  stars.forEach(s=>{
    s.a=Math.max(.07,Math.min(1,s.a+s.da));
    if(s.a<=.07||s.a>=1)s.da*=-1;
    s.y-=s.vy; if(s.y<0){s.y=H;s.x=Math.random()*W}
    ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle=s.gold?`rgba(200,150,12,${s.a})`:`rgba(200,160,255,${s.a})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
initStars();drawStars();
window.addEventListener('resize',initStars);

// ══════════════════════════════════════
// SVG CARD BACK
// ══════════════════════════════════════
function makeBackSVG(){
  const rays=Array.from({length:16},(_,i)=>{
    const a=i*22.5*Math.PI/180;
    const x1=100+48*Math.sin(a),y1=160+48*Math.cos(a);
    const x2=100+65*Math.sin(a),y2=160+65*Math.cos(a);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#c8960c" stroke-width="1"/>`;
  }).join('');
  const sRays=Array.from({length:8},(_,i)=>{
    const a=(i*45+22.5)*Math.PI/180;
    const x1=100+65*Math.sin(a),y1=160+65*Math.cos(a);
    const x2=100+74*Math.sin(a),y2=160+74*Math.cos(a);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#c8960c" stroke-width=".5"/>`;
  }).join('');
  const corners=`
    <path d="M8,48 Q8,8 48,8" fill="none" stroke="#c8960c" stroke-width="1.3"/>
    <path d="M8,38 Q8,14 30,8" fill="none" stroke="#c8960c" stroke-width=".5"/>
    <circle cx="17" cy="17" r="2.5" fill="#c8960c"/>
    <circle cx="27" cy="10" r="1.2" fill="#c8960c"/>
    <circle cx="10" cy="28" r="1.2" fill="#c8960c"/>
    <path d="M192,48 Q192,8 152,8" fill="none" stroke="#c8960c" stroke-width="1.3"/>
    <path d="M192,38 Q192,14 170,8" fill="none" stroke="#c8960c" stroke-width=".5"/>
    <circle cx="183" cy="17" r="2.5" fill="#c8960c"/>
    <circle cx="173" cy="10" r="1.2" fill="#c8960c"/>
    <circle cx="190" cy="28" r="1.2" fill="#c8960c"/>
    <path d="M8,272 Q8,312 48,312" fill="none" stroke="#c8960c" stroke-width="1.3"/>
    <path d="M8,282 Q8,306 30,312" fill="none" stroke="#c8960c" stroke-width=".5"/>
    <circle cx="17" cy="303" r="2.5" fill="#c8960c"/>
    <circle cx="27" cy="310" r="1.2" fill="#c8960c"/>
    <circle cx="10" cy="292" r="1.2" fill="#c8960c"/>
    <path d="M192,272 Q192,312 152,312" fill="none" stroke="#c8960c" stroke-width="1.3"/>
    <path d="M192,282 Q192,306 170,312" fill="none" stroke="#c8960c" stroke-width=".5"/>
    <circle cx="183" cy="303" r="2.5" fill="#c8960c"/>
    <circle cx="173" cy="310" r="1.2" fill="#c8960c"/>
    <circle cx="190" cy="292" r="1.2" fill="#c8960c"/>`;
  const dots=[[50,58],[152,58],[30,160],[172,160],[50,268],[152,268],[100,28],[100,292]]
    .map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#c8960c" opacity=".65"/>`).join('');
  const decos=`
    <path d="M95,40 a10,10 0 1,1 10,0" fill="none" stroke="#c8960c" stroke-width=".9"/>
    <circle cx="100" cy="36" r="2" fill="#c8960c"/>
    <path d="M95,280 a10,10 0 0,0 10,0" fill="none" stroke="#c8960c" stroke-width=".9"/>
    <circle cx="100" cy="284" r="2" fill="#c8960c"/>
    <polygon points="14,160 21,154 28,160 21,166" fill="none" stroke="#c8960c" stroke-width=".8"/>
    <polygon points="172,160 179,154 186,160 179,166" fill="none" stroke="#c8960c" stroke-width=".8"/>`;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320">
    <defs>
      <radialGradient id="rbg" cx="50%" cy="55%" r="55%">
        <stop offset="0%" stop-color="#180a00"/>
        <stop offset="100%" stop-color="#030003"/>
      </radialGradient>
    </defs>
    <rect width="200" height="320" rx="12" fill="url(#rbg)"/>
    <rect x="5" y="5" width="190" height="310" rx="9" fill="none" stroke="#c8960c" stroke-width="2"/>
    <rect x="11" y="11" width="178" height="298" rx="6" fill="none" stroke="#c8960c" stroke-width=".6"/>
    ${corners}${dots}${decos}${rays}${sRays}
    <circle cx="100" cy="160" r="47" fill="#0a0300" stroke="#c8960c" stroke-width="1.7"/>
    <circle cx="100" cy="160" r="37" fill="none" stroke="#c8960c" stroke-width=".5" stroke-dasharray="2,3"/>
    <path d="M76,160 Q100,141 124,160 Q100,179 76,160 Z" fill="#0a0300" stroke="#c8960c" stroke-width="1.5"/>
    <circle cx="100" cy="160" r="9.5" fill="#c8960c"/>
    <circle cx="100" cy="160" r="5.5" fill="#0a0300"/>
    <circle cx="100" cy="160" r="2.5" fill="#c8960c"/>
    <circle cx="97" cy="157" r="1" fill="rgba(255,220,100,.55)"/>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const BACK_URL=makeBackSVG();

// ══════════════════════════════════════
// LOCAL IMAGE PATHS (JD H5 规范: 本地资源 ./ 前缀)
// 所有牌面图片已本地化，无需外部 CDN
// ══════════════════════════════════════
function pw(url){
  // Extract filename and map to local path
  const file = url.split('/').pop(); // e.g. "RWS_Tarot_00_Fool.jpg"
  const LOCAL = {
    // Major Arcana
    'RWS_Tarot_00_Fool.jpg':          './images/cards/major-00.jpg',
    'RWS_Tarot_01_Magician.jpg':      './images/cards/major-01.jpg',
    'RWS_Tarot_02_High_Priestess.jpg':'./images/cards/major-02.jpg',
    'RWS_Tarot_03_Empress.jpg':       './images/cards/major-03.jpg',
    'RWS_Tarot_04_Emperor.jpg':       './images/cards/major-04.jpg',
    'RWS_Tarot_05_Hierophant.jpg':    './images/cards/major-05.jpg',
    'TheLovers.jpg':                  './images/cards/major-06.jpg',
    'RWS_Tarot_07_Chariot.jpg':       './images/cards/major-07.jpg',
    'RWS_Tarot_08_Strength.jpg':      './images/cards/major-08.jpg',
    'RWS_Tarot_09_Hermit.jpg':        './images/cards/major-09.jpg',
    'RWS_Tarot_10_Wheel_of_Fortune.jpg':'./images/cards/major-10.jpg',
    'RWS_Tarot_11_Justice.jpg':       './images/cards/major-11.jpg',
    'RWS_Tarot_12_Hanged_Man.jpg':    './images/cards/major-12.jpg',
    'RWS_Tarot_13_Death.jpg':         './images/cards/major-13.jpg',
    'RWS_Tarot_14_Temperance.jpg':    './images/cards/major-14.jpg',
    'RWS_Tarot_15_Devil.jpg':         './images/cards/major-15.jpg',
    'RWS_Tarot_16_Tower.jpg':         './images/cards/major-16.jpg',
    'RWS_Tarot_17_Star.jpg':          './images/cards/major-17.jpg',
    'RWS_Tarot_18_Moon.jpg':          './images/cards/major-18.jpg',
    'RWS_Tarot_19_Sun.jpg':           './images/cards/major-19.jpg',
    'RWS_Tarot_20_Judgement.jpg':     './images/cards/major-20.jpg',
    'RWS_Tarot_21_World.jpg':         './images/cards/major-21.jpg',
    // Minor Arcana — Wands
    'Wands01.jpg':'./images/cards/wands-01.jpg','Wands02.jpg':'./images/cards/wands-02.jpg',
    'Wands03.jpg':'./images/cards/wands-03.jpg','Wands04.jpg':'./images/cards/wands-04.jpg',
    'Wands05.jpg':'./images/cards/wands-05.jpg','Wands06.jpg':'./images/cards/wands-06.jpg',
    'Wands07.jpg':'./images/cards/wands-07.jpg','Wands08.jpg':'./images/cards/wands-08.jpg',
    'Wands09.jpg':'./images/cards/wands-09.jpg','Wands10.jpg':'./images/cards/wands-10.jpg',
    'Wands11.jpg':'./images/cards/wands-11.jpg','Wands12.jpg':'./images/cards/wands-12.jpg',
    'Wands13.jpg':'./images/cards/wands-13.jpg','Wands14.jpg':'./images/cards/wands-14.jpg',
    // Minor Arcana — Cups
    'Cups01.jpg':'./images/cards/cups-01.jpg','Cups02.jpg':'./images/cards/cups-02.jpg',
    'Cups03.jpg':'./images/cards/cups-03.jpg','Cups04.jpg':'./images/cards/cups-04.jpg',
    'Cups05.jpg':'./images/cards/cups-05.jpg','Cups06.jpg':'./images/cards/cups-06.jpg',
    'Cups07.jpg':'./images/cards/cups-07.jpg','Cups08.jpg':'./images/cards/cups-08.jpg',
    'Cups09.jpg':'./images/cards/cups-09.jpg','Cups10.jpg':'./images/cards/cups-10.jpg',
    'Cups11.jpg':'./images/cards/cups-11.jpg','Cups12.jpg':'./images/cards/cups-12.jpg',
    'Cups13.jpg':'./images/cards/cups-13.jpg','Cups14.jpg':'./images/cards/cups-14.jpg',
    // Minor Arcana — Swords
    'Swords01.jpg':'./images/cards/swords-01.jpg','Swords02.jpg':'./images/cards/swords-02.jpg',
    'Swords03.jpg':'./images/cards/swords-03.jpg','Swords04.jpg':'./images/cards/swords-04.jpg',
    'Swords05.jpg':'./images/cards/swords-05.jpg','Swords06.jpg':'./images/cards/swords-06.jpg',
    'Swords07.jpg':'./images/cards/swords-07.jpg','Swords08.jpg':'./images/cards/swords-08.jpg',
    'Swords09.jpg':'./images/cards/swords-09.jpg','Swords10.jpg':'./images/cards/swords-10.jpg',
    'Swords11.jpg':'./images/cards/swords-11.jpg','Swords12.jpg':'./images/cards/swords-12.jpg',
    'Swords13.jpg':'./images/cards/swords-13.jpg','Swords14.jpg':'./images/cards/swords-14.jpg',
    // Minor Arcana — Pentacles
    'Pents01.jpg':'./images/cards/pents-01.jpg','Pents02.jpg':'./images/cards/pents-02.jpg',
    'Pents03.jpg':'./images/cards/pents-03.jpg','Pents04.jpg':'./images/cards/pents-04.jpg',
    'Pents05.jpg':'./images/cards/pents-05.jpg','Pents06.jpg':'./images/cards/pents-06.jpg',
    'Pents07.jpg':'./images/cards/pents-07.jpg','Pents08.jpg':'./images/cards/pents-08.jpg',
    'Pents09.jpg':'./images/cards/pents-09.jpg','Pents10.jpg':'./images/cards/pents-10.jpg',
    'Pents11.jpg':'./images/cards/pents-11.jpg','Pents12.jpg':'./images/cards/pents-12.jpg',
    'Pents13.jpg':'./images/cards/pents-13.jpg','Pents14.jpg':'./images/cards/pents-14.jpg',
  };
  return LOCAL[file] || url; // fallback to remote if somehow missed
}

// ══════════════════════════════════════
// MINOR ARCANA SVG
// ══════════════════════════════════════
// ── All 56 minor arcana Rider-Waite images (Wikimedia Commons, public domain)
const MINOR_IMGS={
  wands:[
    pw('https://upload.wikimedia.org/wikipedia/commons/1/11/Wands01.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/0/0f/Wands02.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/f/ff/Wands03.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/a/a4/Wands04.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/9/9d/Wands05.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/3/3b/Wands06.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/e/e4/Wands07.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/6/6b/Wands08.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/e/e7/Wands09.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/0/0b/Wands10.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/6/6a/Wands11.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/1/16/Wands12.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/0/0d/Wands13.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/c/ce/Wands14.jpg'),
  ],
  cups:[
    pw('https://upload.wikimedia.org/wikipedia/commons/3/36/Cups01.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/f/f8/Cups02.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/7/7a/Cups03.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/3/35/Cups04.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/d/d7/Cups05.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/1/17/Cups06.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/a/ae/Cups07.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/6/60/Cups08.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/2/24/Cups09.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/8/84/Cups10.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/a/ad/Cups11.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/f/fa/Cups12.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/6/62/Cups13.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/0/04/Cups14.jpg'),
  ],
  swords:[
    pw('https://upload.wikimedia.org/wikipedia/commons/1/1a/Swords01.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/9/9e/Swords02.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/0/02/Swords03.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/b/bf/Swords04.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/2/23/Swords05.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/2/29/Swords06.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/3/34/Swords07.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/a/a7/Swords08.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/2/2f/Swords09.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/d/d4/Swords10.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/4/4c/Swords11.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/b/b0/Swords12.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/d/d4/Swords13.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/3/33/Swords14.jpg'),
  ],
  pentacles:[
    pw('https://upload.wikimedia.org/wikipedia/commons/f/fd/Pents01.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/9/9f/Pents02.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/4/42/Pents03.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/3/35/Pents04.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/9/96/Pents05.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/a/a6/Pents06.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/6/6a/Pents07.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/4/49/Pents08.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/f/f0/Pents09.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/4/42/Pents10.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/e/ec/Pents11.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/d/d5/Pents12.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/8/88/Pents13.jpg'),
    pw('https://upload.wikimedia.org/wikipedia/commons/1/1c/Pents14.jpg'),
  ],
};

// SVG fallback (used only if Wikimedia image fails to load)
function makeMinorSVG(suit,ri){
  const SD={
    wands:{sym:'⚜',cn:'权杖',color:'#bf360c',bg:'#140500'},
    cups:{sym:'☽',cn:'圣杯',color:'#01579b',bg:'#000d1a'},
    swords:{sym:'✦',cn:'宝剑',color:'#37474f',bg:'#050a0d'},
    pentacles:{sym:'❋',cn:'星币',color:'#1b5e20',bg:'#011208'},
  };
  const d=SD[suit];
  const RN=['王牌','二','三','四','五','六','七','八','九','十','侍者','骑士','王后','国王'];
  const RE=['Ace','II','III','IV','V','VI','VII','VIII','IX','X','Page','Knight','Queen','King'];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320">
    <rect width="200" height="320" rx="12" fill="${d.bg}"/>
    <rect x="5" y="5" width="190" height="310" rx="9" fill="none" stroke="${d.color}" stroke-width="1.5"/>
    <text x="100" y="100" text-anchor="middle" font-size="70" fill="${d.color}" opacity=".12">${d.sym}</text>
    <text x="100" y="180" text-anchor="middle" font-size="60" fill="${d.color}" opacity=".9">${d.sym}</text>
    <text x="100" y="220" text-anchor="middle" font-size="14" fill="${d.color}" font-family="sans-serif">${RN[ri]} · ${d.cn}</text>
    <text x="100" y="240" text-anchor="middle" font-size="10" fill="${d.color}" opacity=".6" font-family="sans-serif">${RE[ri]} of ${suit.charAt(0).toUpperCase()+suit.slice(1)}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}

// ══════════════════════════════════════
// 78 CARDS
// ══════════════════════════════════════
const MI={
  0:pw('https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg'),
  1:pw('https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg'),
  2:pw('https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_02_High_Priestess.jpg'),
  3:pw('https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg'),
  4:pw('https://upload.wikimedia.org/wikipedia/commons/c/c3/RWS_Tarot_04_Emperor.jpg'),
  5:pw('https://upload.wikimedia.org/wikipedia/commons/8/8d/RWS_Tarot_05_Hierophant.jpg'),
  6:pw('https://upload.wikimedia.org/wikipedia/commons/3/3a/TheLovers.jpg'),
  7:pw('https://upload.wikimedia.org/wikipedia/commons/9/9b/RWS_Tarot_07_Chariot.jpg'),
  8:pw('https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg'),
  9:pw('https://upload.wikimedia.org/wikipedia/commons/4/4d/RWS_Tarot_09_Hermit.jpg'),
  10:pw('https://upload.wikimedia.org/wikipedia/commons/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg'),
  11:pw('https://upload.wikimedia.org/wikipedia/commons/e/e0/RWS_Tarot_11_Justice.jpg'),
  12:pw('https://upload.wikimedia.org/wikipedia/commons/2/2b/RWS_Tarot_12_Hanged_Man.jpg'),
  13:pw('https://upload.wikimedia.org/wikipedia/commons/d/d7/RWS_Tarot_13_Death.jpg'),
  14:pw('https://upload.wikimedia.org/wikipedia/commons/f/f8/RWS_Tarot_14_Temperance.jpg'),
  15:pw('https://upload.wikimedia.org/wikipedia/commons/5/55/RWS_Tarot_15_Devil.jpg'),
  16:pw('https://upload.wikimedia.org/wikipedia/commons/5/53/RWS_Tarot_16_Tower.jpg'),
  17:pw('https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_17_Star.jpg'),
  18:pw('https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg'),
  19:pw('https://upload.wikimedia.org/wikipedia/commons/1/17/RWS_Tarot_19_Sun.jpg'),
  20:pw('https://upload.wikimedia.org/wikipedia/commons/d/dd/RWS_Tarot_20_Judgement.jpg'),
  21:pw('https://upload.wikimedia.org/wikipedia/commons/f/ff/RWS_Tarot_21_World.jpg'),
};
const MAJOR=[
  {cn:'愚者',en:'The Fool',num:'0',kw:['新开始','冒险','天真','自由'],up:{s:'崭新旅程即将展开，勇敢迈出第一步',f:'愚者象征纯粹的开始与无限可能。此刻你站在悬崖边缘，心中充满好奇与期待。不要被未知吓倒，宇宙正为你铺路。放下对结果的执念，以初心踏上旅程。'},dw:{s:'鲁莽或逃避，需要更多准备再出发',f:'逆位愚者提醒你，冲动与逃避是两种不同的陷阱。审视真正的动机，再决定下一步。'}},
  {cn:'魔术师',en:'The Magician',num:'I',kw:['意志力','创造','技巧','行动'],up:{s:'你拥有所需的一切，现在是行动的时机',f:'魔术师告诉你，你手中已握有实现目标所需的全部工具。专注你的意图，将想法转化为现实。'},dw:{s:'能量分散或被误用，需要重新聚焦',f:'逆位魔术师暗示力量正在被浪费或滥用。重新审视你的动机，把分散的能量收回。'}},
  {cn:'女祭司',en:'The High Priestess',num:'II',kw:['直觉','神秘','内在智慧','等待'],up:{s:'聆听内心深处的声音，答案已在你心中',f:'女祭司邀请你向内看，而非向外寻求答案。信任那些无法用逻辑解释的感受，它们往往指向最深的真相。'},dw:{s:'忽视直觉，被表面现象所迷惑',f:'逆位女祭司提示你可能正在压制自己的内在声音，过度依赖外部意见。'}},
  {cn:'女皇',en:'The Empress',num:'III',kw:['丰盛','创造力','母性','滋养'],up:{s:'丰收季节到来，用爱滋养你所珍视的一切',f:'女皇代表生命的丰盛与创造力的绽放。给予自己和他人充分的爱与滋养，耐心培育而非急于收割。'},dw:{s:'过度依赖他人，或忽略自我照顾',f:'逆位女皇提示关系或创作中出现了不平衡。回归对自身需求的关注，才能再次流动。'}},
  {cn:'皇帝',en:'The Emperor',num:'IV',kw:['权威','结构','稳定','领导'],up:{s:'建立秩序与边界，用稳定的力量守护你的王国',f:'皇帝提醒你，真正的自由来自有序的根基。建立规则、设定边界，为你所重视的事物创造稳固的基础。'},dw:{s:'权力失控或过于僵化，需要学会放手',f:'逆位皇帝警示控制欲或权威带来的问题。学会在结构与弹性之间找到中道。'}},
  {cn:'教皇',en:'The Hierophant',num:'V',kw:['传统','信仰','导师','归属'],up:{s:'寻求智慧导师的指引，或回归传统的力量',f:'教皇邀请你思考信仰、传统与精神归属的价值。向经验丰富的导师请教，或回顾已被时间验证的智慧。'},dw:{s:'质疑权威，寻找属于自己的真理',f:'逆位教皇鼓励你挑战陈旧的规范，建立真正属于自己的价值体系。'}},
  {cn:'恋人',en:'The Lovers',num:'VI',kw:['选择','爱','价值观','和谐'],up:{s:'一个重要的选择等待你，跟随内心最真实的价值观',f:'恋人牌代表的不仅是爱情，更是一个关键的选择时刻。诚实面对自己真正想要什么，而非应该想要什么。'},dw:{s:'价值观冲突或回避重要选择',f:'逆位恋人提示内心的撕裂与矛盾。面对这种不和谐，是走向真正联结的第一步。'}},
  {cn:'战车',en:'The Chariot',num:'VII',kw:['意志','胜利','控制','决心'],up:{s:'集中意志，以坚定的决心冲破眼前的障碍',f:'战车象征通过意志力和决心取得的胜利。掌控好内心对立的冲动，将能量聚焦于目标，成功就在前方。'},dw:{s:'失去方向或内心冲突导致停滞',f:'逆位战车暗示方向感的丧失。暂停，重新明确你真正想去的方向。'}},
  {cn:'力量',en:'Strength',num:'VIII',kw:['勇气','内在力量','耐心','慈悲'],up:{s:'温柔的力量比蛮力更有效，以爱驯服恐惧',f:'力量牌关于以温柔和慈悲驯服内心的野兽。你拥有足够的内在资源面对挑战，只需深沉的信念。'},dw:{s:'内心怀疑或软弱，需要重建自信',f:'逆位力量提示你正在经历内心力量的动摇。温柔地对待自己，重建内在的稳定感。'}},
  {cn:'隐者',en:'The Hermit',num:'IX',kw:['内省','孤独','智慧','引导'],up:{s:'独处与沉默中，你将找到最需要的答案',f:'隐者提醒你，此刻的独处不是孤独，而是必要的内省之旅。在静默中倾听内心的智慧，为下一段旅程积蓄光明。'},dw:{s:'过度孤立或拒绝接受他人帮助',f:'逆位隐者警示你可能陷入了过度的孤立或固执。学会适时走出内心的洞穴。'}},
  {cn:'命运之轮',en:'Wheel of Fortune',num:'X',kw:['命运','转变','循环','机遇'],up:{s:'命运的轮盘正在转动，把握这波上升的浪潮',f:'命运之轮象征生命中不断循环的变化与机遇。此刻轮盘对你有利，是把握机会、顺势而为的好时机。'},dw:{s:'与变化抗拒，或遭遇不利的转折',f:'逆位命运之轮提示你正在经历阻力期。放下控制的幻觉，接受生命的节律。'}},
  {cn:'正义',en:'Justice',num:'XI',kw:['公正','真相','因果','平衡'],up:{s:'因果法则正在运作，诚实面对真相与责任',f:'正义牌提醒你，宇宙的因果法则公正而精准。客观审视局势，承担属于自己的责任。'},dw:{s:'逃避责任或感到不公平对待',f:'逆位正义揭示不公或不诚实的存在。逃避只会延迟平衡的到来。'}},
  {cn:'倒吊人',en:'The Hanged Man',num:'XII',kw:['暂停','牺牲','新视角','臣服'],up:{s:'主动暂停，换一个视角看世界，会有新的顿悟',f:'倒吊人选择了一种特殊的暂停，以换取全新的视角。宇宙邀请你放下行动的冲动，在静止中等待更深的领悟。'},dw:{s:'拖延或无谓的牺牲，是时候行动了',f:'逆位倒吊人提示你可能已经暂停太久。重新评估这种停滞，决定是继续等待还是迈出下一步。'}},
  {cn:'死神',en:'Death',num:'XIII',kw:['转变','结束','新生','蜕变'],up:{s:'旧的章节正在结束，为新生腾出空间',f:'死神牌代表重大转变——旧的事物正在结束，新的正在萌芽。放下那些不再服务于你的东西，才能接纳新的可能性。'},dw:{s:'抗拒改变，执着于已经结束的事物',f:'逆位死神提示你正在抗拒一个必要的转变。勇敢面对结束，才是真正的解脱。'}},
  {cn:'节制',en:'Temperance',num:'XIV',kw:['平衡','耐心','调和','中道'],up:{s:'在两极之间寻找和谐，耐心是此刻的礼物',f:'节制象征完美的平衡与调和。在急躁与拖延之间找到中道，相信时间的力量，疗愈正在悄然发生。'},dw:{s:'失去平衡，过度或不及都在消耗你',f:'逆位节制提示生活中某个领域出现了失衡。重新审视你的日常节奏，找回内在的平和。'}},
  {cn:'恶魔',en:'The Devil',num:'XV',kw:['执念','束缚','阴影','解放'],up:{s:'看清束缚你的枷锁，它没有你想象的那么牢固',f:'恶魔牌揭示你正处于某种执念或束缚中。意识到它们的存在，就是走向自由的第一步。'},dw:{s:'开始挣脱束缚，重获自由与力量',f:'逆位恶魔是积极信号——你正从某种执念或有害模式中解脱。继续面对阴影，你将找到真正的自由。'}},
  {cn:'塔',en:'The Tower',num:'XVI',kw:['突然变化','颠覆','启示','重建'],up:{s:'一切旧的结构正在崩塌，但废墟之上会长出新的根基',f:'塔牌代表突如其来的颠覆——可能是外部冲击，也可能是信念体系的崩塌。建立在虚假基础上的终将崩塌，而真正牢固的会留下来。'},dw:{s:'逃避不可避免的变化，或已过最艰难的时期',f:'逆位塔提示你正在经历或刚走过剧烈的变化，正在慢慢重建。'}},
  {cn:'星星',en:'The Star',num:'XVII',kw:['希望','灵感','更新','信念'],up:{s:'在黑暗之后，星光照耀——希望与疗愈正在到来',f:'星星在经历了考验与混乱之后，带来平静、希望与更新的能量。相信自己，疗愈正在悄悄发生。'},dw:{s:'失去希望或与灵感脱节，需要重新连接内心之光',f:'逆位星星提示你可能陷入悲观或疲惫。内心之光从未消失，只是需要你重新点燃。'}},
  {cn:'月亮',en:'The Moon',num:'XVIII',kw:['幻觉','恐惧','潜意识','迷雾'],up:{s:'事情并非表面所见，深入潜意识找寻真实',f:'月亮用迷雾笼罩现实，此刻的感知可能受到恐惧或幻觉的扭曲。不要急于判断，在不确定中保持开放，真相会自己显现。'},dw:{s:'迷雾开始散去，真相逐渐清晰',f:'逆位月亮意味着迷惑与恐惧正在消散。你开始能够更清晰地看见之前被隐藏的真相。'}},
  {cn:'太阳',en:'The Sun',num:'XIX',kw:['喜悦','成功','活力','丰盛'],up:{s:'光明、成功与纯粹的喜悦正向你涌来',f:'太阳带来清晰、活力与真实的喜悦。此刻的你正处于生命力最旺盛的阶段，拥抱这份光，与周围的人分享温暖。'},dw:{s:'暂时被乌云遮蔽，但阳光从未消失',f:'逆位太阳提示你暂时难以感受到喜悦。太阳始终存在，此刻是休息与内省的时刻。'}},
  {cn:'审判',en:'Judgement',num:'XX',kw:['唤醒','重生','召唤','宽恕'],up:{s:'一次深刻的觉醒正在召唤你，回应内心最真实的呼唤',f:'审判牌象征深刻的觉醒与重生。审视自己的生命，宽恕过去，以全新的状态回应更高的呼唤。'},dw:{s:'回避自我审视或拒绝蜕变的机会',f:'逆位审判提示你正在回避一个重要的自我审视。温柔地面对自己，宽恕才能带来真正的解脱。'}},
  {cn:'世界',en:'The World',num:'XXI',kw:['完成','整合','成就','圆满'],up:{s:'一个重要的循环圆满完成，你准备好迎接下一个新的开始',f:'世界牌象征着圆满与成就。你已完成了一段重要的旅程，整合了所有的经历与智慧。庆祝你走过的一切，以开放的心态迎接下一个循环。'},dw:{s:'尚未完成，或对圆满的渴望无法满足',f:'逆位世界提示还有一些事情尚未完成。检视是否有心愿或功课被遗留，完成它，才能真正进入新的篇章。'}},
];
// SVG fallback for major arcana (used only if Wikimedia image fails to load)
function makeMajorSVG(cn,num){
  const COLS=['#7b1fa2','#c62828','#1565c0','#2e7d32','#e65100','#4a148c','#006064','#f9a825','#37474f','#880e4f','#1a237e','#bf360c','#0d47a1','#1b5e20','#6a1b9a','#b71c1c','#1976d2','#6d4c41','#4e342e','#263238','#4527a0','#558b2f'];
  const col=COLS[parseInt(num)||0]||'#7b1fa2';
  const sym=['☀','☽','☆','♀','♂','✦','⊕','★','⚡','⌖','⊙','⊚','♱','☿','△','▲','✧','◎','⊛','☯','✤','⊜'][parseInt(num)||0]||'★';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 200"><rect width="120" height="200" rx="10" fill="#080018"/><rect x="5" y="5" width="110" height="190" rx="8" fill="none" stroke="${col}" stroke-width="1.5"/><rect x="10" y="10" width="100" height="180" rx="6" fill="none" stroke="${col}44" stroke-width=".7"/><text x="60" y="86" text-anchor="middle" font-size="34" fill="${col}">${sym}</text><text x="60" y="122" text-anchor="middle" font-size="13" fill="#c8960c" font-family="serif">${cn}</text><text x="60" y="144" text-anchor="middle" font-size="10" fill="#7a6080" font-family="serif">${num}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}

const CARDS=[];
MAJOR.forEach((m,i)=>{
  CARDS.push({id:i,type:'major',cn:m.cn,en:m.en,num:m.num,kw:m.kw,up:m.up,dw:m.dw,img:MI[i],imgFallback:makeMajorSVG(m.cn,m.num)});
});
const SUITS=['wands','cups','swords','pentacles'];
const RNS=['王牌','二','三','四','五','六','七','八','九','十','侍者','骑士','王后','国王'];
const RES=['Ace','II','III','IV','V','VI','VII','VIII','IX','X','Page','Knight','Queen','King'];
const SCN={wands:'权杖',cups:'圣杯',swords:'宝剑',pentacles:'星币'};

// ── Per-suit context used by rank templates
const SI={
  wands:    {cn:'权杖',dom:'行动与创意',area:'事业与热情',elem:'火焰般的驱动力'},
  cups:     {cn:'圣杯',dom:'情感与直觉',area:'内心与关系',elem:'如水般的情感流动'},
  swords:   {cn:'宝剑',dom:'思维与沟通',area:'思想与决策',elem:'风一般的思维清明'},
  pentacles:{cn:'星币',dom:'物质与现实',area:'财富与身体',elem:'大地般的稳固力量'},
};
// ── Upright descriptions: 14 templates (Ace→King) each taking suit info
const RU=[
  s=>`${s.cn}王牌带来了${s.area}中最纯粹的起点，${s.elem}正在萌芽。放下顾虑，迎接这股新鲜能量——它将开启一段有意义的旅程，值得全然投入。`,
  s=>`${s.cn}二在${s.area}中呈现两种力量的拉扯与寻求平衡。一个需要权衡的时刻来到，不必急于决断，在动态流动中保持弹性，适合的节奏自然会显现。`,
  s=>`${s.cn}三象征${s.area}中合作与创造开始结出果实，来自他人的联结为你带来新的视角与支持。此刻可以环顾四周，看见那些愿意与你同行的力量。`,
  s=>`${s.cn}四代表${s.area}中的稳固基础与休整期，是盘点所有与为前进积蓄力量的时刻。稳定并不等于停滞——深根扎稳，才能长出更高的枝叶。`,
  s=>`${s.cn}五揭示${s.area}中的摩擦与挑战。冲突虽令人不适，却往往是最真实的成长催化剂。审视紧张背后的真实需求，寻找超越对立、走向转化的出路。`,
  s=>`${s.cn}六在${s.area}中带来相对顺畅与和谐的流动，给予与接受在这里保持着自然的平衡。欣赏眼前的这份和谐，并将善意传递出去，它会以意想不到的方式回归。`,
  s=>`${s.cn}七邀请你在${s.area}中停下来，以耐心与策略思考而非莽撞行动。此刻观察比出击更有价值，等待正确时机也是一种成熟的力量。`,
  s=>`${s.cn}八代表${s.area}中速度与动能的汇聚，事情正在快速推进。聚焦方向、乘势而为，此刻的行动会带来超乎预期的效率与进展。`,
  s=>`${s.cn}九站在${s.area}旅程接近完成的关口，你已积累了丰富的经验与深刻的智慧。回望走过的路，感恩所有磨砺——你远比自己意识到的更为强大。`,
  s=>`${s.cn}十代表${s.area}中一段旅程的圆满终章，同时也是新周期的孕育。放下已完成的这一章，带着所学踏入崭新的起点，结束与开始在此刻合为一体。`,
  s=>`${s.cn}侍者带着${s.area}中年轻、好奇而开放的能量出现。以初学者的心态探索新的可能性，让好奇与热忱引领你——新的信息或机遇正朝你走来。`,
  s=>`${s.cn}骑士展现出${s.area}中强烈的行动驱动力，有某件事正在心中燃烧，渴望被付诸行动。将热情与方向感结合，在前进中保持清醒，勇往直前。`,
  s=>`${s.cn}王后将${s.area}中的智慧与温柔融为一体。成熟的掌控不是压制，而是以包容与洞察力引导能量，她提醒你以关怀与内在力量，照料你所珍视的一切。`,
  s=>`${s.cn}国王在${s.area}中展现出完全的掌握与成熟的权威。此刻你有能力驾驭这份能量，以清晰的判断力与稳定的内心，为自己和周围的人树立方向。`,
];
// ── Reversed descriptions
const RD=[
  s=>`逆位${s.cn}王牌提示${s.area}中的新起点受阻或尚未时机成熟。检视是什么在阻止你开始——也许是对完美的执念，也许只需要更充分的准备，耐心等待真正的时机。`,
  s=>`逆位${s.cn}二显示${s.area}中的失衡与优柔寡断。过度分析只会延长不确定感，内心深处你已有答案，鼓起勇气去选择，无论方向如何，行动本身就是清晰的开始。`,
  s=>`逆位${s.cn}三揭示${s.area}中合作遇阻或成果延迟。审视沟通中的误解或期待的错位，重新建立共同前进所需的信任与开放对话，是目前最重要的一步。`,
  s=>`逆位${s.cn}四提示${s.area}中过度的安全感正在束缚前进的脚步。稳固是用来出发的，不是用来躲藏的，此刻需要诚实地问自己：是在休整，还是在逃避？`,
  s=>`逆位${s.cn}五意味着${s.area}中的冲突正在消退，或你开始从挑战中寻找出路。疗愈与和解已成为可能，允许自己放下防御，接纳内心深处渴望的平和。`,
  s=>`逆位${s.cn}六提示${s.area}中给予与接受出现了失衡。也许是付出过多而遗忘了自身的需求，或是在应当接受帮助时因骄傲而拒绝——找回流动的平衡是此刻的功课。`,
  s=>`逆位${s.cn}七揭示${s.area}中的自我怀疑或策略偏差。焦虑地等待与反复计划不如清晰的行动，重新评估方向，迈出哪怕是一小步，都好过原地踟蹰。`,
  s=>`逆位${s.cn}八提示${s.area}中的推进遇到阻碍或动力停滞。此刻需要暂停并重新校准——确认你的行动是否真正指向你真正想要的目标，而非惯性驱使的方向。`,
  s=>`逆位${s.cn}九揭示${s.area}中的自我设限与隐藏的焦虑。你已走了很远的路，不要在终点前被内心最后的恐惧绊倒——那份怀疑是幻象，你比它所说的更有力量。`,
  s=>`逆位${s.cn}十提示${s.area}中一段旅程的结束尚未完全接受，或新的开始迟迟未显现。你正处于两个周期之间的过渡地带，这种迷茫是暂时的，放下执着，翻页即将发生。`,
  s=>`逆位${s.cn}侍者提示${s.area}中信息迟来或学习过程出现偏差。避免轻率与散漫，仔细辨别眼前涌来的信息，慢下来反而会让你做出更明智、更真实的判断。`,
  s=>`逆位${s.cn}骑士揭示${s.area}中的冲动行事或方向散失。莽撞的前行可能带来不必要的碰撞，先停一步，诚实地重新评估方向与动机，再以清醒的热情出发。`,
  s=>`逆位${s.cn}王后提示${s.area}中的控制倾向或情绪的压抑。过度照顾他人而忽略自己的需求，或以强势掩盖内在的不安全感——此刻需要以最温柔的方式面对自己。`,
  s=>`逆位${s.cn}国王警示${s.area}中权威被过度运用或判断力受到蒙蔽。检视是否有固执或专制的模式正在阻碍成长，谦逊与真正的倾听，是此刻最深沉的力量。`,
];
function minorDesc(suit,rank,rev){
  const ri=RES.indexOf(rank);
  return (rev?RD:RU)[ri](SI[suit]);
}

// ── Keyword enrichment for minor arcana
const KW_MINOR={
  wands:{Ace:['新开始','热情','创意','行动'],II:['抉择','平衡','等待'],III:['团队','成长','视野'],IV:['庆祝','基础','稳定'],V:['竞争','冲突','挑战'],VI:['胜利','领导','认可'],VII:['坚守','防御','挑战'],VIII:['速度','行动','消息'],IX:['坚韧','防备','力量'],X:['重担','责任','完成'],Page:['探索','消息','热忱'],Knight:['冒险','行动','激情'],Queen:['自信','创意','领导'],King:['权威','愿景','成熟']},
  cups:{Ace:['爱','新感情','直觉'],II:['联结','爱情','和谐'],III:['友谊','庆祝','丰盛'],IV:['省思','不满','重估'],V:['失落','遗憾','转化'],VI:['回忆','纯真','给予'],VII:['幻想','选择','愿望'],VIII:['离开','寻找','放下'],IX:['满足','心愿','幸福'],X:['圆满','家庭','喜悦'],Page:['直觉','消息','童心'],Knight:['浪漫','追求','情感'],Queen:['共情','关怀','智慧'],King:['成熟','情感','权威']},
  swords:{Ace:['真相','清晰','突破'],II:['僵局','回避','权衡'],III:['悲伤','心碎','清醒'],IV:['休整','静思','恢复'],V:['冲突','损失','反思'],VI:['过渡','转变','疗愈'],VII:['策略','谨慎','隐蔽'],VIII:['束缚','受困','内心'],IX:['焦虑','恐惧','清醒'],X:['结束','转化','新生'],Page:['洞察','学习','真相'],Knight:['逻辑','果断','行动'],Queen:['独立','清醒','判断'],King:['权威','公正','智慧']},
  pentacles:{Ace:['机遇','物质','新项目'],II:['灵活','平衡','资源'],III:['技艺','合作','成就'],IV:['守护','积累','安全'],V:['匮乏','困境','求助'],VI:['慷慨','平衡','给予'],VII:['耐心','投资','等待'],VIII:['专注','技能','努力'],IX:['成就','独立','丰盛'],X:['传承','家族','圆满'],Page:['学习','机遇','成长'],Knight:['勤奋','踏实','目标'],Queen:['丰盛','滋养','务实'],King:['成功','权威','稳健']},
};

SUITS.forEach(suit=>{
  RES.forEach((rank,ri)=>{
    const id=22+SUITS.indexOf(suit)*14+ri;
    const cn=`${SCN[suit]}${RNS[ri]}`;
    const kws=(KW_MINOR[suit]||{})[rank]||[SCN[suit],'小阿卡纳'];
    CARDS.push({
      id,type:'minor',suit,cn,en:`${rank} of ${suit.charAt(0).toUpperCase()+suit.slice(1)}`,
      num:rank,kw:kws,
      up:{s:RU[ri](SI[suit]).split('。')[0]+'。',f:RU[ri](SI[suit])},
      dw:{s:RD[ri](SI[suit]).split('。')[0]+'。',f:RD[ri](SI[suit])},
      img:MINOR_IMGS[suit][ri],
      imgFallback:makeMinorSVG(suit,ri)
    });
  });
});

// ══════════════════════════════════════
// SPREADS
// ══════════════════════════════════════
const SPREADS=[
  {
    id:'single',icon:'✦',name:'单张洞见',count:1,
    tagline:'一张牌，此刻最需要听见的真相',
    when:'当你需要快速获得一个清晰方向，或只想知道"此刻最重要的是什么"。适合每日指引或简短问题。',
    desc:'抽取一张牌，直面当下最核心的能量。简洁有力，没有多余的叙事，只有一个最真实的洞见。',
    positions:['当下能量'],
  },
  {
    id:'timeline',icon:'◈',name:'时间之流',count:3,
    tagline:'过去·现在·未来，事件的完整轨迹',
    when:'探索一件事情的来龙去脉，或理解当前处境是如何从过去演变而来，未来又可能走向哪里。',
    desc:'三张牌依次呈现过去的底色、当下的核心与未来的走向，帮助你看清事件的完整脉络。',
    positions:['过去','现在','未来'],
  },
  {
    id:'choice',icon:'⊕',name:'选择之镜',count:3,
    tagline:'A还是B？两条路的能量与深层指引',
    when:'当你站在十字路口，需要在两个明确的选项之间做出决定——无论是工作、感情还是生活方式。',
    desc:'前两张牌分别映射两个选项的能量与潜在走向，第三张牌揭示无论选哪条路都需要了解的深层真相。',
    positions:['选项A','选项B','深层指引'],
  },
  {
    id:'star',icon:'★',name:'五芒星阵',count:5,
    tagline:'五个维度全面审视你的处境',
    when:'当一个问题牵涉到多个层面，或你需要全面了解一个复杂情况时——比如人生转折点或重大决策。',
    desc:'五张牌组成星形牌阵：核心能量居中，近期过去与近期未来构成时间轴，已知因素与未知潜力补完全局。',
    positions:['核心能量','近期过去','近期未来','已知因素','未知潜力'],
  },
  {
    id:'relationship',icon:'◎',name:'关系镜像',count:5,
    tagline:'两人之间的动态与关系的真实走向',
    when:'专为感情与重要人际关系设计，适合探索你与某人之间的互动模式、隐藏张力或未来可能。',
    desc:'五张牌分别映射你的状态、对方的状态、关系的核心能量、当前的阻碍挑战，以及关系可能的走向。',
    positions:['你的状态','对方的状态','关系核心','阻碍挑战','关系走向'],
  },
];
let selectedSpread=SPREADS[1]; // default: 时间之流

// ══════════════════════════════════════
// STATE & UTILS
// ══════════════════════════════════════
let question='';
let pickedCards=[];

function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function burst(x,y){
  for(let i=0;i<22;i++){
    const p=document.createElement('div');p.className='ptcl';
    const sz=Math.random()*7+3,a=(Math.PI*2/22)*i,d=70+Math.random()*80;
    p.style.cssText=`width:${sz}px;height:${sz}px;left:${x}px;top:${y}px;background:${Math.random()>.5?'#c8960c':'#ce93d8'};--tx:${Math.cos(a)*d}px;--ty:${Math.sin(a)*d}px;`;
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),1200);
  }
  const r=document.createElement('div');r.className='gring';
  r.style.cssText=`left:${x}px;top:${y}px`;
  document.body.appendChild(r);setTimeout(()=>r.remove(),1100);
}
function flash(){
  const f=document.getElementById('flash');
  f.classList.add('on');setTimeout(()=>f.classList.remove('on'),400);
}

// ══════════════════════════════════════
// SCREEN 1
// ══════════════════════════════════════
function buildSpreadSelector(){
  const row=document.getElementById('spreadRow');
  const detail=document.getElementById('spreadDetail');
  row.innerHTML='';

  const NUMS_ZH=['一','二','三','四','五','六','七','八','九','十'];

  SPREADS.forEach(sp=>{
    const card=document.createElement('div');
    card.className='sp-card'+(sp===selectedSpread?' sel':'');
    card.innerHTML=`
      <span class="sp-icon">${sp.icon}</span>
      <div class="sp-name">${sp.name}</div>
      <div class="sp-dots">${'<div class="sp-dot"></div>'.repeat(sp.count)}</div>
      <div class="sp-tagline">${sp.tagline}</div>`;
    card.addEventListener('click',()=>{
      selectedSpread=sp;
      row.querySelectorAll('.sp-card').forEach(c=>c.classList.remove('sel'));
      card.classList.add('sel');
      renderSpreadDetail(sp);
      // Update logo subtitle
      const countText=sp.count===1?'单张':''+sp.count+'牌';
      document.getElementById('logoSub').textContent=`韦特塔罗 · ${sp.name} · ${countText}阵`;
    });
    row.appendChild(card);
  });

  // Show default spread detail
  renderSpreadDetail(selectedSpread);
  // Sync header subtitle with initial default spread
  const initCount=selectedSpread.count===1?'单张':`${selectedSpread.count}牌`;
  document.getElementById('logoSub').textContent=`韦特塔罗 · ${selectedSpread.name} · ${initCount}阵`;
}

function renderSpreadDetail(sp){
  const detail=document.getElementById('spreadDetail');
  const posTags=sp.positions.map(p=>`<span class="sp-pos-tag">${p}</span>`).join('');
  detail.innerHTML=`<strong style="color:var(--gold)">${sp.name}</strong> · ${sp.count}张牌<br>${sp.desc}<br><span style="font-size:.66rem;color:var(--text-dim)">${sp.when}</span><div class="sp-pos-row">${posTags}</div>`;
  detail.classList.add('show');
}

buildSpreadSelector();

document.getElementById('qInput').addEventListener('input',e=>{
  document.getElementById('qLeft').textContent=100-e.target.value.length;
});
document.getElementById('tipsHeader').addEventListener('click',()=>{
  document.getElementById('tipsHeader').classList.toggle('open');
  document.getElementById('tipsBody').classList.toggle('open');
});
document.getElementById('btnStart').addEventListener('click',()=>{
  question=document.getElementById('qInput').value.trim();
  if(!question){document.getElementById('qInput').focus();return;}
  startShuffle();
});

// ══════════════════════════════════════
// SCREEN 2 — SHUFFLE
// ══════════════════════════════════════
function startShuffle(){
  showScreen('s-shuffle');
  const stage=document.getElementById('shuffleStage');
  stage.innerHTML='';
  const msgs=['宇宙正在为你洗牌……','感受你的问题，保持专注……','牌与你的能量产生连接……'];
  let mi=0;
  const iv=setInterval(()=>{
    document.getElementById('shuffleMsg').textContent=msgs[++mi%msgs.length];
  },900);
  const cards=[];
  for(let i=0;i<9;i++){
    const el=document.createElement('div');el.className='sh-card';
    el.style.cssText=`transform:translate(-50%,-50%) rotate(${(i-4)*2}deg);`;
    const img=document.createElement('img');
    img.src=BACK_URL;img.style.cssText='width:100%;height:100%;display:block';
    el.appendChild(img);stage.appendChild(el);cards.push(el);
  }
  setTimeout(()=>{
    cards.forEach(c=>{
      const tx=(Math.random()-.5)*260,ty=(Math.random()-.5)*200,rot=(Math.random()-.5)*90;
      c.style.transition='transform .55s ease';
      c.style.transform=`translate(calc(-50% + ${tx}px),calc(-50% + ${ty}px)) rotate(${rot}deg)`;
    });
  },400);
  setTimeout(()=>{
    cards.forEach((c,i)=>{
      c.style.transition='transform .5s ease';
      c.style.transform=`translate(-50%,-50%) rotate(${(i-4)*2}deg)`;
    });
  },1200);
  setTimeout(()=>{clearInterval(iv);buildFan();},2300);
}

// ══════════════════════════════════════
// SCREEN 3 — FAN
// ══════════════════════════════════════
function buildFan(){
  pickedCards=[];
  const need=selectedSpread.count;
  const NUMS_ZH=['一','二','三','四','五'];
  document.getElementById('pickN').textContent='0';
  document.getElementById('pickNeed').textContent=NUMS_ZH[need-1]||need;
  document.getElementById('pickTotal').textContent=need;
  document.getElementById('pickQ').textContent=question;
  showScreen('s-pick');

  const stage=document.getElementById('fan-stage');
  stage.innerHTML='';

  const totalAngle=148,startAngle=-totalAngle/2;
  const radius=460;
  const stageW=1400,stageH=1000;
  const cx=stageW/2,cy=stageH;

  const shuffled=[...CARDS].sort(()=>Math.random()-.5);

  shuffled.forEach((card,i)=>{
    const angleDeg=startAngle+(i/77)*totalAngle;
    const angleRad=angleDeg*Math.PI/180;
    const cardX=cx+radius*Math.sin(angleRad);
    const cardY=cy-radius*Math.cos(angleRad);

    const el=document.createElement('div');
    el.className='fan-card';
    el.style.cssText=`left:${cardX}px;top:${cardY-158}px;transform:rotate(${angleDeg}deg);margin-left:-48px;`;
    el.dataset.cid=card.id;

    const inner=document.createElement('div');inner.className='fc-inner';
    const back=document.createElement('div');back.className='fc-back';
    const bImg=document.createElement('img');bImg.src=BACK_URL;back.appendChild(bImg);
    const front=document.createElement('div');front.className='fc-front';
    const fImg=document.createElement('img');
    if(card.imgFallback) attachRetry(fImg,card.img,card.imgFallback);
    else fImg.src=card.img;
    front.appendChild(fImg);
    inner.appendChild(back);inner.appendChild(front);el.appendChild(inner);

    el.addEventListener('mouseenter',()=>{
      if(pickedCards.length>=selectedSpread.count||el.classList.contains('picked'))return;
      inner.style.transform='translateY(-24px) scale(1.08)';
    });
    el.addEventListener('mouseleave',()=>{
      if(el.classList.contains('picked'))return;
      inner.style.transform='';
    });
    el.addEventListener('click',()=>pickFanCard(el,card));
    stage.appendChild(el);
  });
}

function pickFanCard(el,card){
  const need=selectedSpread.count;
  if(pickedCards.length>=need||el.classList.contains('picked'))return;
  el.classList.add('picked');
  const reversed=Math.random()<.3;
  pickedCards.push({data:card,reversed,pos:pickedCards.length});
  const n=pickedCards.length;
  document.getElementById('pickN').textContent=n;
  el.querySelector('.fc-inner').style.transform='translateY(-32px) scale(1.12) rotateY(180deg)';
  const rect=el.getBoundingClientRect();
  burst(rect.left+rect.width/2,rect.top+rect.height/3);
  flash();
  if(n===need){
    document.querySelectorAll('.fan-card:not(.picked)').forEach(c=>c.classList.add('dimmed'));
    setTimeout(buildReveal,900);
  }
}

// ══════════════════════════════════════
// SCREEN 4 — REVEAL
// ══════════════════════════════════════
function buildReveal(){
  showScreen('s-reveal');
  const row=document.getElementById('rvRow');
  row.innerHTML='';
  document.getElementById('readPanel').classList.remove('show');
  document.getElementById('readContent').innerHTML='';
  document.getElementById('ai-reading-box').textContent='';
  document.getElementById('ai-reading-box').className='';
  document.getElementById('aiStatus').textContent='';

  // Shrink card size for 5-card spreads so they fit in one row
  const cardW=pickedCards.length>=5?82:108;
  const cardH=pickedCards.length>=5?135:178;
  row.style.gap=pickedCards.length>=5?'1rem':'2rem';

  pickedCards.forEach((sel,i)=>{
    const wrap=document.createElement('div');wrap.className='rv-wrap';
    const pos=document.createElement('div');pos.className='rv-pos';
    pos.textContent=selectedSpread.positions[i]||`位置${i+1}`;
    const card3d=document.createElement('div');
    card3d.className='rv-card'+(sel.reversed?' reversed':'');
    card3d.style.cssText=`width:${cardW}px;height:${cardH}px`;
    const inner=document.createElement('div');inner.className='rv-inner';
    const bk=document.createElement('div');bk.className='rv-back';
    const bi=document.createElement('img');bi.src=BACK_URL;bk.appendChild(bi);
    const ft=document.createElement('div');ft.className='rv-front';
    const fi=document.createElement('img');
    if(sel.data.imgFallback) attachRetry(fi,sel.data.img,sel.data.imgFallback);
    else fi.src=sel.data.img;
    ft.appendChild(fi);
    inner.appendChild(bk);inner.appendChild(ft);card3d.appendChild(inner);
    const badge=document.createElement('div');badge.className='rv-rev-badge';
    badge.textContent=sel.reversed?'（逆位）':'';
    wrap.appendChild(pos);wrap.appendChild(card3d);wrap.appendChild(badge);
    row.appendChild(wrap);

    setTimeout(()=>{
      wrap.classList.add('show');
      setTimeout(()=>{
        inner.classList.add('flipped');
        const r=card3d.getBoundingClientRect();
        burst(r.left+r.width/2,r.top+r.height/2);
      },380);
    },i*780);
  });

  setTimeout(()=>{buildReading();buildRevealPanel();},pickedCards.length*780+1000);
}

function buildReading(){
  const content=document.getElementById('readContent');
  const html=pickedCards.map((sel,i)=>{
    const d=sel.data,reading=sel.reversed?d.dw:d.up;
    const tags=d.kw.map(k=>`<span class="read-tag">${k}</span>`).join('');
    return `<div class="read-sec">
      <div class="read-pos">✦ ${selectedSpread.positions[i]||'位置'+(i+1)} · ${sel.reversed?'逆位':'正位'}</div>
      <div class="read-name">${d.cn} · ${d.en}</div>
      <div class="read-tags">${tags}</div>
      <div class="read-text">${reading.f}</div>
      <div class="read-action">🌟 ${reading.s}</div>
    </div>`;
  }).join('');
  content.innerHTML=html;
  document.getElementById('readPanel').classList.add('show');
}

// ══════════════════════════════════════
// AI READING (streaming)
// ══════════════════════════════════════
// ── Local reading generator (works without any API key)
// ── Detect what domain the user's question is about
function detectQType(q){
  if(/感情|爱情|恋爱|婚姻|对象|伴侣|喜欢|暗恋|约会|分手|复合|爱人|男友|女友|另一半|他她|吸引|桃花|脱单/.test(q)) return 'love';
  if(/工作|事业|职场|升职|跳槽|创业|老板|同事|面试|加薪|职业|转行|求职|项目|团队|工作方向/.test(q)) return 'career';
  if(/钱|财|收入|投资|财运|理财|副业|赚钱|存款|负债|借钱|资金|预算|消费/.test(q)) return 'money';
  if(/健康|身体|病|生病|锻炼|睡眠|疲惫|精力|体重|饮食|心理|焦虑|压力/.test(q)) return 'health';
  if(/家庭|家人|父母|孩子|兄弟|姐妹|亲子|家里|爸妈|婆媳|育儿/.test(q)) return 'family';
  if(/自我|成长|方向|人生|未来|改变|选择|迷茫|目标|意义|价值|潜力/.test(q)) return 'growth';
  return 'general';
}

// ── Element per card: major arcana (0-21, Fool→World), minor arcana by suit
const MAJOR_ELEM=['wind','fire','water','earth','earth','earth','wind','fire','fire','earth','fire','wind','water','water','fire','earth','fire','water','water','fire','fire','earth'];
const SUIT_ELEM={wands:'fire',cups:'water',swords:'wind',pentacles:'earth'};
function cardElem(card){ return card.type==='major'?MAJOR_ELEM[card.id]:SUIT_ELEM[card.suit]; }

// ── Elemental atmosphere — describes the collective mood of the 3 cards
function getElemAtmos(elems){
  const f=elems.filter(e=>e==='fire').length;
  const w=elems.filter(e=>e==='water').length;
  const ea=elems.filter(e=>e==='earth').length;
  const ai=elems.filter(e=>e==='wind').length;
  if(f===3) return '三张牌都燃烧着火的意志——这是一个高能量、充满行动张力的时刻，驱动力强烈，但需要清晰的焦点，否则这股热烈的能量容易在张力中空耗。';
  if(w===3) return '三张牌几乎都浸泡在水元素里——情感、直觉与内在世界的声音远比表面的行动更响亮，此刻外在发生的一切，都只是内心更深处状态的倒影。';
  if(ea===3) return '三张牌都根植于土元素的厚重之中——现实的压力、物质的考量与长期耐力是这个时刻的底色，踏实而非快速，才是这个局面真正的语言。';
  if(ai===3) return '三张牌都在风元素的清明中流动——思维活跃、选择繁多，但有时候过度分析本身就是前进的障碍，清醒的判断需要一个"够了，行动"的时刻。';
  if(f>=2&&w>=1) return '火与水在牌面中形成张力——行动的冲动与情感的重量相互拉扯，这种内在矛盾不需要被消解，读懂它比强行选边更重要。';
  if(w>=2&&f>=1) return '水元素主导着牌面，情感的深流贯穿始终，而火的点缀提示行动的可能已经潜伏——需要先穿过情感的迷雾，才能抵达真正清晰的方向。';
  if(f>=2&&ai>=1) return '火与风的叠加创造出高度活跃的能量场——意志力与思维力同时在线，关键不是能量够不够，而是如何把这股力量聚焦，而不是在所有方向上同时铺开。';
  if(w>=2&&ea>=1) return '水与土在牌面中交汇——情感的流动与现实的稳固同时发声，不是非此即彼，而是在务实中保有温柔、在感性中建立根基。';
  if(ea>=2&&ai>=1) return '土与风的组合呈现出思考与现实之间的张力——分析已经足够透彻，问题往往不是知道什么，而是是否愿意在现实层面真正踏出那一步。';
  if(ai>=2&&w>=1) return '风与水的交织，把思维和情感都带进了这个问题里——你既在理性分析，又在感性感受，真正的答案往往就在两者交汇的地方。';
  // Three distinct elements
  if(f&&w&&ea) return '火、水、土三元素在牌面中同时发声——行动的意志、情感的深度与现实的重量构成三角张力，当下的局面需要兼顾三个维度，任何单一的突破策略都容易顾此失彼。';
  if(f&&w&&ai) return '火、水、风三元素交织——意志、情感与思维同时卷入了这个问题，三者之间的整合与平衡，正是当下的核心功课。';
  if(f&&ea&&ai) return '火、土、风三元素共存——行动的冲动、现实的约束与理性的判断形成张力，当下最需要的是找到三者的协调点，而不是让任何一股力量压制另外两股。';
  if(w&&ea&&ai) return '水、土、风三元素共存——情感的深度、现实的重量与思维的清明同时在这个问题上发声，它们指向不同的方向，而你需要找到它们的共同核心。';
  return '三张牌呈现出多元素交织的复合能量——这个局面不是单一线索能穿透的，它同时牵涉情感、现实与行动的多个层面，需要整合而非单点突破。';
}

// ── Deep reading: hidden core + psychological pattern + undiscovered strength + concrete direction
function buildDepthAnalysis(qtype, q, C, elems){
  const reversed=C.filter(s=>s.reversed).length;
  const f=elems.filter(e=>e==='fire').length;
  const w=elems.filter(e=>e==='water').length;
  const ea=elems.filter(e=>e==='earth').length;
  const ai=elems.filter(e=>e==='wind').length;
  const n1=C[1].data.cn+(C[1].reversed?'（逆位）':'');

  const FRAMES={
    love:{
      core: reversed>=2
        ?'感情里的挣扎，往往不是缺少机会，而是某种内在防御机制在悄悄运作。过去的经历让你学会了一种保护自己的方式——但这种保护在今天可能已经成为真实联结的障碍：它让你在关系还没开始时就先预判了结局，在对方还没离开时就先备好了退路。'
        :'这个牌面想说的是：你在感情里已经拥有足够的能量，但某种等待的惯性——等对方先开口、等情况先明朗、等自己"完全准备好"——正在消耗你本可以主动创造的可能性。',
      psych: w>=2
        ?'从心理角度看，水元素的叠加说明你对感情极度细腻——但细腻有时意味着你比对方先感受到一切，包括可能的拒绝和失望。这种预判式的自我保护，让你在关系里总是先后退半步，久而久之把"试探"变成了习惯。'
        :f>=1&&w>=1
        ?'火与水的交织，映射出行动欲与安全感之间的内在拉扯：你想主动靠近，却又担心付出之后落空。这种矛盾不是性格缺陷，而是你曾经真心投入过的证明——只是它需要被有意识地处理，而不是默默压抑在心里。'
        :'牌面呈现出一种理性与情感分层的状态——你对感情有清醒的判断，但这种清醒有时候是一种保护色，让你不必真正暴露对亲密关系的渴望与脆弱。',
      strength: C[1].reversed
        ?'你还没看见的力量是：你对感情的认真与坚持，本身就是稀缺的品质。很多人在关系里随时准备离开，而你愿意深入和停留——这不是弱点，这是真实联结得以发生的前提条件。'
        :`${n1}出现在当下位置，说明你比自己以为的更有能力创造感情里的转机。那个"我不知道该怎么办"的感觉，其实是你已经感知到了方向、但还没有对自己说"可以"的状态。`,
      action:'下一步最有效的行动，不是等待正确的时机，而是在一件小而具体的事上先有所表示——一句真实的话、一次主动的联系、一个明确的态度。感情不是靠完美时机点燃的，是靠一个个具体的行动堆积起来的。',
    },
    career:{
      core: reversed>=2
        ?'职场处境的隐秘核心往往不是能力不足，而是你对自身价值的认定出了问题——某种"我还不够好""时机还没到"的内在声音，正在让你在该出手的时刻习惯性地退缩，把本可以争取的位置留给了别人。'
        :'牌面揭示的不是外部阻碍有多大，而是你内心的某种模式：用持续的努力换取安全感，而不是用清晰的边界和主动的沟通去争取应得的位置。这两种策略的长期回报，天差地别。',
      psych: f>=2
        ?'火元素的叠加说明你有强烈的行动意志，但多张火牌同时出现，也可能意味着能量被分散在太多方向——职场的突破很少来自全面铺开，而是来自选定一个方向并真正深耕。'
        :ai>=2
        ?'风元素主导的牌面说明你的分析和判断能力很强，但思维过度活跃有时候会成为决策的敌人：想清楚每一种可能，反而迟迟不动手。在职场上，七成把握时的行动往往比等到十成把握时更有价值。'
        :'牌面暗示一种常见的职场心理模式：把外部认可——升职、评价、收入——当作内在价值感的唯一来源，导致在没有外部反馈的空窗期，很难感受到自己在做的事情是有意义的。',
      strength:'你还没充分发掘的力量是：你对问题的洞察和对工作的投入，已经远超你在职场上呈现出来的样子。很多时候，你低估了把"我知道怎么做"清晰地表达出来的价值——这种能见度，本身就是一种竞争力。',
      action: C[2].reversed
        ?'下一步不是更努力，而是更有选择性地努力——识别出一件真正值得深投的事，把分散的精力整合到那里，让别人在那一个点上真正看见你的价值。'
        :'下一步最关键的行动是：主动制造一次让别人看见你能力的机会，而不是等待被发现。你不必改变正在做的事，只需要改变你呈现自己的方式。',
    },
    money:{
      core:'这个牌面关于财务的隐秘核心，往往不是缺乏赚钱的能力，而是你与"钱"之间存在某种未被检视的信念——关于值不值得、稳不稳妥、该不该拥有更多。这些信念多半比你以为的更古老，也更有力量地在幕后运作着。',
      psych: ea>=2
        ?'土元素的叠加说明你有务实的财务直觉和对稳定的真实渴望，但过度的安全导向有时候让你错过风险可控的真实机会——"万一失败"的恐惧，往往比"如果成功"的可能更响亮。'
        :'牌面暗示一种"等到足够安全了再行动"的财务心理模式。问题在于，对财务安全的感知是主观的——外部条件很少会自动到达你内心期待的那个刻度，等待本身就是一种代价。',
      strength:'你还没看见的力量是：你对财务状况的敏感觉察和审慎判断力，本身就是一种资产。很多人的财务问题来自冲动而非深思熟虑——而你的审慎，只需要加上一点行动意愿，就能产生真实的改变。',
      action:'下一步不需要一个完美的财务计划，只需要在一件具体的事上做决定——那个你已经考虑了很久但还没动手的事。拖延本身就是一种财务损耗，它的代价比做错一个决定还要高。',
    },
    health:{
      core:'牌面在健康议题上最想说的是：身体的信号往往是内心状态的镜子。疲惫、不适、或难以改变的习惯，背后常常有一种未被处理的情绪或长期压力在持续消耗你的底层能量——而不只是生理层面的问题。',
      psych: w>=2
        ?'水元素的叠加提示情绪积压对身体的影响。你可能习惯在内部"消化掉"感受，而不是将它们表达出来；而这种消化方式有时会以身体的方式呈现——不只是心理感受，而是实实在在的疲惫或不适。'
        :'牌面呈现出一种常见的身心模式：用理性的意志力强撑，而不是真正倾听身体发出的信号。这不是懦弱，这是一种长期训练的结果——但它对你的实际健康状态有真实的代价。',
      strength:'你还没充分信任的是：你的身体比你以为的更有自愈能力。当你真正减少精神层面的额外负担、而不只是增加新的健康习惯，很多看起来"顽固"的问题会比预期更快得到缓解。',
      action:'下一步最有效的不是增加新的健康计划，而是减少一件正在持续消耗你的事——可能是某段占用大量精力的关系，可能是睡前的手机时间，可能是某种你知道对自己不好却还在继续的惯性。',
    },
    family:{
      core:'家庭牌面的隐秘核心，往往不在于谁对谁错，而在于代际之间未被说出口的期待与委屈，正在用沉默的方式影响着每一个家庭成员——包括你。这种沉默是学来的，意味着它也是可以被改变的。',
      psych:'很多家庭困境来自同一个心理模式：每个人都在等别人先做出改变，没有人愿意先开口。而在家庭系统里，最有力量先迈出一步的那个人，往往是感知最敏锐、也无意识承担最多隐性责任的那个人——很可能就是你。',
      strength:'你还没意识到的力量是：你对这段关系的深度在意，本身就是改变的起点。不在乎的人不会为这个问题感到困扰；你愿意直面它，说明你有真实的能力在家庭动态中率先做出不同的选择。',
      action:'下一步不是解决所有问题，而是在某个具体的关系里说一句真实的话——不是要求对方改变，而是表达你自己的感受。这种脆弱，往往比任何策略都更能松动僵化的家庭模式。',
    },
    growth:{
      core: reversed>=1
        ?'你所感受到的"迷茫"或"停滞"，往往不是方向不对，而是某种旧有的自我定义正在松动和重构。逆位的牌提示：一些你曾经用来支撑自己的信念或身份已经不再合用——而这种松动，恰恰是成长真正发生之前必经的状态。'
        :'牌面揭示的是一种微妙的处境：你已经知道下一步需要做什么，但某种说不清的"还没准备好"让你在已知的方向上迟迟不出发。这种迟疑，往往来自对"失去现有身份"的无意识恐惧，而不是真正的能力不足。',
      psych: ai>=2
        ?'风元素的叠加说明你有非常活跃的自我反思能力——你能看见自己的模式，能分析自己的处境。但反思本身不等于改变，持续的自我审视有时候反而成为行动的替代品，让你在思考中感受到一种虚假的进步感。'
        :'成长的心理障碍往往不是不够努力，而是你对"完整的自己"的想象太固定——你以为自己只适合某种路径，只能做某类事，而实际上你的边界远比现有的自我定义宽广得多。',
      strength:'你还没充分相信的是：你对自我成长的持续追问，本身就是大多数人不具备的内在驱动力。问题不是你没有力量，而是你还没找到让这种力量真正落地的方向——而这个方向，往往就藏在你一直在回避的那件事里。',
      action:'下一步最有效的行动是：从你一直"知道应该做但还没做"的那件事开始——不是等到完全准备好，而是用当下的状态开始，让行动本身带来清晰度。完美的时机不会到来，只有你决定出发的时刻。',
    },
    general:{
      core:'三张牌共同呈现的，是一种内在力量已经到位、但外在行动尚未跟上的状态。有些事情你在深层已经感知到了，但还没有转化成清晰的决定或具体的行动——这个空隙，是当下最值得诚实面对的地方。',
      psych:'这种"感知到但还没行动"的状态，往往来自一种等待外部确认的习惯——等某个信号、等某个时机、等某人点头。但当前牌面的能量提示：你对这个问题的答案，比任何外部信号都更早知道。',
      strength:'你还没充分调用的资源，已经存在于你当下的处境之中——可能是某种被低估的技能、某段可以借力的关系、某个尚未被认真对待的机会。这些资源不需要被创造，只需要被有意识地看见和调动。',
      action:'下一步最简单也最有效的行动是：把那件你最想做却一直在推迟的事，拆解成最小的第一步，并在今天内完成它。不是因为准备好了，而是因为开始本身就是一种答案。',
    },
  };

  const F=FRAMES[qtype]||FRAMES.general;
  return [
    `── 关于「${q}」的深层解读 ──`,
    '',
    F.core,
    '',
    F.psych,
    '',
    F.strength,
    '',
    `❧ ${F.action}`,
  ].join('\n');
}

// ── Module-level helper: strip card name prefix from .s for natural embedding
function cardShortDesc(sel){
  let s=(sel.reversed?sel.data.dw:sel.data.up).s.replace(/[。！？，、]$/,'');
  const cn=sel.data.cn;
  s=s.replace(new RegExp('^逆位'+cn),'').replace(new RegExp('^'+cn),'');
  return s.replace(/^告诉你[，,]?\s*/,'').replace(/^代表\s*/,'').replace(/^象征\s*/,'').replace(/^是\s*/,'').trim();
}

// ── Dispatcher: route to the right reading function based on selected spread
function buildLocalReading(){
  const id=selectedSpread.id;
  if(id==='single')       return buildSingleReading();
  if(id==='choice')       return buildChoiceReading();
  if(id==='star'||id==='relationship') return build5CardReading();
  return buildTimelineReading(); // default: 时间之流
}

// ── 时间之流 (3-card past/present/future) ──
function buildTimelineReading(){
  const C=pickedCards,q=question;
  const elems=C.map(sel=>cardElem(sel.data));
  const qtype=detectQType(q);
  const name=sel=>sel.data.cn+(sel.reversed?'（逆位）':'');
  const n0=name(C[0]),n1=name(C[1]),n2=name(C[2]);
  const sd0=cardShortDesc(C[0]),sd1=cardShortDesc(C[1]),sd2=cardShortDesc(C[2]);
  const kw0=C[0].data.kw[0],kw1=C[1].data.kw[0],kw2=C[2].data.kw[0];
  const atmos=getElemAtmos(elems);
  const WEAVE=[
    `${n0}以「${kw0}」的底色奠定了起点——${sd0}。这种印记没有停留在过去，它渗入了当下：${n1}所揭示的核心是「${kw1}」——${sd1}。而${n2}在前方打开的方向是「${kw2}」——${sd2}。三张牌不是三个独立的预测，而是同一股内在能量在不同时间切面上的呈现。`,
    `以${n0}的「${kw0}」作为底色：${sd0}。正是这种能量，塑造了你与「${q}」相遇的方式。当下，${n1}的「${kw1}」成为整个局面的枢纽——${sd1}。读懂它，才能真正理解${n2}所指向的走向：「${kw2}」，${sd2}。`,
    `三张牌的轨迹是：从「${kw0}」，经过「${kw1}」，流向「${kw2}」。${n0}在过去留下的印记——${sd0}；${n1}在当下呈现的核心——${sd1}；${n2}在前方打开的那扇门——${sd2}。`,
  ];
  const organic=WEAVE[Math.floor(Math.random()*WEAVE.length)];
  const depth=buildDepthAnalysis(qtype,q,C,elems);
  return [atmos,'',organic,'',depth].join('\n');
}

// ── 单张洞见 (1-card) ──
function buildSingleReading(){
  const C=pickedCards,q=question;
  const sel=C[0];
  const elem=cardElem(sel.data);
  const qtype=detectQType(q);
  const n=sel.data.cn+(sel.reversed?'（逆位）':'');
  const kw=sel.data.kw[0];
  const sdVal=cardShortDesc(sel);
  const elemIntro={fire:'火元素的驱动力落在这张牌上',water:'水元素的深流涌入这张牌',earth:'土元素的厚重根植于这张牌',wind:'风元素的清明穿透这张牌'}[elem];
  const qCtx={love:'在感情的议题上，',career:'在事业的议题上，',money:'在财务的议题上，',health:'在身心状态上，',family:'在家庭关系中，',growth:'在个人成长的议题上，',general:'在这个问题上，'};
  const insights={
    love: sel.reversed?'某种内在的防御或等待模式，正在限制感情里真实联结的发生——这张牌的逆位，是邀请你先向内看，而不是向外等待。':'感情的能量处于开放状态——关键不是等什么发生，而是你是否允许自己真实地靠近和被靠近。',
    career: sel.reversed?'职业能量有某处受阻——这不是失败的信号，而是一个邀请：看看什么旧有的模式或信念在让你在该前进的时候却步。':'职业的方向正在聚焦，此刻是清晰意图并采取行动的时机——清晰胜过等待。',
    money: sel.reversed?'财务层面有某种收缩——与其强行突破，不如先检视：阻碍来自外部条件，还是内心深处一个关于"值不值得"的信念？':'财务的能量在流动，有机会正在成形——你是否有足够的清醒去识别并抓住它，而不是等它变得"足够明显"？',
    health: sel.reversed?'身体或心理层面有些东西需要被照顾——这不是警告，而是提醒：停下来倾听，比继续强撑更有效。':'身心的能量处于相对开放的状态，这是一个调整和建立好习惯的好时机——从你今天就能做到的最小改变开始。',
    family: sel.reversed?'家庭关系中有某种惯性模式需要被看见——逆位的牌提示旧的应对方式可能已经不再适用，一个不同的回应，可能开启意想不到的空间。':'家庭的能量处于可以流动的状态——你有能力在这段关系中创造细微但真实的改变，从一句真实的话开始。',
    growth: sel.reversed?'成长的能量受阻——这往往是转折点的前兆：某些旧的自我认知正在松动，而这种松动，恰恰是成长真正发生之前必经的状态。':'成长的能量正在涌动，你已经比你意识到的走得更远——现在需要的不是更多准备，而是允许自己相信这一点。',
    general: sel.reversed?'逆位的牌提示有某件事需要先向内看——在采取外部行动之前，先和自己有一次诚实的对话，这是当下最重要的事。':'这张牌揭示的能量清晰而有力——当你足够安静，你已经知道下一步该如何走了。',
  };
  const actions={
    love: sel.reversed?'与其把注意力放在对方会怎么做，不如先问自己：我在感情里真正想要的是什么？这个问题的答案，比任何外部行动都更重要。':'今天，在感情上做一件具体的事——不是等待，不是分析，而是一次真实的表达或行动。',
    career: sel.reversed?'找出一件你一直在拖延的职业决定，今天在内心给它一个答案——不是对别人，只是对自己先说清楚。':'今天，把那件你知道该做但一直在等"更好时机"的职业行动，拆解成最小的第一步并完成它。',
    money: sel.reversed?'今天，诚实检视一项你知道应该改变但一直在拖延的财务习惯——先承认它，再谈改变它。':'今天，做一件你拖延已久的财务小决定——不需要完美，只需要开始。',
    health: sel.reversed?'今天，给身体一件它真正需要的事——不是你"应该"做的健康计划，而是此刻它真正在请求的那件事。':'今天从一个最小的、真正可持续的健康改变开始——不是宏大的计划，而是今天就能做到的那件事。',
    family: sel.reversed?'今天，在某个家庭互动中，尝试一次不同的回应——不是以往的惯性，而是你真正想表达的那句话。':'今天，在家庭关系里做一件真实的表达——不要求对方改变，只是让对方感受到你的真实状态。',
    growth: sel.reversed?'今天，把那件你一直在回避去想的事写下来——不给任何人看，只是让它从你内心某个角落里出来，被你真正看见一次。':'今天，迈出那件你"知道应该做但还没做"的成长行动，哪怕只有20%的准备好，也够了。',
    general: sel.reversed?'今天，给自己一个诚实的时刻：对那件你一直在回避的事，先看见它，即使不解决，也先不再假装它不存在。':'今天，把下一步行动写成一句话，具体而可行——然后去做它，不是明天，是今天。',
  };
  return [
    `${elemIntro}——它不是随机的选择，而是此刻你最需要接收的那个信息。`,
    '',
    `${n}以「${kw}」的核心能量回应你的问题：${sdVal}。`,
    '',
    `── 关于「${q}」──`,
    '',
    `${qCtx[qtype]||qCtx.general}${insights[qtype]||insights.general}`,
    '',
    `❧ ${actions[qtype]||actions.general}`,
  ].join('\n');
}

// ── 选择之镜 (3-card choice A/B) ──
function buildChoiceReading(){
  const C=pickedCards,q=question;
  const elems=C.map(sel=>cardElem(sel.data));
  const qtype=detectQType(q);
  const n=i=>C[i].data.cn+(C[i].reversed?'（逆位）':'');
  const kw=i=>C[i].data.kw[0];
  const sdFn=i=>cardShortDesc(C[i]);
  const atmos=getElemAtmos(elems);
  const WEAVE=[
    `面对这个选择，两条路在牌面中展开。选项A由${n(0)}承载，带着「${kw(0)}」的能量——${sdFn(0)}。选项B则由${n(1)}呈现，以「${kw(1)}」作为底色——${sdFn(1)}。而无论你最终选哪条路，${n(2)}都在用「${kw(2)}」提示一件更深层的事：${sdFn(2)}。`,
    `${n(0)}为选项A定义了能量框架：「${kw(0)}」——${sdFn(0)}。${n(1)}为选项B带来了不同的质地：「${kw(1)}」——${sdFn(1)}。第三张牌${n(2)}不评判哪条路更好，它揭示的是超越选择本身的深层真相：「${kw(2)}」，${sdFn(2)}。`,
  ];
  const narrative=WEAVE[Math.floor(Math.random()*WEAVE.length)];
  const revA=C[0].reversed,revB=C[1].reversed;
  const CHOICE_DEPTH={
    love:{
      core: revA&&!revB?'选项A的感情能量在逆位中有某种阻碍，而选项B的能量相对顺畅。这不是"哪个更好"的裁决，而是对两条路此刻能量状态的如实呈现——阻碍不等于错误，有时那条更有阻力的路才是更需要被走的路。'
           :!revA&&revB?'选项A的感情能量相对开放，选项B则有某种需要先处理的内在议题。感情的选择里，并非能量更顺畅的路就是更正确的路。'
           :'两个选项在感情能量上都有其合理性——真正的问题不是"哪个更好"，而是"哪条路上的你，更接近你真实想要成为的样子"？',
      psych:'在感情的选择里，我们往往不是在选择"哪个更好"，而是在选择"哪个让我更害怕"。而那个让你更害怕的选项，有时恰好是更需要被选择的那个。',
      strength:'你还没充分使用的判断力：不要问"哪个更安全"，而是问"哪个选择过后，我不会在一年后后悔"？',
      action: C[2].reversed?'深层指引的逆位提示：两个选项背后有一件你还没有对自己诚实面对的事——先把它清楚地说出来，再做决定。':'做决定之前，先问自己：我的出发点是恐惧、期待、责任感，还是真正的渴望？答案不同，选择也会不同。',
    },
    career:{
      core:'在职业的十字路口，不要问"哪条更容易"，而要问"走哪条路的我，五年后会感谢今天的选择"？',
      psych:'职业选择的心理陷阱在于：我们往往用"稳定"掩盖"恐惧"，用"理性分析"掩盖"对失去现状的不舍"。两种伪装都不是好的决策基础。',
      strength:'你比你以为的更清楚哪条路对你来说更真实——那个在所有理性分析之前就已经存在的感受，值得被认真对待。',
      action:'把两个选项各自最坏的结果写下来，然后问自己：哪个坏结果我更能接受、更有能力应对？答案往往就在那里。',
    },
    general:{
      core:'牌面不给"正确答案"，因为两条路都有其内在的合理性。真正的问题不是"哪个更好"，而是"哪个更真实地属于你"。',
      psych:'在重要的人生选择里，我们的内心往往比大脑先知道答案——那个在理性分析之前就已经有的感受，值得被认真对待，而不是被压制。',
      strength:'你已经拥有做出这个决定所需的所有信息。你现在需要的不是更多分析，而是允许自己相信自己的判断。',
      action: C[2].reversed?'深层指引提示有某件事你还没有对自己完全诚实——先处理那件事，再做决定。':'把两个选项各自写在纸上，合上眼睛，感受"选了A"和"选了B"之后你身体的反应。身体的感受往往比头脑更诚实。',
    },
  };
  const F=CHOICE_DEPTH[qtype]||CHOICE_DEPTH.general;
  const depth=[
    `── 关于「${q}」的选择解读 ──`,
    '',
    F.core,
    '',
    F.psych,
    '',
    F.strength,
    '',
    `❧ ${F.action}`,
  ].join('\n');
  return [atmos,'',narrative,'',depth].join('\n');
}

// ── 五芒星阵 & 关系镜像 (5-card spreads) ──
function build5CardReading(){
  const C=pickedCards,q=question,sp=selectedSpread;
  const elems=C.map(sel=>cardElem(sel.data));
  const qtype=detectQType(q);
  const n=i=>C[i].data.cn+(C[i].reversed?'（逆位）':'');
  const kw=i=>C[i].data.kw[0];
  const sdFn=i=>cardShortDesc(C[i]);
  const atmos=getElemAtmos(elems);
  const reversed=C.filter(s=>s.reversed).length;
  const f=elems.filter(e=>e==='fire').length;
  const w=elems.filter(e=>e==='water').length;

  // Spread-specific organic narrative
  let narrative='';
  if(sp.id==='relationship'){
    const RN=[
      `关系的全貌在五张牌中展开。你此刻的状态由${n(0)}呈现——「${kw(0)}」，${sdFn(0)}。对方的处境由${n(1)}映射——「${kw(1)}」，${sdFn(1)}。处于两人之间的核心，是${n(2)}揭示的「${kw(2)}」：${sdFn(2)}。当前的阻碍由${n(3)}指出——${sdFn(3)}；而关系的走向，${n(4)}以「${kw(4)}」指示：${sdFn(4)}。`,
      `${n(0)}映照出你当下的能量——「${kw(0)}」，${sdFn(0)}。${n(1)}呈现对方的能量——「${kw(1)}」，${sdFn(1)}。两个人之间的核心由${n(2)}揭示：「${kw(2)}」，${sdFn(2)}。关系面临的挑战是${n(3)}所呈现的——${sdFn(3)}；前方的走向，${n(4)}指示为「${kw(4)}」：${sdFn(4)}。`,
    ];
    narrative=RN[Math.floor(Math.random()*RN.length)];
  } else {
    const SN=[
      `${n(0)}作为整个牌面的核心——「${kw(0)}」，${sdFn(0)}。以这个核心为基点：${n(1)}在近期过去留下了「${kw(1)}」的印记，${sdFn(1)}；${n(2)}在近期未来展开「${kw(2)}」的方向，${sdFn(2)}。已知因素由${n(3)}呈现——「${kw(3)}」，${sdFn(3)}；未知潜力由${n(4)}揭示——「${kw(4)}」，${sdFn(4)}。五张牌是一幅完整的处境图景。`,
      `五张牌的能量从中心向外辐射：核心是${n(0)}的「${kw(0)}」——${sdFn(0)}。时间轴上，近期过去留下「${kw(1)}」，${sdFn(1)}；近期未来正向「${kw(2)}」打开，${sdFn(2)}。可见的力量由${n(3)}呈现：「${kw(3)}」，${sdFn(3)}；潜藏的资源由${n(4)}揭示：「${kw(4)}」，${sdFn(4)}。`,
    ];
    narrative=SN[Math.floor(Math.random()*SN.length)];
  }

  // Deep analysis
  let core,psych,strength,action;
  if(sp.id==='relationship'){
    core= w>=3?'五张牌中水元素的叠加，说明这段关系高度情感化——双方都有深度的感受，但这种深度也意味着关系的伤口往往比表面更深，需要被更有意识地处理。'
         :reversed>=3?'多张逆位牌提示双方都有某种内在的受阻——不是因为缘分不够，而是各自都有一些未被处理的内在议题，正在影响关系的流动和质量。'
         :'两个人各自内在的状态，决定了关系的质量。关系是两面镜子——你在对方身上感受到的，往往也映射着你自己内心某个部分的状态。';
    psych= C[0].reversed&&!C[1].reversed?'你的逆位状态与对方的正位能量形成一种不对称——这可能意味着你在关系中承担了更多的情绪处理，而没有被等量地接收和照顾。你值得被更对等地对待。'
          :!C[0].reversed&&C[1].reversed?'对方的逆位状态提示他们正在经历某种内在的阻碍或转变，这可能并不直接关于你们的关系，但它确实影响着他们能够给予的质量。'
          :'从心理角度看，两人的能量状态相对对称——关键不是谁更努力，而是双方是否都愿意把彼此关系的真实状态放在台面上来面对。';
    strength=`关系镜像中最有杠杆效应的改变，往往来自你对自己那张牌的改变——${n(0)}所呈现的「${kw(0)}」。当你的状态发生真实的转变，关系的整体动态也会随之变化。`;
    action= C[4].reversed?'关系走向的逆位提示：与其专注于"结果"，不如关注此刻互动的质量。下一次对话，试着说一句你平时不会说出口的真实感受。'
           :`关系走向的「${kw(4)}」提示前方有开放的可能——它需要从真实的沟通开始：${C[3].reversed?'先正视当前的阻碍：'+sdFn(3)+'。':'说一件你一直想说但没说出口的事，哪怕只是一小步。'}`;
  } else {
    core= reversed>=3?'多张逆位牌提示这是一个需要先向内看的时刻——外部的局面正在等待内在的某种转化先发生，而不是反过来。'
         :`五芒星阵的核心由${n(0)}呈现：「${kw(0)}」，${sdFn(0)}。这是整个处境的根基——其他四个维度的能量都在围绕这个核心展开。`;
    psych= f>=2?'火元素在多张牌中出现，说明这个处境有强烈的行动驱动力——但分散的火容易消耗殆尽。聚焦而非铺开，是这个时刻最重要的心理功课。'
          :w>=2?'水元素的多次出现，说明情感与直觉在这个局面中扮演着比表面更重要的角色——那些还没被理性化的感受，往往包含了最重要的信息。'
          :'五张牌呈现的是一幅多维度的处境图景——你面对的不是一个可以被单一解法解决的问题，而是一个需要从多个层面同时整合的局面。';
    strength=`五芒星阵的未知潜力由${n(4)}呈现——「${kw(4)}」，${sdFn(4)}。这是你在当前处境中尚未被充分调动的资源，将它有意识地引入局面，可能是整个牌阵中最有杠杆效应的行动。`;
    action= C[2].reversed?`近期未来的逆位提示短期内有一段调整期——与其强行推进，不如先稳固核心：${sdFn(0)}。`
           :`近期未来的「${kw(2)}」正在显现——下一步最有效的行动是：把${n(2)}所呈现的方向，转化成一件这周内可以开始的具体事。`;
  }

  const depth=[
    `── 关于「${q}」的深层解读 ──`,
    '',
    core,
    '',
    psych,
    '',
    strength,
    '',
    `❧ ${action}`,
  ].join('\n');
  return [atmos,'',narrative,'',depth].join('\n');
}

// Retry image load up to 3× with exponential back-off before falling to SVG fallback
// Proxy returns 503 (not 404) on Wikimedia 429 — browsers don't cache 503 by default
function attachRetry(el, src, fallback){
  const maxTries=3;
  let n=0;
  function load(url){
    el.onerror=null;
    el.onerror=()=>{
      el.onerror=null;
      n++;
      if(n<maxTries){
        // Append cache-buster so the browser doesn't serve a cached error
        const sep=src.includes('?')?'&':'?';
        setTimeout(()=>load(src+sep+'_r='+n), 1500*n);
      } else {
        el.src=fallback;
      }
    };
    el.src=url;
  }
  load(src);
}

async function buildRevealPanel(){
  const box=document.getElementById('ai-reading-box');
  const status=document.getElementById('aiStatus');
  box.className='loading';
  status.textContent='✦ 占卜师正在凝视星盘……';

  // Try Claude API first; fall back to local generator
  let useLocal=false;
  let stream=null;
  try{
    const res=await fetch('/api/reading',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question,spreadName:selectedSpread.name,positions:selectedSpread.positions,cards:pickedCards.map((s,i)=>({cn:s.data.cn,en:s.data.en,reversed:s.reversed,pos:selectedSpread.positions[i]||`位置${i+1}`}))})
    });
    if(!res.ok)throw new Error(`HTTP ${res.status}`);
    stream=res.body.getReader();
  }catch(e){
    useLocal=true;
  }

  box.className='';box.textContent='';

  if(useLocal){
    status.textContent='✦ 来自星界的洞见';
    const text=buildLocalReading();
    await new Promise(done=>{
      let i=0;
      const tid=setInterval(()=>{
        // Type 2 chars at once for Chinese (still looks typewriter-like)
        box.textContent+=text.slice(i,i+2);
        i+=2;
        if(i>=text.length){
          box.textContent=text; // ensure exact final text
          clearInterval(tid);
          status.textContent='✦ 解读完成';
          done();
        }
      },28);
    });
  }else{
    status.textContent='✦ 来自星界的洞见（Claude AI）';
    const decoder=new TextDecoder();
    while(true){
      const {done,value}=await stream.read();
      if(done)break;
      box.textContent+=decoder.decode(value,{stream:true});
    }
    status.textContent='✦ 解读完成';
  }
}

document.getElementById('btnAgain').addEventListener('click',()=>{
  document.getElementById('qInput').value='';
  document.getElementById('qLeft').textContent='100';
  showScreen('s-question');
});
