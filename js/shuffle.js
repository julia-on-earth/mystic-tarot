'use strict';
/* ═══════════════════════════════════════════════════════════
   SHUFFLE ANIMATION — 三阶段洗牌过渡动画
   Phase 1 · 900 ms  粒子聚拢 + 牌面从四方凝聚
   Phase 2 · 2500 ms 交错洗牌（慢→快→慢）+ 流光 + 文字呼吸
   Phase 3 · 850 ms  扇形爆破 → 牌环显现
═══════════════════════════════════════════════════════════ */
(function(){

/* ── Timing ── */
const P1 = 900, P2 = 2500, P3 = 850;
const TOT = P1 + P2 + P3;

/* ── Card geometry ── */
const CW = 80, CH = 128, CR = 9;

/* ── Easing helpers ── */
const eio  = t => t < .5 ? 2*t*t : -1+(4-2*t)*t;
const eo   = t => 1-(1-t)*(1-t);
const lerp = (a,b,t) => a+(b-a)*t;
const clamp= (v,lo,hi) => Math.max(lo, Math.min(hi, v));

/* ══════════════════════════════════════════════════════════
   CARD DRAWING
══════════════════════════════════════════════════════════ */
function rrPath(ctx, cx, cy, w, h, r){
  const x = cx - w/2, y = cy - h/2;
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.arcTo(x+w, y,   x+w, y+h, r);
  ctx.arcTo(x+w, y+h, x,   y+h, r);
  ctx.arcTo(x,   y+h, x,   y,   r);
  ctx.arcTo(x,   y,   x+w, y,   r);
  ctx.closePath();
}

function drawCard(ctx, cx, cy, rot, alpha, glow){
  if(alpha <= 0.005) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(cx, cy);
  ctx.rotate(rot);

  /* Outer glow halo */
  ctx.shadowColor = `rgba(212,175,55,${(glow*.85).toFixed(3)})`;
  ctx.shadowBlur  = 14 + glow * 34;

  /* Card fill */
  rrPath(ctx, 0, 0, CW, CH, CR);
  const bg = ctx.createLinearGradient(-CW/2,-CH/2, CW/2, CH/2);
  bg.addColorStop(0,   'rgba(16,8,36,.97)');
  bg.addColorStop(.50, 'rgba(22,12,46,.97)');
  bg.addColorStop(1,   'rgba(10,5,26,.97)');
  ctx.fillStyle = bg;
  ctx.fill();

  /* Outer border */
  ctx.shadowBlur = 0;
  rrPath(ctx, 0, 0, CW, CH, CR);
  ctx.strokeStyle = `rgba(212,175,55,${(0.28+glow*.55).toFixed(3)})`;
  ctx.lineWidth   = 1;
  ctx.stroke();

  /* Inner hairline border */
  rrPath(ctx, 0, 0, CW-10, CH-10, CR-4);
  ctx.strokeStyle = `rgba(212,175,55,${(0.08+glow*.14).toFixed(3)})`;
  ctx.lineWidth   = 0.5;
  ctx.stroke();

  /* Back pattern — clipped to card interior */
  ctx.save();
  rrPath(ctx, 0, 0, CW-2, CH-2, CR-1);
  ctx.clip();

  const pa = 0.08 + glow * 0.16;
  ctx.strokeStyle = `rgba(212,175,55,${pa.toFixed(3)})`;
  ctx.lineWidth   = 0.45;
  ctx.shadowBlur  = 0;

  /* Radial spokes × 12 */
  for(let i = 0; i < 12; i++){
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 5,  Math.sin(a) * 5);
    ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
    ctx.stroke();
  }
  /* Concentric ovals */
  [20, 30].forEach(ry => {
    ctx.beginPath();
    ctx.ellipse(0, 0, ry * 0.60, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  /* Centre dot */
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(212,175,55,${(pa * 1.6).toFixed(3)})`;
  ctx.fill();

  ctx.restore(); // clip
  ctx.restore(); // translate + rotate + alpha
}

/* ══════════════════════════════════════════════════════════
   FLUID LIGHT STREAMERS  (orbit around cards during shuffle)
══════════════════════════════════════════════════════════ */
const STREAKS = Array.from({length: 16}, () => ({
  angle : Math.random() * Math.PI * 2,
  omega : 0.022 + Math.random() * 0.032,
  r     : 22 + Math.random() * 60,
  len   : 16 + Math.random() * 36,
  tilt  : 0.50 + Math.random() * 0.25,   // ellipse y-scale
}));

function drawStreaks(ctx, CX, CY, intensity){
  if(intensity < 0.02) return;
  ctx.save();
  STREAKS.forEach(s => {
    s.angle += s.omega;
    const x1 = CX + Math.cos(s.angle) * s.r;
    const y1 = CY + Math.sin(s.angle) * s.r * s.tilt;
    const ta  = s.angle + 0.20;
    const x2  = CX + Math.cos(ta) * (s.r + s.len);
    const y2  = CY + Math.sin(ta) * (s.r + s.len) * s.tilt;
    const g   = ctx.createLinearGradient(x1, y1, x2, y2);
    const a   = (intensity * 0.48).toFixed(3);
    g.addColorStop(0, `rgba(212,175,55,${a})`);
    g.addColorStop(1, 'rgba(212,175,55,0)');
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = g;
    ctx.lineWidth   = 0.5 + intensity * 0.6;
    ctx.globalAlpha = 1;
    ctx.stroke();
  });
  ctx.restore();
}

/* ══════════════════════════════════════════════════════════
   SHUFFLE CHOREOGRAPHY  (Phase 2, raw ∈ [0,1])
══════════════════════════════════════════════════════════ */
function shuffleCards(raw, CX, CY){
  const GAP = CW * 0.58;

  /* 0.00–0.12 : gentle initial fan */
  if(raw < 0.12){
    const t = eio(raw / 0.12);
    return [0,1,2].map(i => ({
      x: CX + (i-1)*GAP*t, y: CY,
      rot: (i-1)*0.14*t,
      alpha: 1, glow: 0.48,
    }));
  }

  /* 0.82–1.00 : settle back to centre stack */
  if(raw > 0.82){
    const t = eio((raw - 0.82) / 0.18);
    return [0,1,2].map(i => ({
      x: CX + (i-1)*GAP*(1-t), y: CY,
      rot: (i-1)*0.14*(1-t),
      alpha: 1, glow: 0.48 + 0.35*(1-t),
    }));
  }

  /* 0.12–0.82 : rapid riffle interleave (3 cycles) */
  const zone = (raw - 0.12) / 0.70;          // 0→1 within rapid zone
  const spd  = Math.sin(zone * Math.PI);       // speed envelope  peak at 0.5
  const cyc  = zone * 3;                       // 3 shuffle cycles
  const phi  = (cyc % 1) * Math.PI * 2;       // phase within current cycle

  return [0,1,2].map(i => {
    const off    = (i / 3) * Math.PI * 2;
    const wobble = Math.sin(phi + off) * GAP * (0.30 + spd * 0.72);
    const lift   = -Math.abs(Math.sin(phi * 0.5 + off)) * 16 * spd;
    const spin   =  Math.cos(phi + off) * 0.22 * spd;
    return {
      x: CX + wobble, y: CY + lift,
      rot: spin,
      alpha: 1,
      glow: 0.38 + spd * 0.58,
    };
  });
}

/* ══════════════════════════════════════════════════════════
   ENTRY POINT
══════════════════════════════════════════════════════════ */
/**
 * start(onReady, onComplete)
 *   onReady    — fired at the start of Phase 3 (show s-pick ring behind overlay)
 *   onComplete — fired after overlay fully dissolves
 */
function start(onReady, onComplete){
  const W  = window.innerWidth,  H  = window.innerHeight;
  const CX = W / 2,              CY = H / 2;

  /* ── Overlay wrapper ── */
  const el = document.createElement('div');
  el.id = 'shuffle-overlay';
  Object.assign(el.style, {
    position:'fixed', top:'0', left:'0',
    width:'100%', height:'100%',
    zIndex:'200', pointerEvents:'all',
  });

  /* ── Canvas ── */
  const cvs = document.createElement('canvas');
  cvs.width = W; cvs.height = H;
  Object.assign(cvs.style, {
    position:'absolute', top:'0', left:'0',
    width:'100%', height:'100%',
  });
  el.appendChild(cvs);

  /* ── Text label ── */
  const lbl = document.createElement('div');
  lbl.textContent = '宇宙正在为你洗牌……';
  Object.assign(lbl.style, {
    position  : 'absolute',
    bottom    : Math.round(H * 0.26) + 'px',
    left      : '50%',
    transform : 'translateX(-50%)',
    fontFamily: "'PingFang SC','Noto Sans SC',sans-serif",
    fontSize  : '13px',
    fontWeight: '200',
    letterSpacing: '.48em',
    whiteSpace: 'nowrap',
    color     : 'rgba(240,215,120,0)',
    textShadow: '0 0 22px rgba(212,175,55,.45)',
    pointerEvents:'none',
  });
  el.appendChild(lbl);
  document.body.appendChild(el);

  const ctx = cvs.getContext('2d');

  /* ── Kick galaxy convergence ── */
  if(window.GalaxyCtrl) window.GalaxyCtrl.setConverge(true);
  /* Stop pulling after Phase 1 + a little extra */
  setTimeout(() => {
    if(window.GalaxyCtrl) window.GalaxyCtrl.setConverge(false);
  }, P1 + 500);

  let t0 = null;
  let readyFired = false;

  /* ── Animation loop ── */
  function frame(ts){
    if(!t0) t0 = ts;
    const ms = Math.min(ts - t0, TOT + 80);

    ctx.clearRect(0, 0, W, H);

    /* ─ Darkness veil ─ */
    let veilA;
    if(ms < P1)          veilA = 0.78 * eio(ms / P1);
    else if(ms < P1+P2)  veilA = 0.78;
    else                 veilA = 0.78 * (1 - eo((ms - P1 - P2) / P3));
    ctx.fillStyle = `rgba(3,0,10,${veilA.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);

    /* ─ Card states ─ */
    let cards;

    if(ms < P1){
      /* Phase 1 — cards coalesce in from scattered directions */
      const t = eio(ms / P1);
      const dirs = [-2.05, -Math.PI / 2, -Math.PI + 0.45];
      cards = dirs.map((a, i) => {
        const d = lerp(W * 0.52, 0, t);
        return {
          x   : CX + Math.cos(a) * d,
          y   : CY + Math.sin(a) * d * 0.54,
          rot : (i - 1) * 0.30 * (1 - t),
          alpha: eio(t),
          glow : 0.12 + t * 0.42,
        };
      });

    } else if(ms < P1 + P2){
      /* Phase 2 — shuffle */
      const raw = (ms - P1) / P2;
      cards = shuffleCards(raw, CX, CY);

      /* Fluid streaks — ramp in/out */
      const zone = raw;
      const strInt = zone < 0.14 ? zone / 0.14
                   : zone > 0.78 ? (1 - zone) / 0.22
                   : 1;
      drawStreaks(ctx, CX, CY, strInt * 0.92);

    } else {
      /* Phase 3 — peacock fan-out */
      if(!readyFired){
        readyFired = true;
        if(onReady) onReady();
      }

      const t = eo((ms - P1 - P2) / P3);
      const fanX = W * 0.25, fanY = H * 0.06;
      const finals = [
        { x: CX - fanX,       y: CY + fanY,    rot: -0.32 },
        { x: CX,              y: CY - fanY*.35, rot:  0    },
        { x: CX + fanX,       y: CY + fanY,    rot:  0.32 },
      ];
      const base = shuffleCards(1.0, CX, CY);
      cards = base.map((b, i) => ({
        x    : lerp(b.x,   finals[i].x,   t),
        y    : lerp(b.y,   finals[i].y,   t),
        rot  : lerp(b.rot, finals[i].rot, t),
        alpha: Math.pow(1 - t, 1.55),
        glow : b.glow * (1 - t),
      }));

      /* Soft white bloom — peaks at mid fan */
      const bloom = Math.sin(t * Math.PI) * 0.24;
      if(bloom > 0.01){
        const g = ctx.createRadialGradient(
          CX, CY, 0, CX, CY, Math.max(W, H) * 0.58
        );
        g.addColorStop(0,    `rgba(255,248,220,${bloom.toFixed(3)})`);
        g.addColorStop(0.32, `rgba(230,200,120,${(bloom*0.38).toFixed(3)})`);
        g.addColorStop(1,    'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
    }

    /* ─ Draw cards back→front ─ */
    [...cards].reverse().forEach(c =>
      drawCard(ctx, c.x, c.y, c.rot, c.alpha, c.glow)
    );

    /* ─ Text label (Phase 2 only) ─ */
    if(ms > P1 && ms < P1 + P2){
      const raw     = (ms - P1) / P2;
      const fadeIn  = raw < 0.12 ? raw / 0.12 : 1;
      const fadeOut = raw > 0.82 ? (1 - raw) / 0.18 : 1;
      const breathe = 0.58 + 0.42 * Math.sin(ms * 0.0030);
      const a = (fadeIn * fadeOut * breathe * 0.82).toFixed(3);
      lbl.style.color = `rgba(240,215,120,${a})`;
    } else {
      lbl.style.color = 'rgba(240,215,120,0)';
    }

    if(ms < TOT){
      requestAnimationFrame(frame);
    } else {
      /* Dissolve overlay, then fire completion callback */
      el.style.transition = 'opacity .32s ease';
      el.style.opacity    = '0';
      setTimeout(() => {
        el.remove();
        if(onComplete) onComplete();
      }, 340);
    }
  }

  requestAnimationFrame(frame);
}

window.ShuffleAnim = { start };
})();
