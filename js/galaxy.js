'use strict';
/* ═══════════════════════════════════════════════════════════
   GALAXY SWIRL v2 — 螺旋星系宇宙背景
   三层画布架构：
     bgCvs   静态背景（星系盘面 + 螺旋臂星云带 + 核心）预渲染一次
     trailCvs 粒子拖尾层（半透明淡出，保留运动残影）
     galaxyCanvas 最终合成输出
═══════════════════════════════════════════════════════════ */
(function initGalaxy(){
  const cvs = document.getElementById('galaxyCanvas');
  if(!cvs) return;
  const ctx = cvs.getContext('2d');

  /* 离屏画布 */
  const bgCvs    = document.createElement('canvas');
  const bgCtx    = bgCvs.getContext('2d');
  const trailCvs = document.createElement('canvas');
  const trailCtx = trailCvs.getContext('2d');

  let W, H, CX, CY, MAX_R;

  /* ── 颜色表（含 RGB 数组，用于构造渐变） ── */
  const PAL = [
    { c:'#ffd700', v:[255,215,  0], t:0.36 },
    { c:'#a855f7', v:[168, 85,247], t:0.62 },
    { c:'#3b82f6', v:[ 59,130,246], t:0.80 },
    { c:'#c4b5fd', v:[196,181,253], t:0.92 },
    { c:'#f0eaff', v:[240,234,255], t:1.00 },
  ];
  function rnd(){ const r=Math.random(); for(const e of PAL) if(r<e.t) return e; return PAL[0]; }

  const N_ARMS   = 3;
  const SPIRAL_K = 0.60;
  const ARM_RGB  = [[255,215,0],[168,85,247],[59,130,246]];

  /* ══════════════════════════════════════════════════════
     1. 预渲染静态背景（resize 时重建一次）
  ══════════════════════════════════════════════════════ */
  function buildBackground(){
    bgCtx.clearRect(0, 0, W, H);
    bgCtx.fillStyle = '#05010d';
    bgCtx.fillRect(0, 0, W, H);

    /* ── 星系盘面：宽扁椭圆，高度压缩为 35% → 斜视角星系效果 ── */
    bgCtx.save();
    bgCtx.translate(CX, CY);
    bgCtx.scale(1.0, 0.35);
    const dR  = MAX_R * 1.10;
    const dGr = bgCtx.createRadialGradient(0,0,0, 0,0,dR);
    dGr.addColorStop(0,    'rgba(190,120,255,0.22)');
    dGr.addColorStop(0.25, 'rgba(130, 60,230,0.14)');
    dGr.addColorStop(0.55, 'rgba( 60, 20,150,0.07)');
    dGr.addColorStop(0.85, 'rgba( 20,  5, 60,0.03)');
    dGr.addColorStop(1,    'rgba(0,0,0,0)');
    bgCtx.fillStyle = dGr;
    bgCtx.beginPath();
    bgCtx.arc(0, 0, dR, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();

    /* ── 三条螺旋臂星云带：沿对数螺旋路径布置高斯光晕 ── */
    const STEPS = 16;
    for(let arm=0; arm<N_ARMS; arm++){
      const baseA   = (arm / N_ARMS) * Math.PI * 2;
      const [ar,ag,ab] = ARM_RGB[arm];
      for(let s=0; s<STEPS; s++){
        const t  = (s + 0.5) / STEPS;
        const r  = 55 + t * MAX_R * 0.85;
        const a  = baseA + Math.log(r / 45 + 1) * SPIRAL_K;
        const x  = CX + r * Math.cos(a);
        const y  = CY + r * Math.sin(a);
        // 光晕半径：随距离增大
        const bR = (32 + t * 110) * Math.min(W, H) / 720;
        // 不透明度：近核心处更亮
        const op = (0.18 - t * 0.08).toFixed(3);
        const gr = bgCtx.createRadialGradient(x, y, 0, x, y, bR);
        gr.addColorStop(0, `rgba(${ar},${ag},${ab},${op})`);
        gr.addColorStop(0.45, `rgba(${ar},${ag},${ab},${(op*0.4).toFixed(3)})`);
        gr.addColorStop(1,   'rgba(0,0,0,0)');
        bgCtx.fillStyle = gr;
        bgCtx.fillRect(0, 0, W, H);
      }
    }

    /* ── 额外交叉星云团（让两臂之间的空隙也有星云感） ── */
    const EXTRA = [
      { ox:.18, oy:-.10, rgb:[255,215,0],   op:.08, r:.22 },
      { ox:-.15, oy:.12, rgb:[168,85,247],  op:.08, r:.20 },
      { ox:.08, oy:.18,  rgb:[59,130,246],  op:.07, r:.18 },
    ];
    EXTRA.forEach(e=>{
      const x  = CX + e.ox * W;
      const y  = CY + e.oy * H;
      const br = Math.max(W,H) * e.r;
      const gr = bgCtx.createRadialGradient(x,y,0, x,y,br);
      gr.addColorStop(0, `rgba(${e.rgb[0]},${e.rgb[1]},${e.rgb[2]},${e.op})`);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      bgCtx.fillStyle = gr;
      bgCtx.fillRect(0, 0, W, H);
    });

    /* ── 银河核心：最亮区域 ── */
    const cR = Math.min(W, H) * 0.22;
    const cGr = bgCtx.createRadialGradient(CX, CY, 0, CX, CY, cR);
    cGr.addColorStop(0,    'rgba(255,248,185,0.32)');
    cGr.addColorStop(0.18, 'rgba(230,165,255,0.22)');
    cGr.addColorStop(0.45, 'rgba( 95, 40,190,0.10)');
    cGr.addColorStop(0.80, 'rgba( 30, 10, 80,0.04)');
    cGr.addColorStop(1,    'rgba(0,0,0,0)');
    bgCtx.fillStyle = cGr;
    bgCtx.fillRect(0, 0, W, H);
  }

  /* ══════════════════════════════════════════════════════
     2. 粒子系统
  ══════════════════════════════════════════════════════ */
  let particles = [];

  function buildParticles(){
    const N = 1100 + Math.floor(Math.random() * 150);
    particles = Array.from({ length: N }, () => {
      const arm   = Math.floor(Math.random() * N_ARMS);
      const r     = 45 + Math.pow(Math.random(), 0.55) * (MAX_R - 45);
      const baseA = (arm / N_ARMS) * Math.PI * 2;
      // 紧密螺旋臂 ±0.50 rad 散布，臂中心密度更高
      const spread = (Math.random() < 0.65 ? 0.25 : 0.55) * (Math.random() - 0.5) * 2;
      const angle = baseA + Math.log(r / 45 + 1) * SPIRAL_K + spread;
      // 微分角速度：内圈更快（顺时针）
      const omega = (0.00015 + 0.00022 * Math.pow(58 / r, 0.58)) * (0.78 + Math.random() * 0.44);
      const e = rnd();
      const ba = 0.22 + Math.random() * 0.62;
      return {
        r, angle, omega,
        size:      Math.random() < 0.06 ? 1.2 + Math.random() * 1.6 : 0.35 + Math.random() * 0.85,
        rgb:       e.v,
        color:     e.c,
        baseAlpha: ba,
        alpha:     ba,
        twSpd:     0.005 + Math.random() * 0.020,
        twOff:     Math.random() * Math.PI * 2,
      };
    });
  }

  /* ══════════════════════════════════════════════════════
     3. Resize
  ══════════════════════════════════════════════════════ */
  function resize(){
    W  = cvs.width  = bgCvs.width  = trailCvs.width  = window.innerWidth;
    H  = cvs.height = bgCvs.height = trailCvs.height = window.innerHeight;
    CX = W / 2;
    CY = H / 2;
    MAX_R = Math.hypot(W, H) * 0.52;
    buildBackground();
    buildParticles();
    // 初始化 trailCvs 为透明
    trailCtx.clearRect(0, 0, W, H);
  }

  /* ══════════════════════════════════════════════════════
     4. 粒子聚拢控制（洗牌动画钩子）
  ══════════════════════════════════════════════════════ */
  let convergingActive = false;
  let convergePct      = 0;

  window.GalaxyCtrl = {
    setConverge(on){
      convergingActive = !!on;
      if(!on) convergePct = 0;
    }
  };

  /* ══════════════════════════════════════════════════════
     5. 动画循环
  ══════════════════════════════════════════════════════ */
  let tick = 0;

  function frame(){
    tick++;

    /* ─ 收敛进度更新 ─ */
    if(convergingActive){
      convergePct = Math.min(1, convergePct + 0.009);
    }

    /* ─ trailCvs：聚拢时加深 fade，更快抹掉残影 ─ */
    const fadeA = (0.22 + convergePct * 0.42).toFixed(3);
    trailCtx.fillStyle = `rgba(5,1,13,${fadeA})`;
    trailCtx.fillRect(0, 0, W, H);

    /* ─ 更新并绘制粒子到 trailCvs ─ */
    particles.forEach(p => {
      /* 聚拢时加速公转 */
      p.angle += p.omega * (1 + convergePct * 5.5);
      p.alpha  = p.baseAlpha * (0.55 + 0.45 * Math.sin(tick * p.twSpd + p.twOff));

      /* 聚拢时视觉半径收缩（不改变存储的 p.r，动画结束后自动恢复） */
      const visualR = convergePct > 0
        ? p.r * (1 - Math.pow(convergePct, 0.60) * 0.88)
        : p.r;

      const x = CX + visualR * Math.cos(p.angle);
      const y = CY + visualR * Math.sin(p.angle);
      if(x < -40 || x > W + 40 || y < -40 || y > H + 40) return;

      /* 切线方向条纹（顺时针 = angle + π/2） */
      const tang = p.angle + Math.PI / 2;
      const sLen = p.size * (2.8 + visualR / 190);
      const [R,G,B] = p.rgb;
      const aStr   = p.alpha.toFixed(3);

      const grad = trailCtx.createLinearGradient(
        x, y,
        x - Math.cos(tang) * sLen,
        y - Math.sin(tang) * sLen
      );
      grad.addColorStop(0, `rgba(${R},${G},${B},${aStr})`);
      grad.addColorStop(1, `rgba(${R},${G},${B},0)`);

      trailCtx.beginPath();
      trailCtx.moveTo(x, y);
      trailCtx.lineTo(x - Math.cos(tang) * sLen, y - Math.sin(tang) * sLen);
      trailCtx.strokeStyle = grad;
      trailCtx.lineWidth   = p.size * 0.90;
      trailCtx.lineCap     = 'round';
      trailCtx.globalAlpha = 1;
      trailCtx.stroke();

      /* 亮星：实心圆 + 柔光晕 */
      if(p.size > 1.2){
        trailCtx.globalAlpha = p.alpha * 0.90;
        trailCtx.fillStyle   = p.color;
        trailCtx.beginPath();
        trailCtx.arc(x, y, p.size * 0.65, 0, Math.PI * 2);
        trailCtx.fill();

        trailCtx.globalAlpha = p.alpha * 0.13;
        trailCtx.beginPath();
        trailCtx.arc(x, y, p.size * 3.4, 0, Math.PI * 2);
        trailCtx.fill();
      }
    });
    trailCtx.globalAlpha = 1;

    /* ─ 合成到主画布：bg + trail ─ */
    ctx.drawImage(bgCvs,    0, 0);
    ctx.drawImage(trailCvs, 0, 0);

    requestAnimationFrame(frame);
  }

  /* ── 启动 ── */
  function start(){
    resize();
    ctx.drawImage(bgCvs, 0, 0); // 第一帧先显示静态背景
    requestAnimationFrame(frame);
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
  window.addEventListener('resize', resize, { passive: true });

})();
