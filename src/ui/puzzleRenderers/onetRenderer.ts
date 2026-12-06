import {
  CREATURE_ONET_SPECIES,
  CreatureOnetEngine,
  getVisualOnetShiftSpec,
} from '../../sim/puzzleArcadeEngine';
import { sharedMinigameViewport } from '../minigameViewControls';
import {
  applyPerfShadow,
  clearPerfShadow,
  drawParlorTabletopBackdrop,
  drawRoundedRect,
  PuzzleArcadeRenderHost,
} from './sharedCanvasHelpers';

// --------------------------------------------------------------------------
// RENDERER: CLASSIC MAGICAL CREATURES ONET CONNECT ("NỐI HÌNH SINH VẬT HUYỀN BÍ")
// --------------------------------------------------------------------------

export function drawUnicornSanctuaryBackdrop(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
): void {
  ctx.save();
  const isYule = host.isYuleSkinActive();
  const img = host.unicornLakeBgImage;
  if (img && img.complete && img.naturalWidth > 0) {
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
    const scrim = ctx.createLinearGradient(0, 0, 0, h);
    if (isYule) {
      scrim.addColorStop(0, 'rgba(6, 38, 28, 0.58)');
      scrim.addColorStop(0.5, 'rgba(10, 48, 36, 0.44)');
      scrim.addColorStop(1, 'rgba(28, 12, 16, 0.62)');
    } else {
      scrim.addColorStop(0, 'rgba(15, 36, 42, 0.52)');
      scrim.addColorStop(0.5, 'rgba(20, 44, 38, 0.42)');
      scrim.addColorStop(1, 'rgba(24, 18, 12, 0.62)');
    }
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, h);
  } else {
    drawParlorTabletopBackdrop(host, ctx, w, h);
  }
  ctx.restore();
}

export function drawCreatureOnetScene(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  engine: CreatureOnetEngine
): void {
  const m = host.computeOnetBoardMetrics(engine);
  const shiftTag = host.root.querySelector('#paOnetShiftTag') as HTMLElement | null;
  if (shiftTag) {
    const visualShift = getVisualOnetShiftSpec(
      engine.shiftMode,
      m.transposed,
      sharedMinigameViewport.getState('blocks').boardQuarterTurns
    );
    if (shiftTag.dataset.shiftRaw !== visualShift.badgeVi) {
      shiftTag.dataset.shiftRaw = visualShift.badgeVi;
      shiftTag.textContent = visualShift.badgeVi;
    }
  }
  const now = performance.now();
  const isSandbox = host.isSandboxMode();

  // 0. Classic Pikachu Sharp Rectangular Countdown Timer Bar right above the Board Tray
  ctx.save();
  const barBg = ctx.createLinearGradient(0, m.timerBarY, 0, m.timerBarY + m.timerBarH);
  barBg.addColorStop(0, 'rgba(20, 29, 25, 0.95)');
  barBg.addColorStop(1, 'rgba(10, 15, 13, 0.98)');
  ctx.fillStyle = barBg;
  applyPerfShadow(ctx, 'rgba(0, 0, 0, 0.35)', 5, 1.5);
  ctx.fillRect(m.timerBarX, m.timerBarY, m.timerBarW, m.timerBarH);
  clearPerfShadow(ctx);
  ctx.lineWidth = 0.85;
  ctx.strokeStyle =
    !isSandbox && engine.isTimeCritical ? 'rgba(239, 68, 68, 0.9)' : 'rgba(217, 119, 6, 0.72)';
  ctx.strokeRect(m.timerBarX + 0.5, m.timerBarY + 0.5, m.timerBarW - 1, m.timerBarH - 1);

  const ratio = isSandbox ? 1 : engine.timeProgressRatio;
  const timeText = isSandbox ? '⏱ ∞' : `⏱ ${engine.formatRemainingTime()}`;
  const sizeText = `${engine.rows}×${engine.cols}`;
  ctx.font = '700 11px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  const leftLabelW = Math.ceil(ctx.measureText(timeText).width) + 14;
  const rightLabelW = Math.ceil(ctx.measureText(sizeText).width) + 12;

  ctx.fillStyle =
    !isSandbox && engine.isTimeCritical
      ? 0.5 + 0.5 * Math.sin(now * 0.014) > 0.45
        ? '#fecaca'
        : '#ef4444'
      : '#fef3c7';
  ctx.textAlign = 'left';
  ctx.fillText(timeText, m.timerBarX + 7, m.timerBarY + m.timerBarH * 0.5 + 0.5);

  ctx.fillStyle = 'rgba(253, 230, 138, 0.88)';
  ctx.textAlign = 'right';
  ctx.fillText(sizeText, m.timerBarX + m.timerBarW - 7, m.timerBarY + m.timerBarH * 0.5 + 0.5);

  const trackX = m.timerBarX + leftLabelW;
  const trackW = Math.max(48, m.timerBarW - leftLabelW - rightLabelW);
  const trackH = 8;
  const trackY = m.timerBarY + (m.timerBarH - trackH) * 0.5;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
  ctx.fillRect(trackX, trackY, trackW, trackH);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 0.6;
  ctx.strokeRect(trackX, trackY, trackW, trackH);

  if (ratio > 0.004) {
    const fillW = Math.max(2, Math.min(trackW, trackW * ratio));
    const fillGrad = ctx.createLinearGradient(trackX, trackY, trackX, trackY + trackH);
    if (!isSandbox && engine.isTimeCritical) {
      const pulseRed = 0.72 + 0.28 * Math.sin(now * 0.016);
      fillGrad.addColorStop(0, `rgba(252, 165, 165, ${pulseRed.toFixed(2)})`);
      fillGrad.addColorStop(1, `rgba(220, 38, 38, ${pulseRed.toFixed(2)})`);
    } else if (ratio <= 0.5) {
      fillGrad.addColorStop(0, '#fde047');
      fillGrad.addColorStop(1, '#d97706');
    } else {
      fillGrad.addColorStop(0, '#4ade80');
      fillGrad.addColorStop(1, '#16a34a');
    }
    ctx.fillStyle = fillGrad;
    ctx.fillRect(trackX, trackY, fillW, trackH);

    // Crisp top highlight strip
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.fillRect(trackX, trackY, fillW, trackH * 0.38);
  }
  ctx.restore();

  // 1. Classic Pikachu Sharp Rectangular Dark Recessed Board Tray (thin border, zero rounded corners)
  const isYuleOnet = host.isYuleSkinActive();
  ctx.save();
  const trayGrad = ctx.createLinearGradient(0, m.frameY, 0, m.frameY + m.frameH);
  if (isYuleOnet) {
    trayGrad.addColorStop(0, 'rgba(9, 44, 29, 0.95)');
    trayGrad.addColorStop(0.5, 'rgba(6, 32, 22, 0.96)');
    trayGrad.addColorStop(1, 'rgba(15, 23, 42, 0.97)');
  } else {
    trayGrad.addColorStop(0, 'rgba(17, 25, 22, 0.94)');
    trayGrad.addColorStop(0.5, 'rgba(12, 18, 16, 0.95)');
    trayGrad.addColorStop(1, 'rgba(8, 13, 12, 0.97)');
  }
  ctx.fillStyle = trayGrad;
  applyPerfShadow(ctx, 'rgba(0, 0, 0, 0.48)', 10, 3);
  ctx.fillRect(m.frameX, m.frameY, m.frameW, m.frameH);
  clearPerfShadow(ctx);
  ctx.lineWidth = isYuleOnet ? 1.5 : 1;
  ctx.strokeStyle = isYuleOnet ? 'rgba(251, 191, 36, 0.88)' : 'rgba(217, 119, 6, 0.78)';
  ctx.strokeRect(m.frameX + 0.5, m.frameY + 0.5, m.frameW - 1, m.frameH - 1);

  // Subtle hairline inner corridor guide along the 1-cell walkable outer border
  ctx.strokeStyle = isYuleOnet ? 'rgba(186, 230, 253, 0.28)' : 'rgba(251, 191, 36, 0.16)';
  ctx.lineWidth = 0.65;
  ctx.strokeRect(m.originX - 2, m.originY - 2, m.boardW + 4, m.boardH + 4);
  ctx.restore();

  const activeRev =
    host.inspectingTurningPoint && engine.status === 'won'
      ? engine.getTurningPointReview()
      : null;

  // 2. Classic Sharp-Cornered Rectangular 3D Tiles (with smooth gravity/shift sliding)
  for (let r = 0; r < engine.rows; r++) {
    for (let c = 0; c < engine.cols; c++) {
      const dr = m.transposed ? c : r;
      const dc = m.transposed ? r : c;
      let cx = m.originX + dc * m.cellW;
      let cy = m.originY + dr * m.cellH;
      const spId = engine.grid[r][c];

      if (!spId) {
        continue;
      }

      const slide = host.onetSlideAnims.get(`${r},${c}`);
      if (slide && slide.age < slide.duration) {
        const p = Math.min(1, Math.max(0, slide.age / slide.duration));
        const ease = 1 - (1 - p) * (1 - p);
        const fromDr = m.transposed ? slide.fromC : slide.fromR;
        const fromDc = m.transposed ? slide.fromR : slide.fromC;
        const fromX = m.originX + fromDc * m.cellW;
        const fromY = m.originY + fromDr * m.cellH;
        cx = fromX + (cx - fromX) * ease;
        cy = fromY + (cy - fromY) * ease;
      }

      const spDef = CreatureOnetEngine.getSpeciesDef(spId);
      const isSel = Boolean(
        engine.selected && engine.selected.r === r && engine.selected.c === c
      );
      const isHinted = Boolean(
        engine.hintPair &&
          ((engine.hintPair[0].r === r && engine.hintPair[0].c === c) ||
            (engine.hintPair[1].r === r && engine.hintPair[1].c === c))
      );
      const isHov = Boolean(
        (host.onetHoverCell && host.onetHoverCell.r === r && host.onetHoverCell.c === c) ||
          (host.onetCursorCell && host.onetCursorCell.r === r && host.onetCursorCell.c === c)
      );
      const isBlocked =
        host.onetBlockedFlash &&
        host.onetBlockedFlash.r === r &&
        host.onetBlockedFlash.c === c;

      drawCreatureOnetCard(
        host,
        ctx,
        cx,
        cy,
        m.cellW,
        m.cellH,
        spDef,
        isSel,
        isHinted,
        isHov,
        Boolean(isBlocked),
        now
      );
    }
  }

  // Highlight TurningPointReview cells when inspecting Gương Chiếu Hậu Pháp Thuật
  if (activeRev) {
    ctx.save();
    for (const hc of activeRev.highlightCells) {
      const dr = m.transposed ? hc.c : hc.r;
      const dc = m.transposed ? hc.r : hc.c;
      const hx = m.originX + dc * m.cellW;
      const hy = m.originY + dr * m.cellH;
      ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
      ctx.fillRect(hx + 1, hy + 1, m.cellW - 2, m.cellH - 2);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#fde047';
      ctx.strokeRect(hx + 1, hy + 1, m.cellW - 2, m.cellH - 2);
    }
    ctx.restore();
  }

  // 3. Hint Preview Polyline (if player used 🔍 Dò)
  if (engine.hintPath && engine.hintPath.length >= 2) {
    const hPts = engine.hintPath.map((wp) => host.onetPointToPixel(wp, engine, m));
    const pulse = 0.6 + 0.35 * Math.sin(now * 0.009);
    ctx.save();
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = -(now * 0.032);
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = `rgba(239, 68, 68, ${pulse.toFixed(2)})`;
    ctx.beginPath();
    ctx.moveTo(hPts[0].x, hPts[0].y);
    for (let i = 1; i < hPts.length; i++) {
      ctx.lineTo(hPts[i].x, hPts[i].y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // 4. Iconic Classic Pikachu 2003 Crimson-Red Electric Connection Line (<= 3 orthogonal segments)
  for (const beam of host.onetBeams) {
    if (beam.points.length < 2) continue;
    const t = Math.min(1, beam.age / beam.duration);
    const alpha = Math.max(0, 1 - t * t);
    ctx.save();
    ctx.lineCap = 'square';
    ctx.lineJoin = 'miter';

    // Outer electric glow (Yule golden-ice starlight vs Classic crimson-red)
    applyPerfShadow(ctx, isYuleOnet ? '#f59e0b' : '#dc2626', 10, 0);
    ctx.strokeStyle = isYuleOnet ? '#f59e0b' : '#dc2626';
    ctx.globalAlpha = alpha * 0.9;
    ctx.lineWidth = 6.2 * (1 - t * 0.3);
    ctx.beginPath();
    ctx.moveTo(beam.points[0].x, beam.points[0].y);
    for (let i = 1; i < beam.points.length; i++) {
      ctx.lineTo(beam.points[i].x, beam.points[i].y);
    }
    ctx.stroke();

    // Mid vivid body
    clearPerfShadow(ctx);
    ctx.strokeStyle = isYuleOnet ? '#38bdf8' : '#ef4444';
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 3.6 * (1 - t * 0.25);
    ctx.stroke();

    // Hot core
    ctx.strokeStyle = isYuleOnet ? '#fffbeb' : '#fff1f2';
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 1.5 * (1 - t * 0.25);
    ctx.stroke();

    // Crisp spark nodes at endpoints & 90° turns
    for (const pt of beam.points) {
      const outerR = 3.6 * (1 - t * 0.35);
      const innerR = 1.7 * (1 - t * 0.35);
      ctx.fillStyle = isYuleOnet ? '#fbbf24' : '#ef4444';
      ctx.fillRect(pt.x - outerR, pt.y - outerR, outerR * 2, outerR * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(pt.x - innerR, pt.y - innerR, innerR * 2, innerR * 2);
    }

    if (!isSandbox && beam.bonusTimeSec && beam.bonusTimeSec > 0) {
      const endPt = beam.points[beam.points.length - 1];
      const riseY = endPt.y - 8 - t * 18;
      ctx.globalAlpha = Math.max(0, Math.min(1, (1 - t) * 1.35));
      ctx.font = '800 12px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(15, 23, 18, 0.92)';
      const label = `+${Math.round(beam.bonusTimeSec)}s`;
      ctx.strokeText(label, endPt.x, riseY);
      ctx.fillStyle = '#4ade80';
      ctx.fillText(label, endPt.x, riseY);
    }
    ctx.restore();
  }
}

export function drawCreatureOnetCard(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cellW: number,
  cellH: number,
  spDef: (typeof CREATURE_ONET_SPECIES)[number],
  isSelected: boolean,
  isHinted: boolean,
  isHovered: boolean,
  isBlockedFlash: boolean,
  nowMs: number
): void {
  // Classic Pikachu 2003 sharp-cornered rectangular tile with thin hairline border & subtle bevel
  const seam = 0.25;
  let bx = x + seam;
  const by = y + seam;
  const bw = cellW - seam * 2;
  const bh = cellH - seam * 2;
  const lipRight = 1.1;
  const lipBottom = 1.6;

  if (isBlockedFlash) {
    bx += Math.sin(nowMs * 0.065) * 2.5;
  }

  ctx.save();

  // 1. Subtle 3D bottom-right bevel base (sharp 90° rectangle, zero rounded corners)
  ctx.fillStyle = isBlockedFlash
    ? '#991b1b'
    : isSelected
      ? '#15803d'
      : isHinted
        ? '#b45309'
        : '#b09a72';
  ctx.fillRect(bx, by, bw, bh);

  // 2. Top-left ivory-cream tile face (sharp 90° rectangle)
  const faceW = Math.max(4, bw - lipRight);
  const faceH = Math.max(4, bh - lipBottom);
  const faceGrad = ctx.createLinearGradient(bx, by, bx, by + faceH);
  if (isBlockedFlash) {
    faceGrad.addColorStop(0, '#fee2e2');
    faceGrad.addColorStop(1, '#fecaca');
  } else if (isSelected) {
    faceGrad.addColorStop(0, '#dcfce7');
    faceGrad.addColorStop(1, '#86efac');
  } else if (isHinted) {
    const p = 0.5 + 0.5 * Math.sin(nowMs * 0.01);
    faceGrad.addColorStop(0, '#fefce8');
    faceGrad.addColorStop(1, p > 0.5 ? '#fde047' : '#fef08a');
  } else if (isHovered) {
    faceGrad.addColorStop(0, '#ffffff');
    faceGrad.addColorStop(1, '#f8f0dc');
  } else {
    faceGrad.addColorStop(0, spDef.bgTop);
    faceGrad.addColorStop(1, spDef.bgBot);
  }
  ctx.fillStyle = faceGrad;
  ctx.fillRect(bx, by, faceW, faceH);

  // 3. Delicate 0.8px top & left white bevel highlight
  ctx.beginPath();
  ctx.moveTo(bx + 0.6, by + faceH - 0.6);
  ctx.lineTo(bx + 0.6, by + 0.6);
  ctx.lineTo(bx + faceW - 0.6, by + 0.6);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 4. Thin crisp outer tile border (square corners)
  const isYuleTile = host.isYuleSkinActive();
  if (isYuleTile && !isBlockedFlash) {
    ctx.fillStyle = 'rgba(240, 249, 255, 0.88)';
    ctx.fillRect(bx + 0.8, by + 0.8, Math.max(2, faceW - 1.6), Math.min(3.2, faceH * 0.11));
  }
  ctx.lineWidth = isSelected || isHinted ? 1.35 : isHovered ? 0.95 : 0.6;
  ctx.strokeStyle = isBlockedFlash
    ? '#dc2626'
    : isSelected
      ? '#16a34a'
      : isHinted
        ? '#dc2626'
        : isHovered
          ? '#d97706'
          : isYuleTile
            ? '#14532d'
            : '#7c6848';
  ctx.strokeRect(bx, by, bw, bh);

  // 5. Crisp Hang Sóc Creature / Magical Item Sprite centered cleanly on the sharp tile
  const spr = host.getSpriteImage(spDef.spriteKey);
  if (spr) {
    const maxW = (faceW - 1.6) * 0.9;
    const maxH = (faceH - 1.6) * 0.9;
    const aspect = spr.naturalWidth / Math.max(1, spr.naturalHeight);
    let dw = maxW;
    let dh = dw / Math.max(0.2, aspect);
    if (dh > maxH) {
      dh = maxH;
      dw = dh * aspect;
    }
    ctx.drawImage(
      spr,
      bx + (faceW - dw) * 0.5,
      by + (faceH - dh) * 0.5,
      dw,
      dh
    );
  }

  ctx.restore();
}
