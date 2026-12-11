import { fillCheck } from '../../hpvn/emoji';
import { MinesweeperEngine } from '../../sim/puzzleArcadeEngine';
import {
  applyPerfShadow,
  clearPerfShadow,
  drawBrassCornerBrackets,
  drawRoundedRect,
  PA_VIRTUAL_H,
  PA_VIRTUAL_W,
  PuzzleArcadeRenderHost,
} from './sharedCanvasHelpers';

// --------------------------------------------------------------------------
// RENDERER 5: DÒ MÌN PHÉP THUẬT — BẢN ĐỒ ĐẠO TẶC & PHÁ BẪY HOGWARTS (7.777 MÀN)
// --------------------------------------------------------------------------

export function drawHogwartsMinesBackdrop(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  virtW = PA_VIRTUAL_W,
  virtH = PA_VIRTUAL_H
): void {
  ctx.save();
  const isYule = host.isYuleSkinActive();
  const bgImg =
    host.hogwartsMinesBgImage &&
    host.hogwartsMinesBgImage.complete &&
    host.hogwartsMinesBgImage.naturalWidth > 0
      ? host.hogwartsMinesBgImage
      : isYule && host.yuleCaroBgImage?.complete && host.yuleCaroBgImage.naturalWidth > 0
        ? host.yuleCaroBgImage
        : host.parlorBgImage;
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    const scale = Math.max(virtW / bgImg.naturalWidth, virtH / bgImg.naturalHeight);
    const dw = bgImg.naturalWidth * scale;
    const dh = bgImg.naturalHeight * scale;
    ctx.drawImage(bgImg, (virtW - dw) * 0.5, (virtH - dh) * 0.5, dw, dh);
    const glaze = ctx.createRadialGradient(
      virtW * 0.5,
      virtH * 0.52,
      Math.min(virtW, virtH) * 0.18,
      virtW * 0.5,
      virtH * 0.52,
      Math.max(virtW, virtH) * 0.72
    );
    if (isYule) {
      glaze.addColorStop(0, 'rgba(12, 30, 22, 0.14)');
      glaze.addColorStop(1, 'rgba(16, 10, 12, 0.42)');
    } else {
      glaze.addColorStop(0, 'rgba(28, 16, 9, 0.12)');
      glaze.addColorStop(1, 'rgba(15, 9, 5, 0.4)');
    }
    ctx.fillStyle = glaze;
    ctx.fillRect(0, 0, virtW, virtH);
  } else {
    const studyBg = ctx.createLinearGradient(0, 0, 0, virtH);
    studyBg.addColorStop(0, '#2a1810');
    studyBg.addColorStop(0.5, '#1e120c');
    studyBg.addColorStop(1, '#120a06');
    ctx.fillStyle = studyBg;
    ctx.fillRect(0, 0, virtW, virtH);
  }

  // Floating Hogwarts candlelight motes around the study edges
  const nowSec = performance.now() * 0.001;
  for (let i = 0; i < 10; i++) {
    const sideX = i % 2 === 0 ? 0.06 + i * 0.021 : 0.94 - i * 0.019;
    const mx = virtW * sideX + Math.sin(nowSec * 1.1 + i * 1.7) * 9;
    const my = virtH * (0.14 + ((i * 19) % 72) / 100) + Math.cos(nowSec * 0.9 + i) * 7;
    const alpha = 0.25 + 0.22 * Math.sin(nowSec * 2.4 + i * 1.3);
    ctx.beginPath();
    ctx.arc(mx, my, 2.2 + (i % 2) * 1.1, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(253, 224, 71, ${alpha.toFixed(2)})`;
    ctx.fill();
  }

  drawRoundedRect(ctx, 6, 6, virtW - 12, virtH - 12, 14);
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = isYule ? 'rgba(251, 191, 36, 0.5)' : 'rgba(244, 198, 104, 0.36)';
  ctx.stroke();
  ctx.restore();
}

export function drawMinesFlagGlyph(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  sz: number
): void {
  const flagImg = host.getPaintingTokenImage('mines_flag');

  ctx.save();
  if (flagImg) {
    const fSz = sz * 0.86;
    ctx.drawImage(flagImg, cx - fSz * 0.5, cy - fSz * 0.5, fSz, fSz);
  } else {
    // Fallback 2.5D Scarlet-Crimson & 24k-Gold Pennant Flag + Brass Pole & Pedestal
    const poleX = cx - sz * 0.22;
    const topY = cy - sz * 0.34;
    const botY = cy + sz * 0.32;

    // Brass pedestal base
    ctx.beginPath();
    ctx.ellipse(poleX, botY + sz * 0.03, sz * 0.14, sz * 0.06, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ca8a04';
    ctx.fill();
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = Math.max(1, sz * 0.04);
    ctx.stroke();

    // Waving scarlet swallowtail pennant flag
    ctx.beginPath();
    ctx.moveTo(poleX, topY + sz * 0.04);
    ctx.quadraticCurveTo(cx + sz * 0.06, topY - sz * 0.03, cx + sz * 0.34, topY + sz * 0.08);
    ctx.lineTo(cx + sz * 0.2, cy - sz * 0.02);
    ctx.lineTo(cx + sz * 0.32, cy + sz * 0.12);
    ctx.quadraticCurveTo(cx + sz * 0.05, cy + sz * 0.05, poleX, cy + sz * 0.12);
    ctx.closePath();
    const flagGrad = ctx.createLinearGradient(poleX, topY, cx + sz * 0.34, cy + sz * 0.12);
    flagGrad.addColorStop(0, '#ef4444');
    flagGrad.addColorStop(1, '#b91c1c');
    ctx.fillStyle = flagGrad;
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = Math.max(1.2, sz * 0.048);
    ctx.stroke();

    // Golden brass pole + star finial
    ctx.beginPath();
    ctx.moveTo(poleX, topY);
    ctx.lineTo(poleX, botY);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = Math.max(2, sz * 0.075);
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(poleX, topY - sz * 0.02, Math.max(1.8, sz * 0.065), 0, Math.PI * 2);
    ctx.fillStyle = '#fef08a';
    ctx.fill();
  }
  ctx.restore();
}

export function drawMarauderHallowsWatermark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
): void {
  ctx.save();
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.17)';
  ctx.lineWidth = Math.max(1, r * 0.14);
  ctx.lineJoin = 'round';
  // Cloak triangle
  const h = r * 1.55;
  const halfW = r * 0.92;
  const topY = cy - h * 0.54;
  const botY = cy + h * 0.46;
  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.lineTo(cx + halfW, botY);
  ctx.lineTo(cx - halfW, botY);
  ctx.closePath();
  ctx.stroke();
  // Resurrection Stone circle
  const inR = r * 0.44;
  ctx.beginPath();
  ctx.arc(cx, botY - inR, inR, 0, Math.PI * 2);
  ctx.stroke();
  // Elder Wand line
  ctx.beginPath();
  ctx.moveTo(cx, topY);
  ctx.lineTo(cx, botY);
  ctx.stroke();
  ctx.restore();
}

export function drawMinesweeperScene(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  engine: MinesweeperEngine
): void {
  const m = host.computeMinesBoardMetrics(engine);
  const now = performance.now();
  const nowSec = now * 0.001;
  const isYule = host.isYuleSkinActive();

  const isPlaying = engine.status === 'playing';
  const isFlagging = engine.flagMode && isPlaying;
  const isDigging = !engine.flagMode && isPlaying;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modeFlashRatio =
    isPlaying && !prefersReducedMotion && host.minesModeFlashTimer > 0
      ? Math.min(1, host.minesModeFlashTimer / 0.36)
      : 0;

  // 1. Hogwarts Frame tinted unmistakably by active mode: Emerald-Teal (Dig) vs Crimson Scarlet (Flag)
  ctx.save();
  if (isFlagging) {
    // Soft scarlet halo around the whole board in Flag Mode
    drawRoundedRect(ctx, m.frameX - 7, m.frameY - 7, m.frameW + 14, m.frameH + 14, 17);
    ctx.fillStyle = 'rgba(220, 38, 38, 0.22)';
    ctx.fill();
  } else if (isDigging) {
    drawRoundedRect(ctx, m.frameX - 6, m.frameY - 6, m.frameW + 12, m.frameH + 12, 16);
    ctx.fillStyle = 'rgba(20, 184, 166, 0.16)';
    ctx.fill();
  }

  drawRoundedRect(ctx, m.frameX - 4, m.frameY - 4, m.frameW + 8, m.frameH + 8, 14);
  const frameGrad = ctx.createLinearGradient(0, m.frameY, 0, m.frameY + m.frameH);
  if (isFlagging) {
    frameGrad.addColorStop(0, '#881318');
    frameGrad.addColorStop(0.5, '#5b0e12');
    frameGrad.addColorStop(1, '#2b0608');
  } else if (isDigging) {
    frameGrad.addColorStop(0, '#0f4c45');
    frameGrad.addColorStop(0.5, '#093430');
    frameGrad.addColorStop(1, '#041d1a');
  } else if (isYule) {
    frameGrad.addColorStop(0, '#14532d');
    frameGrad.addColorStop(0.5, '#0c3b22');
    frameGrad.addColorStop(1, '#051f13');
  } else {
    frameGrad.addColorStop(0, '#4a2412');
    frameGrad.addColorStop(0.5, '#2f1509');
    frameGrad.addColorStop(1, '#190a04');
  }
  ctx.fillStyle = frameGrad;
  applyPerfShadow(ctx, isFlagging ? 'rgba(127, 29, 29, 0.72)' : 'rgba(8, 4, 2, 0.68)', 16, 5);
  ctx.fill();
  clearPerfShadow(ctx);

  ctx.lineWidth = isFlagging ? 3.2 : 2.4;
  ctx.strokeStyle = isFlagging ? '#f87171' : isDigging ? '#2dd4bf' : '#f4c668';
  ctx.stroke();

  // Inner filigree hairline
  drawRoundedRect(ctx, m.frameX, m.frameY, m.frameW, m.frameH, 11);
  ctx.lineWidth = isFlagging ? 1.3 : 1.1;
  ctx.strokeStyle = isFlagging
    ? 'rgba(254, 202, 202, 0.68)'
    : isDigging
      ? 'rgba(94, 234, 212, 0.5)'
      : 'rgba(244, 198, 104, 0.42)';
  ctx.stroke();

  // Mode-switch expanding luminous ring pulse
  if (modeFlashRatio > 0) {
    const expand = (1 - modeFlashRatio) * 8;
    ctx.save();
    drawRoundedRect(
      ctx,
      m.frameX - 4 - expand,
      m.frameY - 4 - expand,
      m.frameW + 8 + expand * 2,
      m.frameH + 8 + expand * 2,
      14 + expand * 0.5
    );
    ctx.lineWidth = 2 + modeFlashRatio * 2.5;
    ctx.strokeStyle = isFlagging
      ? `rgba(248, 113, 113, ${(modeFlashRatio * 0.88).toFixed(2)})`
      : `rgba(45, 212, 191, ${(modeFlashRatio * 0.88).toFixed(2)})`;
    ctx.stroke();
    ctx.restore();
  }

  // Subtle animated Marauder's Map ink footsteps strolling along the top & bottom trim
  if (m.frameW >= 180) {
    const stepCount = 5;
    for (let s = 0; s < stepCount; s++) {
      const phase = (nowSec * 0.55 + s * 0.22) % 1;
      const alpha = Math.sin(phase * Math.PI) * 0.52;
      if (alpha > 0.05) {
        const fx = m.originX + 18 + phase * Math.max(40, m.boardW - 36);
        const fy = m.frameY + (s % 2 === 0 ? 2.4 : 4.2);
        ctx.save();
        ctx.fillStyle = isFlagging
          ? `rgba(254, 202, 202, ${alpha.toFixed(2)})`
          : isDigging
            ? `rgba(153, 246, 228, ${alpha.toFixed(2)})`
            : `rgba(253, 230, 138, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(fx, fy, 2.4, 1.2, 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(fx - 3.3, fy, 1.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // Recessed grid lattice bed: Deep Crimson in Flag Mode vs Deep Emerald-Teal in Dig Mode
  // Keeps mode instantly obvious even when zoomed into the center of a 14×20 board.
  drawRoundedRect(ctx, m.originX - 2, m.originY - 2, m.boardW + 4, m.boardH + 4, 7);
  ctx.fillStyle = isFlagging ? '#5e1212' : isDigging ? '#072420' : isYule ? '#071f14' : '#1b0e07';
  ctx.fill();

  drawBrassCornerBrackets(
    ctx,
    m.frameX - 3,
    m.frameY - 3,
    m.frameW + 6,
    m.frameH + 6,
    14
  );

  // Hogwarts Spell-Ink Number Palette
  const NUMBER_COLORS: Record<number, string> = {
    1: '#1d4ed8', // Ravenclaw Sapphire
    2: '#047857', // Slytherin Emerald
    3: '#b91c1c', // Gryffindor Scarlet
    4: '#6d28d9', // Wizengamot Amethyst
    5: '#9a3412', // Dragonfire Rust
    6: '#0f766e', // Black Lake Teal
    7: '#312e81', // Astronomy Midnight
    8: '#854d0e', // Gringotts Gold
  };

  const darkMarkImg =
    host.getPaintingTokenImage('caro/dark_mark_seal') ??
    host.getSpriteImage('m3_sp_bomb');
  const pad = Math.max(1, Math.round(m.cellSize * 0.04));

  for (let r = 0; r < engine.rows; r++) {
    for (let c = 0; c < engine.cols; c++) {
      const cell = engine.grid[r][c];
      const dc = m.transposed ? r : c;
      const dr = m.transposed ? c : r;
      const cx = m.originX + dc * m.cellSize;
      const cy = m.originY + dr * m.cellSize;
      const innerX = cx + pad;
      const innerY = cy + pad;
      const innerSz = m.cellSize - pad * 2;
      const midX = cx + m.cellSize * 0.5;
      const midY = cy + m.cellSize * 0.5;
      const isHovered =
        engine.status === 'playing' &&
        host.minesHoverCell?.r === r &&
        host.minesHoverCell?.c === c;
      const isHint =
        engine.lastHintCell?.r === r && engine.lastHintCell?.c === c;
      const isExploded =
        engine.explodedCell?.r === r && engine.explodedCell?.c === c;

      if (cell.revealed) {
        if (cell.hasMine) {
          drawRoundedRect(ctx, innerX, innerY, innerSz, innerSz, 5);
          const curseGrad = ctx.createRadialGradient(midX, midY, innerSz * 0.08, midX, midY, innerSz * 0.65);
          if (isExploded) {
            curseGrad.addColorStop(0, '#ef4444');
            curseGrad.addColorStop(0.55, '#991b1b');
            curseGrad.addColorStop(1, '#2b0909');
          } else {
            curseGrad.addColorStop(0, '#134e4a');
            curseGrad.addColorStop(1, '#091e1a');
          }
          ctx.fillStyle = curseGrad;
          ctx.fill();
          ctx.strokeStyle = isExploded ? '#fde047' : '#34d399';
          ctx.lineWidth = isExploded ? 1.8 : 1.2;
          ctx.stroke();

          if (darkMarkImg) {
            const bSz = innerSz * 0.82;
            ctx.drawImage(darkMarkImg, midX - bSz * 0.5, midY - bSz * 0.5, bSz, bSz);
          } else {
            ctx.beginPath();
            ctx.arc(midX, midY, innerSz * 0.28, 0, Math.PI * 2);
            ctx.fillStyle = '#10b981';
            ctx.fill();
          }
        } else {
          // Open Marauder's Map parchment cell
          drawRoundedRect(ctx, innerX, innerY, innerSz, innerSz, 4);
          ctx.fillStyle = (r + c) % 2 === 0 ? '#fbf4e2' : '#f3e5c8';
          ctx.fill();
          const isBlankHover = isHovered && cell.adjacentMines === 0;
          ctx.strokeStyle = isHint
            ? '#10b981'
            : isBlankHover
              ? isFlagging
                ? 'rgba(20, 184, 166, 0.8)'
                : 'rgba(220, 38, 38, 0.72)'
              : 'rgba(146, 98, 49, 0.34)';
          ctx.lineWidth = isHint ? 2 : isBlankHover ? 1.6 : 0.9;
          ctx.stroke();

          if (cell.adjacentMines > 0) {
            const numColor = NUMBER_COLORS[cell.adjacentMines] ?? '#1e293b';
            if (cell.adjacentMines >= 3 && innerSz >= 24) {
              ctx.beginPath();
              ctx.arc(midX, midY, innerSz * 0.36, 0, Math.PI * 2);
              ctx.strokeStyle = 'rgba(180, 83, 9, 0.18)';
              ctx.lineWidth = 1;
              ctx.stroke();
            }
            ctx.fillStyle = numColor;
            ctx.font = `800 ${Math.max(11, Math.round(innerSz * 0.56))}px "Be Vietnam Pro", system-ui, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(cell.adjacentMines), midX, midY + 1);
          }
        }
        continue;
      }

      // Unrevealed Sealed Marauder's Parchment & Ancient Rune Slab
      drawRoundedRect(ctx, innerX, innerY, innerSz, innerSz, 5);
      const tileGrad = ctx.createLinearGradient(innerX, innerY, innerX, innerY + innerSz);
      if (cell.defused) {
        tileGrad.addColorStop(0, '#a7f3d0');
        tileGrad.addColorStop(1, '#10b981');
      } else if (cell.flagged) {
        tileGrad.addColorStop(0, '#fef08a');
        tileGrad.addColorStop(1, '#f59e0b');
      } else if (isHovered && isFlagging) {
        tileGrad.addColorStop(0, '#ffe4e6');
        tileGrad.addColorStop(1, '#fda4af');
      } else if (isHovered) {
        tileGrad.addColorStop(0, '#fef9c3');
        tileGrad.addColorStop(1, '#eab308');
      } else if ((r + c) % 2 === 0) {
        tileGrad.addColorStop(0, '#f3dfba');
        tileGrad.addColorStop(1, '#cfa972');
      } else {
        tileGrad.addColorStop(0, '#ead2a7');
        tileGrad.addColorStop(1, '#c39b63');
      }
      ctx.fillStyle = tileGrad;
      ctx.fill();

      ctx.strokeStyle = cell.defused
        ? '#065f46'
        : cell.flagged
          ? '#dc2626'
          : isHovered && isFlagging
            ? '#f43f5e'
            : isHovered
              ? '#2dd4bf'
              : isFlagging
                ? 'rgba(220, 38, 38, 0.62)'
                : 'rgba(255, 251, 235, 0.76)';
      ctx.lineWidth = cell.flagged ? 1.5 : isFlagging ? 1.4 : 1.2;
      ctx.stroke();

      // Flag Mode shape cue: crisp crimson corner dog-ear on unflagged unrevealed tiles
      if (isFlagging && !cell.defused && !cell.flagged) {
        const ear = Math.max(4, Math.min(9, innerSz * 0.25));
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(innerX + innerSz - ear - 1, innerY + 1);
        ctx.lineTo(innerX + innerSz - 1.5, innerY + 1);
        ctx.lineTo(innerX + innerSz - 1.5, innerY + ear + 1);
        ctx.closePath();
        ctx.fillStyle = '#dc2626';
        ctx.fill();
        ctx.restore();
      }

      if (!cell.defused && !cell.flagged && !(engine.status === 'lost' && cell.hasMine) && engine.status !== 'won') {
        if (innerSz >= 24) {
          drawMarauderHallowsWatermark(ctx, midX, midY + 1, innerSz * 0.24);
        }
      }

      if (cell.defused) {
        drawMinesFlagGlyph(host, ctx, midX, midY, innerSz * 0.9);
        ctx.fillStyle = '#064e3b';
        fillCheck(
          ctx,
          innerX + innerSz - Math.max(5, innerSz * 0.22),
          innerY + innerSz - Math.max(5, innerSz * 0.22),
          Math.max(7, innerSz * 0.3)
        );
      } else if (engine.status === 'lost' && cell.hasMine && !cell.flagged) {
        drawRoundedRect(ctx, innerX + 1, innerY + 1, innerSz - 2, innerSz - 2, 4);
        ctx.fillStyle = 'rgba(20, 83, 45, 0.72)';
        ctx.fill();
        ctx.strokeStyle = '#6ee7b7';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (darkMarkImg) {
          const bSz = innerSz * 0.82;
          ctx.save();
          ctx.globalAlpha = 0.96;
          ctx.drawImage(darkMarkImg, midX - bSz * 0.5, midY - bSz * 0.5, bSz, bSz);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(midX, midY, innerSz * 0.24, 0, Math.PI * 2);
          ctx.fillStyle = '#10b981';
          ctx.fill();
        }
      } else if (cell.flagged) {
        drawMinesFlagGlyph(host, ctx, midX, midY, innerSz);
        if (engine.status === 'lost' && !cell.hasMine) {
          ctx.strokeStyle = '#dc2626';
          ctx.lineWidth = Math.max(2, innerSz * 0.08);
          ctx.beginPath();
          ctx.moveTo(innerX + innerSz * 0.2, innerY + innerSz * 0.2);
          ctx.lineTo(innerX + innerSz * 0.8, innerY + innerSz * 0.8);
          ctx.moveTo(innerX + innerSz * 0.8, innerY + innerSz * 0.2);
          ctx.lineTo(innerX + innerSz * 0.2, innerY + innerSz * 0.8);
          ctx.stroke();
        }
      } else if (engine.status === 'won' && cell.hasMine) {
        drawMinesFlagGlyph(host, ctx, midX, midY, innerSz);
      }
    }
  }

  // Top Mode Ribbon with distinct color + drawn icon emblem (Emerald Sparkle vs Crimson Flag)
  const virt = host.getVirtualCanvasSize();
  const badgeW = Math.min(virt.w - 16, Math.max(m.frameW - 4, isFlagging ? 286 : 280));
  const ribbonText = !isPlaying
    ? badgeW < 236
      ? 'BẢN ĐỒ ĐẠO TẶC'
      : engine.status === 'won'
        ? 'BẢN ĐỒ ĐẠO TẶC • ĐÃ PHÁ BẪY'
        : 'BẢN ĐỒ ĐẠO TẶC • CHẠM MÌN'
    : badgeW < 236
      ? isFlagging
        ? 'CẮM CỜ • Ô TRẮNG: MỞ Ô'
        : 'MỞ Ô • Ô TRẮNG: CẮM CỜ'
      : isFlagging
        ? 'CHẾ ĐỘ CẮM CỜ • CHẠM Ô TRẮNG ĐỂ MỞ Ô'
        : 'CHẾ ĐỘ MỞ Ô • CHẠM Ô TRẮNG ĐỂ CẮM CỜ';
  const badgeH = 23;
  const bx = m.originX + (m.boardW - badgeW) * 0.5;
  const by = Math.max(5, m.frameY - 29);
  drawRoundedRect(ctx, bx, by, badgeW, badgeH, 11.5);
  ctx.fillStyle = isFlagging
    ? '#b91c1c'
    : isDigging
      ? '#0f766e'
      : isYule
        ? 'rgba(8, 42, 26, 0.94)'
        : 'rgba(42, 22, 11, 0.92)';
  ctx.fill();
  ctx.lineWidth = isFlagging ? 1.8 : 1.6;
  ctx.strokeStyle = isFlagging ? '#fde047' : isDigging ? '#5eead4' : '#f4c668';
  ctx.stroke();

  if (modeFlashRatio > 0) {
    ctx.save();
    drawRoundedRect(ctx, bx, by, badgeW, badgeH, 11.5);
    ctx.fillStyle = `rgba(255, 255, 255, ${(modeFlashRatio * 0.28).toFixed(2)})`;
    ctx.fill();
    ctx.restore();
  }

  // Left mode emblem inside ribbon while playing (non-color shape cue: Flag pennant vs 4-point Magic Sparkle)
  if (isPlaying) {
    const iconCx = bx + 14;
    const iconCy = by + badgeH * 0.5;
    ctx.save();
    if (isFlagging) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(iconCx - 2.5, iconCy + 5.5);
      ctx.lineTo(iconCx - 2.5, iconCy - 5.5);
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(iconCx - 2, iconCy - 5.5);
      ctx.lineTo(iconCx + 5.5, iconCy - 2.2);
      ctx.lineTo(iconCx - 2, iconCy + 1);
      ctx.closePath();
      ctx.fill();
    } else {
      // 4-point wand sparkle emblem for Dig Mode
      ctx.fillStyle = '#99f6e4';
      ctx.beginPath();
      ctx.moveTo(iconCx, iconCy - 6);
      ctx.quadraticCurveTo(iconCx + 1.2, iconCy - 1.2, iconCx + 6, iconCy);
      ctx.quadraticCurveTo(iconCx + 1.2, iconCy + 1.2, iconCx, iconCy + 6);
      ctx.quadraticCurveTo(iconCx - 1.2, iconCy + 1.2, iconCx - 6, iconCy);
      ctx.quadraticCurveTo(iconCx - 1.2, iconCy - 1.2, iconCx, iconCy - 6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.fillStyle = isFlagging ? '#fffbeb' : isDigging ? '#ecfeff' : '#fde68a';
  ctx.font = '800 11px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    ribbonText,
    isPlaying ? bx + badgeW * 0.5 + 8 : bx + badgeW * 0.5,
    by + badgeH * 0.5 + 0.5,
    Math.max(90, badgeW - (isPlaying ? 30 : 16))
  );

  if (engine.lastHintCell && engine.status === 'playing') {
    const pulse = 0.75 + 0.25 * Math.sin(now * 0.008);
    const hc = engine.lastHintCell;
    const dc = m.transposed ? hc.r : hc.c;
    const dr = m.transposed ? hc.c : hc.r;
    ctx.strokeStyle = `rgba(52, 211, 153, ${pulse.toFixed(2)})`;
    ctx.lineWidth = 2.6;
    drawRoundedRect(
      ctx,
      m.originX + dc * m.cellSize + 1,
      m.originY + dr * m.cellSize + 1,
      m.cellSize - 2,
      m.cellSize - 2,
      5
    );
    ctx.stroke();
  }

  ctx.restore();
}
