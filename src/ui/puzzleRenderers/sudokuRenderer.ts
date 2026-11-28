import { fillCheck } from '../../hpvn/emoji';
import { SudokuPuzzleEngine } from '../../sim/puzzleArcadeEngine';
import {
  drawBrassCornerBrackets,
  drawRoundedRect,
  getSudokuDigitFillColor,
  PuzzleArcadeRenderHost,
  SUDOKU_DESKTOP_H,
  SUDOKU_DESKTOP_W,
} from './sharedCanvasHelpers';

// --------------------------------------------------------------------------
// RENDERER 4: SỐ HỌC HUYỀN BÍ (CLASSIC SUDOKU 9×9 — HANG SÓC WOOD, PARCHMENT & BRASS)
// --------------------------------------------------------------------------

export function drawClassicSudokuBackdrop(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  virtW = SUDOKU_DESKTOP_W,
  virtH = SUDOKU_DESKTOP_H
): void {
  ctx.clearRect(0, 0, virtW, virtH);
  if (host.isYuleSkinActive()) {
    ctx.save();
    const scrim = ctx.createLinearGradient(0, 0, 0, virtH);
    scrim.addColorStop(0, 'rgba(6, 40, 26, 0.24)');
    scrim.addColorStop(1, 'rgba(28, 12, 16, 0.3)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, virtW, virtH);
    ctx.restore();
  }
}

export function drawSudokuScene(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  engine: SudokuPuzzleEngine
): void {
  const isYuleSudoku = host.isYuleSkinActive();
  const sm = host.getSudokuLayoutMetrics();
  const isPortraitSudoku = sm.variant !== 'landscape';
  const bX = sm.boardX;
  const bY = sm.boardY;
  const cPx = sm.cellPx;
  const bPx = sm.boardPx;
  const sel = engine.selected;
  const selVal = sel ? engine.grid[sel.r]?.[sel.c] ?? 0 : 0;
  const activeDigit =
    host.sudokuHoverPadDigit ?? (selVal > 0 ? selVal : engine.highlightDigit > 0 ? engine.highlightDigit : 0);

  // 1. Carved Hang Sóc Mahogany-Oak (or Yule Holly-Evergreen) Frame & Antique Brass Bezel around the 9×9 Board
  const framePad = sm.framePad;
  const fx = bX - framePad;
  const fy = bY - framePad;
  const fw = bPx + framePad * 2;
  const fh = bPx + framePad * 2;

  ctx.save();
  // 3D bottom lip & tabletop shadow
  drawRoundedRect(ctx, fx, fy + 2.5, fw, fh, 11);
  ctx.fillStyle = isYuleSudoku ? 'rgba(5, 28, 18, 0.62)' : 'rgba(24, 10, 4, 0.55)';
  ctx.shadowColor = 'rgba(20, 8, 3, 0.42)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Carved dark walnut-oak or Yule evergreen-holly frame body
  drawRoundedRect(ctx, fx, fy, fw, fh, 11);
  const frameGrad = ctx.createLinearGradient(0, fy, 0, fy + fh);
  if (isYuleSudoku) {
    frameGrad.addColorStop(0, '#14532d');
    frameGrad.addColorStop(0.48, '#0b3824');
    frameGrad.addColorStop(1, '#062417');
  } else {
    frameGrad.addColorStop(0, '#63371a');
    frameGrad.addColorStop(0.48, '#45230e');
    frameGrad.addColorStop(1, '#2b1407');
  }
  ctx.fillStyle = frameGrad;
  ctx.fill();

  // Antique brass outer rim
  ctx.lineWidth = 2;
  ctx.strokeStyle = isYuleSudoku ? '#fbbf24' : '#e5a93c';
  ctx.stroke();

  // Inner specular highlight rim
  drawRoundedRect(ctx, fx + 1.8, fy + 1.8, fw - 3.6, fh - 3.6, 9.5);
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = isYuleSudoku ? 'rgba(254, 243, 199, 0.42)' : 'rgba(254, 243, 199, 0.35)';
  ctx.stroke();

  // Parchment backing inside frame
  ctx.fillStyle = isYuleSudoku ? '#f8fcff' : '#fffdf6';
  ctx.fillRect(bX, bY, bPx, bPx);
  ctx.restore();

  // 2. Classic 9×9 Parchment Cells (Alternating 3×3 Warm Vellum + 4-State Golden-Amber Highlighting)
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cx = bX + c * cPx;
      const cy = bY + r * cPx;
      const val = engine.grid[r][c];
      const isEvenBox = (Math.floor(r / 3) + Math.floor(c / 3)) % 2 === 0;
      const isSel = Boolean(sel && sel.r === r && sel.c === c);
      const isHover = Boolean(
        host.sudokuHoverCell && host.sudokuHoverCell.r === r && host.sudokuHoverCell.c === c
      );
      const isPeer = Boolean(
        sel &&
          !isSel &&
          (sel.r === r ||
            sel.c === c ||
            (Math.floor(sel.r / 3) === Math.floor(r / 3) &&
              Math.floor(sel.c / 3) === Math.floor(c / 3)))
      );
      const isSameVal = activeDigit > 0 && val === activeDigit && !isSel;

      if (isSel) {
        const selGrad = ctx.createLinearGradient(0, cy, 0, cy + cPx);
        selGrad.addColorStop(0, isYuleSudoku ? '#bae6fd' : '#fef08a');
        selGrad.addColorStop(1, isYuleSudoku ? '#7dd3fc' : '#f7c948');
        ctx.fillStyle = selGrad;
      } else if (isSameVal) {
        ctx.fillStyle = isYuleSudoku ? '#fde68a' : '#fbd374';
      } else if (isHover) {
        ctx.fillStyle = isYuleSudoku ? '#e0f2fe' : '#f9e0a2';
      } else if (isPeer) {
        ctx.fillStyle = isYuleSudoku
          ? isEvenBox
            ? '#e6f4f1'
            : '#dceee9'
          : isEvenBox
            ? '#f2e2be'
            : '#ebd8b0';
      } else {
        ctx.fillStyle = isYuleSudoku
          ? isEvenBox
            ? '#f8fcff'
            : '#ebf5f0'
          : isEvenBox
            ? '#fffdf6'
            : '#f7edd6';
      }
      ctx.fillRect(cx, cy, cPx, cPx);

      // Subtle tactile ivory top-edge sheen on each parchment tile
      ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.fillRect(cx, cy, cPx, 1.2);

      if (isSameVal) {
        ctx.save();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = 'rgba(180, 83, 9, 0.55)';
        ctx.strokeRect(cx + 1.5, cy + 1.5, cPx - 3, cPx - 3);
        ctx.restore();
      }
      if (engine.hasVisiblePeerDuplicate(r, c)) {
        ctx.save();
        ctx.fillStyle = 'rgba(254, 205, 211, 0.65)';
        ctx.fillRect(cx + 1, cy + 1, cPx - 2, cPx - 2);
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.78)';
        ctx.strokeRect(cx + 1.5, cy + 1.5, cPx - 3, cPx - 3);
        ctx.restore();
      }

      if (val >= 1 && val <= 9) {
        const midCellX = cx + cPx * 0.5;
        const midCellY = cy + cPx * 0.5 + 1;
        const isInitialClue = Boolean(engine.initialGiven[r]?.[c]);
        ctx.save();
        ctx.font = isInitialClue
          ? '800 30.5px "Be Vietnam Pro", system-ui, -apple-system, sans-serif'
          : '700 30.5px "Be Vietnam Pro", system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Subtle letterpress highlight so numbers sit naturally in the parchment
        ctx.fillStyle = 'rgba(255, 253, 244, 0.72)';
        ctx.fillText(String(val), midCellX, midCellY + 1);

        ctx.fillStyle = getSudokuDigitFillColor(isInitialClue, isYuleSudoku, isSel);
        ctx.fillText(String(val), midCellX, midCellY);
        const relicImg = host.getSudokuRelicImage(val);
        if (relicImg && cPx >= 36) {
          const rSz = Math.min(13.5, cPx * 0.27);
          ctx.globalAlpha = 0.88;
          ctx.drawImage(relicImg, cx + cPx - rSz - 1.5, cy + 1.5, rSz, rSz);
        }
        ctx.restore();
      } else {
        const mask = engine.notes[r][c];
        if (mask !== 0) {
          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const subPx = cPx / 3;
          for (let d = 1; d <= 9; d++) {
            if ((mask & (1 << d)) === 0) continue;
            const nr = Math.floor((d - 1) / 3);
            const nc = (d - 1) % 3;
            const nx = cx + (nc + 0.5) * subPx;
            const ny = cy + (nr + 0.5) * subPx + 0.5;
            const isMatchNote = activeDigit === d;
            if (isMatchNote) {
              drawRoundedRect(ctx, nx - 7.5, ny - 7.5, 15, 15, 4);
              ctx.fillStyle = '#fde047';
              ctx.fill();
              ctx.lineWidth = 0.8;
              ctx.strokeStyle = '#b45309';
              ctx.stroke();
              ctx.font = '800 12px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillStyle = '#7c2d12';
            } else {
              ctx.font = '700 11.5px "Be Vietnam Pro", system-ui, sans-serif';
              ctx.fillStyle = '#6b4423';
            }
            ctx.fillText(String(d), nx, ny);
          }
          ctx.restore();
        }
      }
    }
  }

  // 3. Warm Parchment Cell Gridlines, Carved Walnut 3×3 Box Borders & Brass Corner Brackets
  ctx.save();
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = '#cfb486';
  for (let i = 1; i < 9; i++) {
    if (i % 3 === 0) continue;
    const x = bX + i * cPx;
    const y = bY + i * cPx;
    ctx.beginPath();
    ctx.moveTo(x, bY);
    ctx.lineTo(x, bY + bPx);
    ctx.moveTo(bX, y);
    ctx.lineTo(bX + bPx, y);
    ctx.stroke();
  }

  // Bold 3×3 box dividers in deep carved mahogany-walnut
  ctx.lineWidth = 2.8;
  ctx.strokeStyle = '#43200d';
  for (const i of [3, 6]) {
    const x = bX + i * cPx;
    const y = bY + i * cPx;
    ctx.beginPath();
    ctx.moveTo(x, bY);
    ctx.lineTo(x, bY + bPx);
    ctx.moveTo(bX, y);
    ctx.lineTo(bX + bPx, y);
    ctx.stroke();
  }

  if (sel) {
    const sx = bX + sel.c * cPx;
    const sy = bY + sel.r * cPx;
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = isYuleSudoku ? '#0284c7' : '#b45309';
    ctx.strokeRect(sx + 1.25, sy + 1.25, cPx - 2.5, cPx - 2.5);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 251, 235, 0.85)';
    ctx.strokeRect(sx + 3, sy + 3, cPx - 6, cPx - 6);
  }

  // Inner recessed wood-brass border around 9×9 field
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#3b1c0a';
  ctx.strokeRect(bX, bY, bPx, bPx);
  ctx.restore();

  // Heirloom brass corner brackets on the outer wooden frame
  drawBrassCornerBrackets(ctx, fx + 1, fy + 1, fw - 2, fh - 2, 13);

  const rem = engine.getRemainingDigitCounts();

  // 4a. Portrait / Mobile: Adaptive Keypad (2-Row Thumb Deck on tall phones, Slim 1-Row Bar on compact screens)
  if (isPortraitSudoku) {
    host.sudokuPadRects.clear();
    host.sudokuActionRects.clear();

    const trayX = fx;
    const trayY = sm.trayY;
    const trayW = fw;
    const trayH = sm.trayH;

    ctx.save();
    drawRoundedRect(ctx, trayX, trayY, trayW, trayH, 11);
    const trayGrad = ctx.createLinearGradient(0, trayY, 0, trayY + trayH);
    trayGrad.addColorStop(0, '#542d14');
    trayGrad.addColorStop(1, '#2d1507');
    ctx.fillStyle = trayGrad;
    ctx.shadowColor = 'rgba(20, 8, 3, 0.38)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#e5a93c';
    ctx.stroke();

    const barX = bX;
    const barY = trayY + 3.5;
    const barW = bPx;
    const gap = 4;
    const btnW = (barW - gap * 8) / 9;
    const btnH = Math.max(34, trayH - 7);
    const isUltraCompact = btnH < 46;

    for (let d = 1; d <= 9; d++) {
      const bx = barX + (d - 1) * (btnW + gap);
      const by = barY;
      host.sudokuPadRects.set(d, { x: bx, y: by, w: btnW, h: btnH });

      const done = rem[d] === 0;
      const isKeyActive = activeDigit === d && !done;
      const isKeyHover = host.sudokuHoverPadDigit === d && !done;

      if (!done) {
        // Tactile 3D dark-walnut bottom lip
        drawRoundedRect(ctx, bx, by + 2, btnW, btnH, 8);
        ctx.fillStyle = '#1e0d04';
        ctx.fill();
      }

      drawRoundedRect(ctx, bx, by, btnW, btnH, 8);
      if (done) {
        ctx.fillStyle = 'rgba(28, 13, 5, 0.55)';
      } else if (isKeyActive) {
        const actGrad = ctx.createLinearGradient(0, by, 0, by + btnH);
        actGrad.addColorStop(0, '#fff3b0');
        actGrad.addColorStop(0.55, '#fbbf24');
        actGrad.addColorStop(1, '#d97706');
        ctx.fillStyle = actGrad;
      } else if (isKeyHover) {
        const hovGrad = ctx.createLinearGradient(0, by, 0, by + btnH);
        hovGrad.addColorStop(0, '#fffef7');
        hovGrad.addColorStop(1, '#fde68a');
        ctx.fillStyle = hovGrad;
      } else {
        const keyGrad = ctx.createLinearGradient(0, by, 0, by + btnH);
        keyGrad.addColorStop(0, '#fffef8');
        keyGrad.addColorStop(0.58, '#f8e9ca');
        keyGrad.addColorStop(1, '#ebd3a4');
        ctx.fillStyle = keyGrad;
      }
      ctx.fill();

      ctx.lineWidth = isKeyActive ? 2 : 1.3;
      ctx.strokeStyle = done
        ? 'rgba(229, 169, 60, 0.25)'
        : isKeyActive
          ? '#fffbeb'
          : '#b87d32';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = isUltraCompact
        ? '800 20px "Be Vietnam Pro", system-ui, -apple-system, sans-serif'
        : '800 24px "Be Vietnam Pro", system-ui, -apple-system, sans-serif';
      ctx.fillStyle = done
        ? 'rgba(253, 230, 138, 0.35)'
        : isKeyActive
          ? '#3b1806'
          : engine.pencilMode
            ? '#6b4423'
            : '#2b1407';
      ctx.fillText(
        String(d),
        bx + btnW * 0.5,
        isUltraCompact ? by + btnH * 0.39 : by + btnH * 0.4
      );

      const pillH = isUltraCompact ? 13 : 15;
      const pillY = by + btnH - pillH - 2.5;
      drawRoundedRect(ctx, bx + 4.5, pillY, btnW - 9, pillH, 4.5);
      ctx.fillStyle = done
        ? 'transparent'
        : isKeyActive
          ? 'rgba(59, 24, 6, 0.82)'
          : 'rgba(67, 32, 13, 0.82)';
      ctx.fill();

      ctx.font = '700 11px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillStyle = done ? '#eab308' : '#fde68a';
      if (done) fillCheck(ctx, bx + btnW * 0.5, pillY + pillH * 0.5, isUltraCompact ? 7 : 8);
      else ctx.fillText(String(rem[d]), bx + btnW * 0.5, pillY + pillH * 0.53);
    }
    ctx.restore();
    return;
  }

  // 4b. Desktop / Landscape: Hang Sóc Carved Wood 3×3 Numpad Dock on Right (actions stay solely in DOM .pa-controls-bar)
  host.sudokuPadRects.clear();
  host.sudokuActionRects.clear();

  const padX = sm.padX;
  const padY = sm.padY;
  const padW = sm.padW;
  const padH = sm.padH;

  ctx.save();
  // 3D bottom lip & shadow under right dock
  drawRoundedRect(ctx, padX, padY + 2.5, padW, padH, 12);
  ctx.fillStyle = 'rgba(24, 10, 4, 0.52)';
  ctx.shadowColor = 'rgba(20, 8, 3, 0.38)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Carved mahogany-oak dock panel
  drawRoundedRect(ctx, padX, padY, padW, padH, 12);
  const dockGrad = ctx.createLinearGradient(0, padY, 0, padY + padH);
  dockGrad.addColorStop(0, '#5a3116');
  dockGrad.addColorStop(0.5, '#3e200d');
  dockGrad.addColorStop(1, '#261206');
  ctx.fillStyle = dockGrad;
  ctx.fill();

  ctx.lineWidth = 2;
  ctx.strokeStyle = '#e5a93c';
  ctx.stroke();

  drawRoundedRect(ctx, padX + 2, padY + 2, padW - 4, padH - 4, 10);
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = 'rgba(254, 243, 199, 0.28)';
  ctx.stroke();

  const innerX = padX + 7;
  const innerW = padW - 14;
  const numGapX = 5;
  const numGapY = 8;
  const btnW = (innerW - numGapX * 2) / 3;
  const startY = padY + 10;
  const btnH = Math.floor((padH - 20 - numGapY * 2) / 3);

  for (let d = 1; d <= 9; d++) {
    const pr = Math.floor((d - 1) / 3);
    const pc = (d - 1) % 3;
    const bx = innerX + pc * (btnW + numGapX);
    const by = startY + pr * (btnH + numGapY);
    host.sudokuPadRects.set(d, { x: bx, y: by, w: btnW, h: btnH });

    const done = rem[d] === 0;
    const isKeyActive = activeDigit === d && !done;
    const isKeyHover = host.sudokuHoverPadDigit === d && !done;

    if (!done) {
      // Extruded 3D dark-walnut lip
      drawRoundedRect(ctx, bx, by + 3, btnW, btnH, 10);
      ctx.fillStyle = '#1a0b04';
      ctx.fill();
    }

    drawRoundedRect(ctx, bx, by, btnW, btnH, 10);
    if (done) {
      ctx.fillStyle = 'rgba(26, 11, 4, 0.52)';
    } else if (isKeyActive) {
      const actGrad = ctx.createLinearGradient(0, by, 0, by + btnH);
      actGrad.addColorStop(0, '#fff3b0');
      actGrad.addColorStop(0.55, '#fbbf24');
      actGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = actGrad;
    } else if (isKeyHover) {
      const hovGrad = ctx.createLinearGradient(0, by, 0, by + btnH);
      hovGrad.addColorStop(0, '#fffef8');
      hovGrad.addColorStop(1, '#fde68a');
      ctx.fillStyle = hovGrad;
    } else {
      const keyGrad = ctx.createLinearGradient(0, by, 0, by + btnH);
      keyGrad.addColorStop(0, '#fffef8');
      keyGrad.addColorStop(0.58, '#f8e9ca');
      keyGrad.addColorStop(1, '#ebd3a4');
      ctx.fillStyle = keyGrad;
    }
    ctx.fill();

    ctx.lineWidth = isKeyActive ? 2.1 : 1.4;
    ctx.strokeStyle = done
      ? 'rgba(229, 169, 60, 0.24)'
      : isKeyActive
        ? '#fffbeb'
        : engine.pencilMode
          ? '#d97706'
          : '#b87d32';
    if (engine.pencilMode && !done && !isKeyActive) {
      ctx.setLineDash([3.5, 2.5]);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Top ivory specular gloss (drawn AFTER stroking the outer key so the gloss itself is unbordered)
    if (!done) {
      drawRoundedRect(ctx, bx + 2, by + 1.5, btnW - 4, 14, 7);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const padRelic = host.getSudokuRelicImage(d);
    if (padRelic && !done) {
      ctx.save();
      ctx.globalAlpha = 0.94;
      ctx.drawImage(padRelic, bx + btnW * 0.5 - 11.5, by + 7, 23, 23);
      ctx.restore();
    }
    ctx.font = padRelic && !done
      ? '800 28px "Be Vietnam Pro", system-ui, -apple-system, sans-serif'
      : '800 34px "Be Vietnam Pro", system-ui, -apple-system, sans-serif';
    ctx.fillStyle = done
      ? 'rgba(253, 230, 138, 0.3)'
      : isKeyActive
        ? '#3b1806'
        : engine.pencilMode
          ? '#6b4423'
          : '#2b1407';
    ctx.fillText(String(d), bx + btnW * 0.5, padRelic && !done ? by + btnH * 0.42 + 8 : by + btnH * 0.42);

    // Recessed dark-wood count pill at bottom of key
    const pillH = 24;
    const pillY = by + btnH - pillH - 10;
    drawRoundedRect(ctx, bx + 5, pillY, btnW - 10, pillH, 7);
    ctx.fillStyle = done
      ? 'transparent'
      : isKeyActive
        ? 'rgba(59, 24, 6, 0.86)'
        : 'rgba(67, 32, 13, 0.85)';
    ctx.fill();
    if (!done) {
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = 'rgba(244, 198, 104, 0.45)';
      ctx.stroke();
    }

    ctx.font = '700 12px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillStyle = done ? '#eab308' : '#fde68a';
    if (done) fillCheck(ctx, bx + btnW * 0.5, pillY + pillH * 0.5, 9.5);
    else ctx.fillText(String(rem[d]), bx + btnW * 0.5, pillY + pillH * 0.53);
  }

  ctx.restore();
}
