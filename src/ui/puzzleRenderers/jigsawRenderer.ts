import { JIGSAW_PIECE_BOARD, MasterJigsawEngine } from '../../sim/puzzleArcadeEngine';
import { JigsawTrayFilter } from '../../types/game';
import {
  clientToLocalNormalized,
  screenDeltaToViewportDelta,
  sharedMinigameViewport,
} from '../minigameViewControls';
import {
  applyPerfShadow,
  clearPerfShadow,
  fillRoundRect,
  PuzzleArcadeRenderHost,
} from './sharedCanvasHelpers';

// --------------------------------------------------------------------------
// RENDERER & SMART TRAY: TRANH GHÉP PHÉP THUẬT (9 -> 2.000 MẢNH, ZOOM 600%)
// --------------------------------------------------------------------------

export function drawJigsawScene(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  engine: MasterJigsawEngine
): void {
  const m = host.computeJigsawBoardMetrics(engine);
  const cache = host.ensureJigsawBakeReady(engine, m.boardAspect);
  const now = performance.now();
  const isSandbox = host.isSandboxMode();
  const zoom = sharedMinigameViewport.getState('jigsaw').zoom;

  // 1. Thanh đồng hồ đếm ngược trên đỉnh khung tranh (tối đa 02:00:00)
  ctx.save();
  const barBg = ctx.createLinearGradient(0, m.timerBarY, 0, m.timerBarY + m.timerBarH);
  barBg.addColorStop(0, 'rgba(58, 36, 23, 0.96)');
  barBg.addColorStop(1, 'rgba(36, 23, 19, 0.98)');
  ctx.fillStyle = barBg;
  applyPerfShadow(ctx, 'rgba(0, 0, 0, 0.34)', 4, 1.5);
  fillRoundRect(ctx, m.timerBarX, m.timerBarY, m.timerBarW, m.timerBarH, 5);
  ctx.fill();
  clearPerfShadow(ctx);
  ctx.lineWidth = 1;
  ctx.strokeStyle =
    !isSandbox && engine.isTimeCritical ? 'rgba(239, 68, 68, 0.92)' : 'rgba(207, 160, 82, 0.85)';
  ctx.stroke();

  const ratio = isSandbox ? 1 : engine.timeProgressRatio;
  const timeText = isSandbox ? '⏱ ∞' : `⏱ ${engine.formatRemainingTime()}`;
  const progText = `🧩 ${engine.lockedCount}/${engine.totalPieces}`;
  ctx.font = '700 10.5px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  const leftW = Math.ceil(ctx.measureText(timeText).width) + 14;
  const rightW = Math.ceil(ctx.measureText(progText).width) + 14;

  ctx.fillStyle =
    !isSandbox && engine.isTimeCritical
      ? 0.5 + 0.5 * Math.sin(now * 0.014) > 0.45
        ? '#fecaca'
        : '#f87171'
      : '#fef3c7';
  ctx.textAlign = 'left';
  ctx.fillText(timeText, m.timerBarX + 7, m.timerBarY + m.timerBarH * 0.5 + 0.5);

  ctx.fillStyle = '#fde68a';
  ctx.textAlign = 'right';
  ctx.fillText(progText, m.timerBarX + m.timerBarW - 7, m.timerBarY + m.timerBarH * 0.5 + 0.5);

  const trackX = m.timerBarX + leftW;
  const trackW = Math.max(36, m.timerBarW - leftW - rightW);
  const trackH = 7;
  const trackY = m.timerBarY + (m.timerBarH - trackH) * 0.5;
  ctx.fillStyle = 'rgba(18, 10, 5, 0.62)';
  ctx.fillRect(trackX, trackY, trackW, trackH);
  if (ratio > 0.004) {
    const fillW = Math.max(2, Math.min(trackW, trackW * ratio));
    const fillGrad = ctx.createLinearGradient(trackX, trackY, trackX, trackY + trackH);
    if (!isSandbox && engine.isTimeCritical) {
      fillGrad.addColorStop(0, '#fca5a5');
      fillGrad.addColorStop(1, '#dc2626');
    } else if (ratio <= 0.45) {
      fillGrad.addColorStop(0, '#fde047');
      fillGrad.addColorStop(1, '#d97706');
    } else {
      fillGrad.addColorStop(0, '#86efac');
      fillGrad.addColorStop(1, '#16a34a');
    }
    ctx.fillStyle = fillGrad;
    ctx.fillRect(trackX, trackY, fillW, trackH);
  }
  ctx.restore();

  // 2. Khung gỗ sồi viền đồng Hang Sóc (hoặc thông Giáng Sinh mạ vàng) & lòng bảng giấy da ấm
  const isYuleJigsaw = host.isYuleSkinActive();
  ctx.save();
  const frameGrad = ctx.createLinearGradient(m.frameX, m.frameY, m.frameX, m.frameY + m.frameH);
  if (isYuleJigsaw) {
    frameGrad.addColorStop(0, '#14532d');
    frameGrad.addColorStop(0.5, '#7f1d1d');
    frameGrad.addColorStop(1, '#062417');
  } else {
    frameGrad.addColorStop(0, '#6e4526');
    frameGrad.addColorStop(0.5, '#4d2f18');
    frameGrad.addColorStop(1, '#331d0e');
  }
  ctx.fillStyle = frameGrad;
  applyPerfShadow(ctx, 'rgba(20, 10, 4, 0.52)', 12, 4);
  fillRoundRect(ctx, m.frameX, m.frameY, m.frameW, m.frameH, 8);
  ctx.fill();
  clearPerfShadow(ctx);
  ctx.lineWidth = isYuleJigsaw ? 2 : 1.6;
  ctx.strokeStyle = isYuleJigsaw ? '#fbbf24' : '#cfa052';
  ctx.stroke();

  const matGrad = ctx.createLinearGradient(m.boardX, m.boardY, m.boardX, m.boardY + m.boardH);
  matGrad.addColorStop(0, isYuleJigsaw ? '#f8fcff' : '#f5e7c6');
  matGrad.addColorStop(1, isYuleJigsaw ? '#e6f2ec' : '#e7d1a1');
  ctx.fillStyle = matGrad;
  ctx.fillRect(m.boardX, m.boardY, m.boardW, m.boardH);

  // 3. Ảnh mẫu mờ (Ghost Reference) nếu người chơi bật 👁️ Mẫu
  if (engine.showGhostPreview && cache && !cache.waitingOnExternalImage) {
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.drawImage(cache.sourceCanvas, m.boardX, m.boardY, m.boardW, m.boardH);
    ctx.restore();
  }

  // 4. Đường kẻ lưới mảnh dịu mắt (luôn hiện khi <= 400 mảnh hoặc khi phóng to >= 2.1x)
  if (engine.totalPieces <= 400 || zoom >= 2.1) {
    ctx.save();
    ctx.strokeStyle = 'rgba(122, 86, 56, 0.18)';
    ctx.lineWidth = Math.max(0.35, 0.7 / Math.max(1, zoom * 0.7));
    ctx.beginPath();
    for (let c = 1; c < engine.cols; c++) {
      const gx = m.boardX + c * m.cellW;
      ctx.moveTo(gx, m.boardY);
      ctx.lineTo(gx, m.boardY + m.boardH);
    }
    for (let r = 1; r < engine.rows; r++) {
      const gy = m.boardY + r * m.cellH;
      ctx.moveTo(m.boardX, gy);
      ctx.lineTo(m.boardX + m.boardW, gy);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Viền chìm trong lòng khung tranh
  ctx.strokeStyle = 'rgba(74, 44, 22, 0.45)';
  ctx.lineWidth = 1.1;
  ctx.strokeRect(m.boardX + 0.5, m.boardY + 0.5, m.boardW - 1, m.boardH - 1);
  ctx.restore();

  if (!cache) return;

  if (cache.waitingOnExternalImage) {
    ctx.save();
    const pillW = Math.min(272, m.boardW * 0.88);
    const pillH = 34;
    const px = m.boardX + (m.boardW - pillW) * 0.5;
    const py = m.boardY + (m.boardH - pillH) * 0.5;
    ctx.fillStyle = 'rgba(46, 29, 16, 0.92)';
    fillRoundRect(ctx, px, py, pillW, pillH, 10);
    ctx.fill();
    ctx.strokeStyle = '#f5b301';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#fff6dc';
    ctx.font = '700 11.5px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🧩 Đang tải tranh sơn dầu cổ điển...', px + pillW * 0.5, py + pillH * 0.5);
    ctx.restore();
    return;
  }

  // 5. Lớp mặt bàn tĩnh: vẽ toàn bộ mảnh đã LOCKED chỉ bằng 1 lệnh drawImage duy nhất!
  if (engine.lockedCount > 0 && cache.bakedPiecesCount >= engine.totalPieces) {
    ctx.drawImage(cache.lockedCanvas, m.boardX, m.boardY, m.boardW, m.boardH);
  }

  // 6. Các cụm mảnh đang nằm tự do trên mặt bàn (ON_BOARD), sắp xếp theo Z-order
  if (cache.bakedPiecesCount >= engine.totalPieces) {
    const { strideW, strideH, cellW: aCellW, cellH: aCellH, padX, padY } = cache.metrics;
    const dstPadX = (padX / aCellW) * m.cellW;
    const dstPadY = (padY / aCellH) * m.cellH;
    const clusters = engine.getBoardClustersSortedByZ(true);
    const draggedRoot =
      host.jigsawDragBoardPiece !== null
        ? engine.findClusterRoot(host.jigsawDragBoardPiece)
        : null;
    const activeRoot =
      host.jigsawActiveBoardPiece !== null &&
      engine.pieceState[host.jigsawActiveBoardPiece] === JIGSAW_PIECE_BOARD
        ? engine.findClusterRoot(host.jigsawActiveBoardPiece)
        : null;

    for (const cl of clusters) {
      const isLifted = cl.root === draggedRoot;
      const isFocused = cl.root === activeRoot;
      ctx.save();
      if (isLifted) {
        applyPerfShadow(ctx, 'rgba(20, 10, 4, 0.55)', 9, 4);
      } else {
        applyPerfShadow(ctx, 'rgba(28, 16, 8, 0.36)', 3.5, 1.5);
      }
      for (const pIdx of cl.members) {
        const r = Math.floor(pIdx / engine.cols);
        const c = pIdx % engine.cols;
        const pos = engine.getBoardPieceNormCenter(pIdx);
        const cx = m.boardX + pos.nx * m.boardW;
        const cy = m.boardY + pos.ny * m.boardH;
        ctx.drawImage(
          cache.atlasCanvas,
          c * strideW,
          r * strideH,
          strideW,
          strideH,
          cx - m.cellW * 0.5 - dstPadX,
          cy - m.cellH * 0.5 - dstPadY,
          m.cellW + dstPadX * 2,
          m.cellH + dstPadY * 2
        );
        if (isFocused && !isLifted) {
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
          ctx.lineWidth = Math.max(1, 1.6 / Math.max(1, zoom * 0.6));
          ctx.strokeRect(
            cx - m.cellW * 0.48,
            cy - m.cellH * 0.48,
            m.cellW * 0.96,
            m.cellH * 0.96
          );
        }
      }
      ctx.restore();
    }
  } else {
    // Hiển thị tiến độ cắt khắc 2.000 mảnh mượt mà trong vài khung hình đầu tiên
    const pct = Math.min(99, Math.round((cache.bakedPiecesCount / engine.totalPieces) * 100));
    ctx.save();
    const pillW = Math.min(260, m.boardW * 0.86);
    const pillH = 34;
    const px = m.boardX + (m.boardW - pillW) * 0.5;
    const py = m.boardY + (m.boardH - pillH) * 0.5;
    ctx.fillStyle = 'rgba(46, 29, 16, 0.9)';
    fillRoundRect(ctx, px, py, pillW, pillH, 10);
    ctx.fill();
    ctx.strokeStyle = '#f5b301';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#fff6dc';
    ctx.font = '700 11.5px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`🧩 Đang khắc mảnh tranh sơn dầu (${pct}%)...`, px + pillW * 0.5, py + pillH * 0.5);
    ctx.restore();
  }
}

export function syncJigsawStageAfterTrayResize(host: PuzzleArcadeRenderHost): void {
  const apply = () => {
    const panArea = host.root.querySelector(
      '#puzzleArcadeDialogContent .mg-stage-pan-area'
    ) as HTMLElement | null;
    if (panArea && panArea.clientWidth > 24 && panArea.clientHeight > 24) {
      host.observedStageCssW = panArea.clientWidth;
      host.observedStageCssH = panArea.clientHeight;
      host.observedCanvasCssW = panArea.clientWidth;
      host.observedCanvasCssH = panArea.clientHeight;
    }
    const liveStrip = host.root.querySelector('#paJigsawTrayStrip') as HTMLElement | null;
    if (liveStrip && !host.jigsawTrayCollapsed && liveStrip.clientWidth > 0) {
      const maxScroll = Math.max(0, liveStrip.scrollWidth - liveStrip.clientWidth);
      liveStrip.scrollLeft = Math.min(host.jigsawTrayScrollLeft, maxScroll);
      host.jigsawTrayScrollLeft = liveStrip.scrollLeft;
    }
    host.forceImmediateRedraw = true;
    host.drawFrame();
  };
  apply();
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(apply);
  }
}

export function captureJigsawTrayScrollState(host: PuzzleArcadeRenderHost): void {
  const dock = host.root.querySelector('#paJigsawTrayDock') as HTMLElement | null;
  if (!dock) return;
  const strip = dock.querySelector('#paJigsawTrayStrip') as HTMLElement | null;
  if (strip && !strip.hidden && (strip.clientWidth > 0 || strip.scrollLeft > 0)) {
    host.jigsawTrayScrollLeft = strip.scrollLeft;
  }
  const filterScroll = dock.querySelector('.pa-jigsaw-filter-scroll') as HTMLElement | null;
  if (filterScroll && (filterScroll.clientWidth > 0 || filterScroll.scrollLeft > 0)) {
    host.jigsawFilterScrollLeft = filterScroll.scrollLeft;
  }
}

export function initJigsawTrayDockDOM(host: PuzzleArcadeRenderHost, dock: HTMLElement): void {
  const filters: ReadonlyArray<{ id: JigsawTrayFilter; label: string }> = [
    { id: 'all', label: '🧩 Tất Cả' },
    { id: 'edges', label: '🔲 Viền' },
    { id: 'q0', label: '↖ <span class="pa-jig-word">Góc </span>I' },
    { id: 'q1', label: '↗ <span class="pa-jig-word">Góc </span>II' },
    { id: 'q2', label: '↙ <span class="pa-jig-word">Góc </span>III' },
    { id: 'q3', label: '↘ <span class="pa-jig-word">Góc </span>IV' },
  ];

  const filterBtnsHtml = filters
    .map(
      (f) =>
        `<button type="button" class="pa-jigsaw-filter-chip" data-jigsaw-filter="${f.id}" aria-pressed="false">${f.label} <span data-jigsaw-filter-count="${f.id}">· 0</span></button>`
    )
    .join('');

  dock.innerHTML = `
    <div class="pa-jigsaw-filter-bar">
      <div class="pa-jigsaw-filter-scroll" role="group" aria-label="Lọc mảnh ghép">${filterBtnsHtml}</div>
      <div class="pa-jigsaw-bar-actions">
        <div class="pa-jigsaw-pager" role="group" aria-label="Trang khay mảnh" hidden style="display:none;">
          <button type="button" id="btnPaJigsawTrayPrev" class="pa-jigsaw-page-btn" aria-label="Trang mảnh trước">◀</button>
          <span class="pa-jigsaw-page-lbl">1/1</span>
          <button type="button" id="btnPaJigsawTrayNext" class="pa-jigsaw-page-btn" aria-label="Trang mảnh sau">▶</button>
        </div>
        <button type="button" id="btnPaJigsawScatterTray" class="pa-jigsaw-tray-toggle-btn pa-jigsaw-scatter-btn" title="Trải ngẫu nhiên mảnh ghép trong khay ra mặt bàn và thu gọn khay (S)">🔀 Trải Bàn</button>
        <button type="button" id="btnPaJigsawToggleTray" class="pa-jigsaw-tray-toggle-btn" aria-expanded="true" aria-controls="paJigsawTrayStrip">▾ Thu Khay</button>
      </div>
    </div>
    <div id="paJigsawTrayStrip" class="pa-jigsaw-tray-strip" role="list" aria-label="Danh sách mảnh ghép trong khay"></div>
  `;

  const strip = dock.querySelector('#paJigsawTrayStrip') as HTMLElement | null;
  const filterScroll = dock.querySelector('.pa-jigsaw-filter-scroll') as HTMLElement | null;

  filterScroll?.addEventListener(
    'scroll',
    () => {
      if (filterScroll.clientWidth > 0) {
        host.jigsawFilterScrollLeft = filterScroll.scrollLeft;
      }
    },
    { passive: true }
  );

  if (strip) {
    strip.addEventListener(
      'scroll',
      () => {
        if (!strip.hidden && strip.clientWidth > 0) {
          host.jigsawTrayScrollLeft = strip.scrollLeft;
        }
      },
      { passive: true }
    );

    strip.addEventListener(
      'wheel',
      (ev) => {
        if (strip.hidden) return;
        if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX) && strip.scrollWidth > strip.clientWidth) {
          strip.scrollLeft += ev.deltaY;
          host.jigsawTrayScrollLeft = strip.scrollLeft;
          ev.preventDefault();
        }
      },
      { passive: false }
    );

    let bgDrag: { pointerId: number; startX: number; startScrollLeft: number } | null = null;
    strip.addEventListener('pointerdown', (ev) => {
      if (ev.target !== strip || ev.pointerType !== 'mouse' || ev.button !== 0) return;
      bgDrag = {
        pointerId: ev.pointerId,
        startX: ev.clientX,
        startScrollLeft: strip.scrollLeft,
      };
      try {
        strip.setPointerCapture(ev.pointerId);
      } catch {
        // Ignore synthetic pointer capture errors
      }
    });
    strip.addEventListener('pointermove', (ev) => {
      if (!bgDrag || bgDrag.pointerId !== ev.pointerId) return;
      const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
      const nextLeft = Math.max(0, bgDrag.startScrollLeft - (ev.clientX - bgDrag.startX));
      strip.scrollLeft = strip.clientWidth > 0 ? Math.min(nextLeft, maxScroll) : nextLeft;
      host.jigsawTrayScrollLeft = strip.scrollLeft;
    });
    const endBgDrag = (ev: PointerEvent) => {
      if (bgDrag && bgDrag.pointerId === ev.pointerId) {
        bgDrag = null;
      }
    };
    strip.addEventListener('pointerup', endBgDrag);
    strip.addEventListener('pointercancel', endBgDrag);
  }

  dock.querySelector('#btnPaJigsawScatterTray')?.addEventListener('click', () => {
    if (!host.jigsawEngine || host.jigsawEngine.status !== 'playing') return;
    const res = host.jigsawEngine.scatterTrayPiecesOntoBoard();
    if (res.scatteredCount > 0) {
      host.jigsawTrayCollapsed = true;
      host.jigsawActiveBoardPiece = null;
      host.playAudioChessClack(false);
      host.persistModeSession('jigsaw', true);
      renderJigsawTrayDockDOM(host, false);
      syncJigsawStageAfterTrayResize(host);
      host.showToast(
        `🔀 Đã trải ${res.scatteredCount} mảnh ra mặt bàn — kéo ghép trực tiếp trên bàn!`,
        '🔀'
      );
    } else if (res.remainingInTray > 0) {
      host.jigsawTrayCollapsed = true;
      host.playAudioClick();
      renderJigsawTrayDockDOM(host);
      syncJigsawStageAfterTrayResize(host);
      host.showToast('Mặt bàn đang có tối đa mảnh rời — hãy ghép bớt rồi trải tiếp!', '🔀');
    }
  });

  dock.querySelector('#btnPaJigsawToggleTray')?.addEventListener('click', () => {
    captureJigsawTrayScrollState(host);
    host.jigsawTrayCollapsed = !host.jigsawTrayCollapsed;
    host.playAudioClick();
    renderJigsawTrayDockDOM(host);
    syncJigsawStageAfterTrayResize(host);
  });

  dock.querySelectorAll<HTMLButtonElement>('[data-jigsaw-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.jigsawFilter as JigsawTrayFilter | undefined;
      if (!f || !host.jigsawEngine) return;
      host.jigsawEngine.trayFilter = f;
      host.jigsawTrayPage = 0;
      host.jigsawTrayScrollLeft = 0;
      host.jigsawTrayCollapsed = false;
      host.persistModeSession('jigsaw', false);
      host.playAudioClick();
      renderJigsawTrayDockDOM(host, false);
    });
  });

  dock.querySelector('#btnPaJigsawTrayPrev')?.addEventListener('click', () => {
    if (host.jigsawTrayPage > 0) {
      host.jigsawTrayPage -= 1;
      host.jigsawTrayScrollLeft = 0;
      host.playAudioClick();
      renderJigsawTrayDockDOM(host, false);
    }
  });

  dock.querySelector('#btnPaJigsawTrayNext')?.addEventListener('click', () => {
    const jeNow = host.jigsawEngine;
    if (!jeNow) return;
    const totalPagesNow = Math.max(1, Math.ceil(jeNow.getFilteredTrayPieces().length / 24));
    if (host.jigsawTrayPage < totalPagesNow - 1) {
      host.jigsawTrayPage += 1;
      host.jigsawTrayScrollLeft = 0;
      host.playAudioClick();
      renderJigsawTrayDockDOM(host, false);
    }
  });
}

export function createJigsawTrayPieceButton(
  host: PuzzleArcadeRenderHost,
  pIdx: number,
  strip: HTMLElement
): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pa-jigsaw-piece-btn';
  btn.dataset.jigsawPiece = String(pIdx);
  btn.setAttribute('aria-pressed', 'false');

  const cvs = document.createElement('canvas');
  cvs.className = 'pa-jigsaw-thumb-cvs';
  cvs.width = 56;
  cvs.height = 56;
  cvs.dataset.jigsawCvs = String(pIdx);
  btn.appendChild(cvs);

  btn.addEventListener('keydown', (ke) => {
    if (ke.key === 'Enter' || ke.key === ' ') {
      ke.preventDefault();
      if (!host.jigsawEngine || host.jigsawEngine.status !== 'playing') return;
      if (host.jigsawEngine.selectedTrayPieceIdx === pIdx) {
        // Chạm lần 2 bằng bàn phím: đưa mảnh lên giữa bảng để di chuyển bằng phím mũi tên
        if (host.jigsawEngine.spawnTrayPieceOntoBoard(pIdx, 0.5, 0.5)) {
          host.jigsawActiveBoardPiece = pIdx;
          host.playAudioClick();
          host.forceImmediateRedraw = true;
          renderJigsawTrayDockDOM(host);
        }
      } else {
        host.jigsawEngine.selectedTrayPieceIdx = pIdx;
        host.playAudioClick();
        renderJigsawTrayDockDOM(host);
      }
    }
  });

  btn.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0 && ev.pointerType === 'mouse') return;
    if (!host.jigsawEngine || host.jigsawEngine.status !== 'playing' || host.victoryClaimed) {
      return;
    }
    host.cleanupJigsawTrayDrag();
    host.jigsawTrayDragState = {
      pointerId: ev.pointerId,
      pieceIdx: pIdx,
      startX: ev.clientX,
      startY: ev.clientY,
      currX: ev.clientX,
      currY: ev.clientY,
      startScrollLeft: strip.scrollLeft,
      pointerType: ev.pointerType,
      gesture: 'undecided',
      dragging: false,
      ghostEl: null,
    };
  });

  btn.addEventListener('pointermove', (ev) => {
    const stDrag = host.jigsawTrayDragState;
    if (!stDrag || stDrag.pointerId !== ev.pointerId || stDrag.pieceIdx !== pIdx) return;
    stDrag.currX = ev.clientX;
    stDrag.currY = ev.clientY;
    const rawDx = ev.clientX - stDrag.startX;
    const rawDy = ev.clientY - stDrag.startY;
    const dlgTurn = sharedMinigameViewport.getViewportResolution(false).dialogQuarterTurn;
    const { vx: dx, vy: dy } = screenDeltaToViewportDelta(rawDx, rawDy, dlgTurn);
    const dist = Math.hypot(dx, dy);

    if (stDrag.gesture === 'undecided' && dist > 7) {
      const isHorizontalTrayScroll =
        stDrag.pointerType === 'touch'
          ? Math.abs(dx) > Math.abs(dy) * 1.15
          : Math.abs(dx) > Math.abs(dy) * 1.8 && dy > -10;

      if (isHorizontalTrayScroll) {
        stDrag.gesture = 'scroll';
        if (stDrag.pointerType !== 'touch') {
          try {
            btn.setPointerCapture(ev.pointerId);
          } catch {
            // Ignore synthetic pointer capture errors
          }
        }
      } else {
        stDrag.gesture = 'lift';
        stDrag.dragging = true;
        try {
          btn.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore synthetic pointer capture errors
        }
        const ghost = document.createElement('canvas');
        ghost.width = 76;
        ghost.height = 76;
        ghost.className = 'pa-jigsaw-drag-ghost';
        if (dlgTurn !== 0) {
          ghost.style.transform = `rotate(${dlgTurn * 90}deg)`;
        }
        paintSingleJigsawPieceCanvas(host, ghost, pIdx);
        const hostDlg = host.root.querySelector('#puzzleArcadeDialog') ?? document.body;
        hostDlg.appendChild(ghost);
        stDrag.ghostEl = ghost;
      }
    }

    if (stDrag.gesture === 'scroll' && stDrag.pointerType !== 'touch') {
      const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
      const nextLeft = Math.max(0, stDrag.startScrollLeft - dx);
      strip.scrollLeft = strip.clientWidth > 0 ? Math.min(nextLeft, maxScroll) : nextLeft;
      host.jigsawTrayScrollLeft = strip.scrollLeft;
      return;
    }

    if (stDrag.gesture === 'lift' && stDrag.dragging && stDrag.ghostEl) {
      const lift = stDrag.pointerType === 'touch' ? 24 : 0;
      const offX = dlgTurn === 1 ? lift : dlgTurn === 3 ? -lift : 0;
      const offY = dlgTurn === 0 ? -lift : dlgTurn === 2 ? lift : 0;
      stDrag.ghostEl.style.left = `${Math.round(ev.clientX - 38 + offX)}px`;
      stDrag.ghostEl.style.top = `${Math.round(ev.clientY - 38 + offY)}px`;
    }
  });

  const finishTrayPointer = (ev: PointerEvent) => {
    const stDrag = host.jigsawTrayDragState;
    if (!stDrag || stDrag.pointerId !== ev.pointerId || stDrag.pieceIdx !== pIdx) return;
    const gesture = stDrag.gesture;
    const wasDragging = stDrag.dragging;
    const pointerType = stDrag.pointerType;
    host.cleanupJigsawTrayDrag();

    if (gesture === 'scroll') {
      if (!strip.hidden && strip.clientWidth > 0) {
        host.jigsawTrayScrollLeft = strip.scrollLeft;
      }
      return;
    }

    if (ev.type === 'pointercancel' || !host.jigsawEngine || host.jigsawEngine.status !== 'playing') {
      return;
    }

    if (!wasDragging) {
      // Thao tác 1 chạm không cần kéo (WCAG / Modern Web Guidance single-pointer alternative)
      host.jigsawEngine.selectedTrayPieceIdx =
        host.jigsawEngine.selectedTrayPieceIdx === pIdx ? null : pIdx;
      host.playAudioClick();
      renderJigsawTrayDockDOM(host);
      return;
    }

    const cvs = host.canvas;
    const panArea = host.root.querySelector(
      '#puzzleArcadeDialogContent .mg-stage-pan-area'
    ) as HTMLElement | null;
    if (!cvs || !panArea) return;

    const dlgTurn = sharedMinigameViewport.getViewportResolution(false).dialogQuarterTurn;
    const lift = pointerType === 'touch' ? 24 : 0;
    const dropClientX = ev.clientX + (dlgTurn === 1 ? lift : dlgTurn === 3 ? -lift : 0);
    const dropClientY = ev.clientY + (dlgTurn === 0 ? -lift : dlgTurn === 2 ? lift : 0);
    const panRect = panArea.getBoundingClientRect();
    if (
      dropClientX < panRect.left ||
      dropClientX > panRect.right ||
      dropClientY < panRect.top ||
      dropClientY > panRect.bottom
    ) {
      host.playAudioClick();
      return;
    }

    const cRect = cvs.getBoundingClientRect();
    const virt = host.getVirtualCanvasSize();
    const netRot = sharedMinigameViewport.getNetQuarterTurns('jigsaw');
    const { lu, lv } = clientToLocalNormalized(dropClientX, dropClientY, cRect, netRot);
    const vx = lu * virt.w;
    const vy = lv * virt.h;
    const m = host.computeJigsawBoardMetrics(host.jigsawEngine);
    const { nx, ny } = host.virtualToJigsawNorm(vx, vy, m);

    if (host.jigsawEngine.spawnTrayPieceOntoBoard(pIdx, nx, ny)) {
      host.jigsawActiveBoardPiece = pIdx;
      host.finalizeJigsawBoardClusterDrop(pIdx);
      renderJigsawTrayDockDOM(host);
    }
  };

  btn.addEventListener('pointerup', finishTrayPointer);
  btn.addEventListener('pointercancel', finishTrayPointer);
  return btn;
}

export function renderJigsawTrayDockDOM(
  host: PuzzleArcadeRenderHost,
  preserveScroll = true
): void {
  const dock = host.root.querySelector('#paJigsawTrayDock') as HTMLElement | null;
  const je = host.jigsawEngine;
  if (!dock || !je || host.mode !== 'jigsaw') return;

  const existingStrip = dock.querySelector('#paJigsawTrayStrip') as HTMLElement | null;
  if (existingStrip) {
    if (preserveScroll) {
      captureJigsawTrayScrollState(host);
    } else {
      host.jigsawTrayScrollLeft = 0;
    }
  } else {
    initJigsawTrayDockDOM(host, dock);
  }

  const strip = dock.querySelector('#paJigsawTrayStrip') as HTMLElement | null;
  if (!strip) return;

  const filterIds: ReadonlyArray<JigsawTrayFilter> = ['all', 'edges', 'q0', 'q1', 'q2', 'q3'];
  const filtered = je.getFilteredTrayPieces();
  const pageSize = 24;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const prevPage = host.jigsawTrayPage;
  if (host.jigsawTrayPage >= totalPages) {
    host.jigsawTrayPage = totalPages - 1;
  }
  if (host.jigsawTrayPage < 0) {
    host.jigsawTrayPage = 0;
  }
  const pageSteppedBack = prevPage > host.jigsawTrayPage;
  const pageStart = host.jigsawTrayPage * pageSize;
  const pageSlice = filtered.slice(pageStart, pageStart + pageSize);

  for (const fId of filterIds) {
    const chipBtn = dock.querySelector(`[data-jigsaw-filter="${fId}"]`) as HTMLButtonElement | null;
    if (!chipBtn) continue;
    const active = je.trayFilter === fId;
    chipBtn.classList.toggle('active', active);
    chipBtn.setAttribute('aria-pressed', String(active));
    const countEl = chipBtn.querySelector(`[data-jigsaw-filter-count="${fId}"]`) as HTMLElement | null;
    if (countEl) {
      countEl.textContent = `· ${je.getTrayCountForFilter(fId)}`;
    }
  }

  const totalTrayCount = je.getTrayCountForFilter('all');
  const pagerEl = dock.querySelector('.pa-jigsaw-pager') as HTMLElement | null;
  if (pagerEl) {
    const showPager = !host.jigsawTrayCollapsed && totalPages > 1;
    pagerEl.hidden = !showPager;
    pagerEl.style.display = showPager ? 'inline-flex' : 'none';
    const prevBtn = dock.querySelector('#btnPaJigsawTrayPrev') as HTMLButtonElement | null;
    const nextBtn = dock.querySelector('#btnPaJigsawTrayNext') as HTMLButtonElement | null;
    const pageLbl = dock.querySelector('.pa-jigsaw-page-lbl') as HTMLElement | null;
    if (prevBtn) prevBtn.disabled = host.jigsawTrayPage <= 0;
    if (nextBtn) nextBtn.disabled = host.jigsawTrayPage >= totalPages - 1;
    if (pageLbl) pageLbl.textContent = `${host.jigsawTrayPage + 1}/${totalPages}`;
  }

  const scatterBtn = dock.querySelector('#btnPaJigsawScatterTray') as HTMLButtonElement | null;
  if (scatterBtn) {
    scatterBtn.disabled = je.status !== 'playing' || totalTrayCount <= 0;
  }

  const toggleBtn = dock.querySelector('#btnPaJigsawToggleTray') as HTMLButtonElement | null;
  if (toggleBtn) {
    toggleBtn.classList.toggle('active', host.jigsawTrayCollapsed);
    toggleBtn.setAttribute('aria-expanded', String(!host.jigsawTrayCollapsed));
    toggleBtn.title = host.jigsawTrayCollapsed
      ? 'Mở lại khay mảnh ghép'
      : 'Thu gọn khay mảnh để phóng to tối đa khung tranh';
    toggleBtn.textContent = host.jigsawTrayCollapsed
      ? `▴ Mở Khay (${totalTrayCount})`
      : '▾ Thu Khay';
  }

  dock.dataset.trayCollapsed = String(host.jigsawTrayCollapsed);
  strip.hidden = host.jigsawTrayCollapsed;

  const existingBtns = new Map<number, HTMLButtonElement>();
  strip.querySelectorAll<HTMLButtonElement>('[data-jigsaw-piece]').forEach((btn) => {
    const pIdx = Number(btn.dataset.jigsawPiece);
    if (Number.isInteger(pIdx)) {
      existingBtns.set(pIdx, btn);
    } else {
      btn.remove();
    }
  });

  if (pageSlice.length === 0) {
    existingBtns.forEach((btn) => btn.remove());
    let emptyEl = strip.querySelector('.pa-jigsaw-tray-empty') as HTMLElement | null;
    if (!emptyEl) {
      emptyEl = document.createElement('div');
      emptyEl.className = 'pa-jigsaw-tray-empty';
      strip.appendChild(emptyEl);
    }
    emptyEl.textContent =
      je.lockedCount >= je.totalPieces
        ? '🎉 Toàn bộ mảnh ghép đã hoàn thiện!'
        : '✨ Không còn mảnh nào trong bộ lọc này — chuyển sang 🧩 Tất Cả hoặc ghép tiếp các mảnh trên bàn!';
  } else {
    strip.querySelector('.pa-jigsaw-tray-empty')?.remove();
    const targetSet = new Set<number>(pageSlice);
    existingBtns.forEach((btn, pIdx) => {
      if (!targetSet.has(pIdx)) {
        btn.remove();
        existingBtns.delete(pIdx);
      }
    });

    const createdCanvases: Array<{ cvs: HTMLCanvasElement; pIdx: number }> = [];
    for (let i = 0; i < pageSlice.length; i++) {
      const pIdx = pageSlice[i];
      const r = Math.floor(pIdx / je.cols) + 1;
      const c = (pIdx % je.cols) + 1;
      const isSel = je.selectedTrayPieceIdx === pIdx;
      const tag = je.isCornerPiece(pIdx)
        ? 'Mảnh Góc'
        : je.isEdgePiece(pIdx)
          ? 'Mảnh Viền'
          : 'Mảnh Trong';

      let btn = existingBtns.get(pIdx);
      if (!btn) {
        btn = createJigsawTrayPieceButton(host, pIdx, strip);
        const cvs = btn.querySelector('canvas[data-jigsaw-cvs]') as HTMLCanvasElement | null;
        if (cvs) {
          createdCanvases.push({ cvs, pIdx });
        }
      }
      btn.classList.toggle('selected', isSel);
      btn.setAttribute('aria-pressed', String(isSel));
      btn.title = `${tag} (Hàng ${r}, Cột ${c}) — Kéo lên bảng hoặc chạm chọn rồi chạm bảng`;

      const currentAtPos = strip.children[i] ?? null;
      if (currentAtPos !== btn) {
        strip.insertBefore(btn, currentAtPos);
      }
    }

    for (const item of createdCanvases) {
      paintSingleJigsawPieceCanvas(host, item.cvs, item.pIdx);
    }
  }

  const filterScroll = dock.querySelector('.pa-jigsaw-filter-scroll') as HTMLElement | null;
  if (filterScroll) {
    const maxFilterScroll =
      filterScroll.clientWidth > 0
        ? Math.max(0, filterScroll.scrollWidth - filterScroll.clientWidth)
        : Math.max(0, host.jigsawFilterScrollLeft);
    filterScroll.scrollLeft = Math.max(0, Math.min(host.jigsawFilterScrollLeft, maxFilterScroll));
    host.jigsawFilterScrollLeft = filterScroll.scrollLeft;
  }

  if (!host.jigsawTrayCollapsed) {
    const desiredScroll = pageSteppedBack
      ? Math.max(host.jigsawTrayScrollLeft, strip.scrollWidth)
      : host.jigsawTrayScrollLeft;
    const maxTrayScroll =
      strip.clientWidth > 0
        ? Math.max(0, strip.scrollWidth - strip.clientWidth)
        : Math.max(0, desiredScroll);
    strip.scrollLeft = Math.max(0, Math.min(desiredScroll, maxTrayScroll));
    host.jigsawTrayScrollLeft = strip.scrollLeft;

    if (
      host.jigsawTrayScrollLeft > 0 &&
      strip.clientWidth === 0 &&
      typeof requestAnimationFrame === 'function'
    ) {
      requestAnimationFrame(() => {
        const liveStrip = host.root.querySelector('#paJigsawTrayStrip') as HTMLElement | null;
        if (liveStrip && !liveStrip.hidden && liveStrip.clientWidth > 0) {
          const maxS = Math.max(0, liveStrip.scrollWidth - liveStrip.clientWidth);
          liveStrip.scrollLeft = Math.min(host.jigsawTrayScrollLeft, maxS);
          host.jigsawTrayScrollLeft = liveStrip.scrollLeft;
        }
      });
    }
  }
}

export function paintVisibleJigsawTrayThumbnails(host: PuzzleArcadeRenderHost): void {
  const dock = host.root.querySelector('#paJigsawTrayDock') as HTMLElement | null;
  if (!dock || !host.jigsawEngine) return;
  dock.querySelectorAll<HTMLCanvasElement>('canvas[data-jigsaw-cvs]').forEach((cvs) => {
    const idx = Number(cvs.dataset.jigsawCvs);
    if (Number.isInteger(idx)) {
      paintSingleJigsawPieceCanvas(host, cvs, idx);
    }
  });
}

export function paintSingleJigsawPieceCanvas(
  host: PuzzleArcadeRenderHost,
  cvs: HTMLCanvasElement,
  pieceIdx: number
): void {
  const je = host.jigsawEngine;
  if (!je) return;
  const ctx = cvs.getContext('2d');
  if (!ctx) return;
  const w = cvs.width;
  const h = cvs.height;
  ctx.clearRect(0, 0, w, h);

  const cache = host.ensureJigsawBakeReady(je);
  if (cache && cache.bakedPiecesCount > pieceIdx) {
    const { strideW, strideH } = cache.metrics;
    const r = Math.floor(pieceIdx / je.cols);
    const c = pieceIdx % je.cols;
    const pad = 3;
    const scale = Math.min((w - pad * 2) / strideW, (h - pad * 2) / strideH);
    const dw = strideW * scale;
    const dh = strideH * scale;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      cache.atlasCanvas,
      c * strideW,
      r * strideH,
      strideW,
      strideH,
      (w - dw) * 0.5,
      (h - dh) * 0.5,
      dw,
      dh
    );
    return;
  }

  ctx.fillStyle = 'rgba(245, 179, 1, 0.28)';
  fillRoundRect(ctx, 10, 10, w - 20, h - 20, 6);
  ctx.fill();
}
