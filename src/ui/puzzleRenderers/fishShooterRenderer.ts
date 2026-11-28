import {
  FISH_SPECIES_CATALOG,
  FISH_WEAPON_CATALOG,
  FishShooterEngine,
  FishSpeciesId,
  FishStageMission,
  FloatingAmmoDrop,
  SwimmingFish,
} from '../../sim/puzzleArcadeEngine';
import {
  drawBrassCornerBrackets,
  drawFourPointStar,
  drawRoundedRect,
  PuzzleArcadeRenderHost,
} from './sharedCanvasHelpers';

// --------------------------------------------------------------------------
// RENDERER 6: BẮN CÁ HỒ ĐEN — THỢ SĂN HỒ ĐEN HOGWARTS (7.777 MÀN)
// --------------------------------------------------------------------------

export function drawFishShooterBackdrop(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  virtW: number,
  virtH: number
): void {
  ctx.save();
  const img =
    host.blackLakeUnderwaterBgImage &&
    host.blackLakeUnderwaterBgImage.complete &&
    host.blackLakeUnderwaterBgImage.naturalWidth > 0
      ? host.blackLakeUnderwaterBgImage
      : host.lakeBgImage && host.lakeBgImage.complete && host.lakeBgImage.naturalWidth > 0
        ? host.lakeBgImage
        : host.unicornLakeBgImage;
  const imgReady = Boolean(img && img.complete && img.naturalWidth > 0);
  const cacheKey = `${virtW}x${virtH}:b2:${imgReady ? img!.src : 'grad'}`;
  let drewCached = false;
  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    if (!host.cachedFishBgCanvas || host.cachedFishBgKey !== cacheKey) {
      const off = host.cachedFishBgCanvas ?? document.createElement('canvas');
      off.width = Math.max(1, virtW);
      off.height = Math.max(1, virtH);
      const octx = off.getContext('2d');
      if (octx) {
        octx.imageSmoothingEnabled = true;
        octx.imageSmoothingQuality = 'high';
        if (imgReady && img) {
          const scale = Math.max(virtW / img.naturalWidth, virtH / img.naturalHeight);
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          octx.drawImage(img, (virtW - dw) * 0.5, virtH - dh, dw, dh);
          const deepTint = octx.createLinearGradient(0, 0, 0, virtH);
          deepTint.addColorStop(0, 'rgba(3, 38, 58, 0.14)');
          deepTint.addColorStop(0.6, 'rgba(3, 28, 46, 0.18)');
          deepTint.addColorStop(1, 'rgba(2, 14, 28, 0.34)');
          octx.fillStyle = deepTint;
          octx.fillRect(0, 0, virtW, virtH);
        } else {
          const lakeGrad = octx.createLinearGradient(0, 0, 0, virtH);
          lakeGrad.addColorStop(0, '#064e3b');
          lakeGrad.addColorStop(0.5, '#083344');
          lakeGrad.addColorStop(1, '#021724');
          octx.fillStyle = lakeGrad;
          octx.fillRect(0, 0, virtW, virtH);
        }
        host.cachedFishBgCanvas = off;
        host.cachedFishBgKey = cacheKey;
      }
    }
    if (host.cachedFishBgCanvas && host.cachedFishBgKey === cacheKey) {
      ctx.drawImage(host.cachedFishBgCanvas, 0, 0, virtW, virtH);
      drewCached = true;
    }
  }
  if (!drewCached) {
    if (imgReady && img) {
      const scale = Math.max(virtW / img.naturalWidth, virtH / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (virtW - dw) * 0.5, virtH - dh, dw, dh);
      const deepTint = ctx.createLinearGradient(0, 0, 0, virtH);
      deepTint.addColorStop(0, 'rgba(3, 38, 58, 0.14)');
      deepTint.addColorStop(0.6, 'rgba(3, 28, 46, 0.18)');
      deepTint.addColorStop(1, 'rgba(2, 14, 28, 0.34)');
      ctx.fillStyle = deepTint;
      ctx.fillRect(0, 0, virtW, virtH);
    } else {
      const lakeGrad = ctx.createLinearGradient(0, 0, 0, virtH);
      lakeGrad.addColorStop(0, '#064e3b');
      lakeGrad.addColorStop(0.5, '#083344');
      lakeGrad.addColorStop(1, '#021724');
      ctx.fillStyle = lakeGrad;
      ctx.fillRect(0, 0, virtW, virtH);
    }
  }

  const now = performance.now() * 0.001;

  // Shimmering Scottish Black Lake emerald-moonlight shafts
  for (let i = 0; i < 4; i++) {
    const sway = Math.sin(now * 0.65 + i * 1.55) * 26;
    const topX = virtW * (0.16 + i * 0.22) + sway;
    const grad = ctx.createLinearGradient(topX, 0, topX + 34, virtH * 0.84);
    grad.addColorStop(0, 'rgba(110, 231, 183, 0.12)');
    grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.06)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(topX - 22, 0);
    ctx.lineTo(topX + 22, 0);
    ctx.lineTo(topX + 74, virtH * 0.85);
    ctx.lineTo(topX - 64, virtH * 0.85);
    ctx.closePath();
    ctx.fill();
  }

  // Swaying foreground Cỏ Mang Cá (Gillyweed) fronds on left & right lakebed corners
  const kelpAnchors = [0.04, 0.085, 0.915, 0.96];
  for (let k = 0; k < kelpAnchors.length; k++) {
    const kx = virtW * kelpAnchors[k];
    const kh = virtH * (k === 0 || k === 3 ? 0.34 : 0.26);
    const sway = Math.sin(now * 1.35 + k * 1.2) * 14;
    ctx.beginPath();
    ctx.moveTo(kx, virtH);
    ctx.quadraticCurveTo(kx + sway * 0.6, virtH - kh * 0.55, kx + sway, virtH - kh);
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.28)';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Rising Bubble-Head Charm (Bùa Đầu Bong Bóng) magical bubbles
  for (let i = 0; i < 12; i++) {
    const prog = (now * (0.11 + (i % 4) * 0.032) + i * 0.19) % 1;
    const bx = virtW * (0.07 + ((i * 83) % 86) / 100) + Math.sin(now * 1.9 + i) * 7;
    const by = virtH - prog * (virtH + 20);
    const rad = 2.4 + (i % 3) * 1.4;
    ctx.beginPath();
    ctx.arc(bx, by, rad, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(167, 243, 208, 0.36)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = 'rgba(224, 242, 254, 0.14)';
    ctx.fill();
  }

  if (host.fishEngine && host.fishEngine.freezeTimer > 0) {
    ctx.fillStyle = 'rgba(125, 211, 252, 0.18)';
    ctx.fillRect(0, 0, virtW, virtH);
    // Drifting Glacius frost stars
    ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
    for (let f = 0; f < 8; f++) {
      const fx = virtW * (0.12 + f * 0.11) + Math.sin(now * 1.4 + f) * 12;
      const fy = virtH * (0.18 + ((f * 29) % 64) / 100);
      drawFourPointStar(ctx, fx, fy, 5, 1.8);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function getFishSpeciesAtlasCell(species: FishSpeciesId): { col: number; row: number } {
  switch (species) {
    case 'minnow':
      return { col: 0, row: 0 };
    case 'clown':
      return { col: 1, row: 0 };
    case 'emerald_koi':
      return { col: 2, row: 0 };
    case 'moon_jelly':
      return { col: 3, row: 0 };
    case 'puffer_bomb':
      return { col: 0, row: 1 };
    case 'golden_ray':
      return { col: 1, row: 1 };
    case 'leviathan_carp':
      return { col: 2, row: 1 };
  }
}

export function drawFishMissionCanvasBar(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  engine: FishShooterEngine,
  hudX: number,
  barY: number,
  hudW: number,
  nowSec: number
): void {
  const missions = engine.missions;
  if (!missions || missions.length === 0) return;

  const barH = 22;
  const gap = 6;
  const needsOnlyMissions = engine.score >= engine.targetScore && !engine.allMissionsCompleted;
  const atlas =
    host.blackLakeCreaturesAtlas &&
    host.blackLakeCreaturesAtlas.complete &&
    host.blackLakeCreaturesAtlas.naturalWidth >= 1024
      ? host.blackLakeCreaturesAtlas
      : null;

  ctx.save();
  ctx.font = '800 10.5px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textBaseline = 'middle';

  const items = missions.map((m: FishStageMission) => {
    const countText = m.completed ? '✓' : `${m.current}/${m.target}`;
    const labelText = `${m.shortLabelVi} ${countText}`;
    const textW = Math.ceil(ctx.measureText(labelText).width);
    const pillW = Math.min(Math.floor((hudW - gap * (missions.length - 1)) / missions.length), textW + 30);
    return { m, labelText, pillW: Math.max(76, pillW) };
  });

  const totalW = items.reduce((s, it) => s + it.pillW, 0) + gap * Math.max(0, items.length - 1);
  let curX = hudX + (hudW - totalW) * 0.5;
  const pulse = 0.55 + 0.45 * Math.sin(nowSec * 7.5);

  for (const { m, labelText, pillW } of items) {
    drawRoundedRect(ctx, curX, barY, pillW, barH, 11);
    ctx.fillStyle = m.completed
      ? 'rgba(6, 78, 59, 0.92)'
      : needsOnlyMissions
        ? `rgba(69, 26, 3, ${(0.86 + pulse * 0.1).toFixed(2)})`
        : 'rgba(6, 28, 36, 0.90)';
    ctx.fill();

    ctx.lineWidth = needsOnlyMissions && !m.completed ? 1.8 : 1.25;
    ctx.strokeStyle = m.completed
      ? '#34d399'
      : needsOnlyMissions
        ? `rgba(253, 224, 71, ${(0.72 + pulse * 0.28).toFixed(2)})`
        : 'rgba(244, 198, 104, 0.72)';
    ctx.stroke();

    // Miniature icon on the left side of the mission pill
    const icoCx = curX + 12;
    const icoCy = barY + barH * 0.5;
    if (m.species && atlas) {
      const cell = getFishSpeciesAtlasCell(m.species);
      const cellW = atlas.naturalWidth / 4;
      const cellH = atlas.naturalHeight / 2;
      ctx.drawImage(
        atlas,
        cell.col * cellW,
        cell.row * cellH,
        cellW,
        cellH,
        icoCx - 8,
        icoCy - 8,
        16,
        16
      );
    } else if (m.species) {
      ctx.beginPath();
      ctx.arc(icoCx, icoCy, 5, 0, Math.PI * 2);
      ctx.fillStyle = FISH_SPECIES_CATALOG[m.species].bodyColor;
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1;
      ctx.stroke();
    } else if (m.kind === 'collect_weapon') {
      ctx.fillStyle = '#38bdf8';
      drawFourPointStar(ctx, icoCx, icoCy, 6, 2.2);
      ctx.fill();
    } else if (m.kind === 'reach_combo') {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(icoCx + 1, icoCy - 6);
      ctx.lineTo(icoCx - 4, icoCy + 0.5);
      ctx.lineTo(icoCx, icoCy + 0.5);
      ctx.lineTo(icoCx - 1, icoCy + 6);
      ctx.lineTo(icoCx + 4, icoCy - 0.5);
      ctx.lineTo(icoCx, icoCy - 0.5);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(icoCx, icoCy, 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(icoCx, icoCy, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = '#fde047';
      ctx.fill();
    }

    ctx.fillStyle = m.completed ? '#a7f3d0' : needsOnlyMissions ? '#fef08a' : '#fffbeb';
    ctx.textAlign = 'left';
    ctx.fillText(labelText, curX + 23, icoCy, Math.max(40, pillW - 28));

    curX += pillW + gap;
  }

  ctx.restore();
}

export function drawFishEntity(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  fish: SwimmingFish,
  cx: number,
  cy: number,
  unitScale: number,
  frozen: boolean,
  nowSec: number,
  isMissionTarget = false
): void {
  const def = FISH_SPECIES_CATALOG[fish.species];
  const r = Math.max(10, fish.radius * unitScale);
  const wag = Math.sin(fish.tailPhase) * 0.32;

  ctx.save();
  ctx.translate(cx, cy);

  // Underwater Black Lake shadow
  ctx.beginPath();
  ctx.ellipse(0, r * 0.74, r * 0.84, r * 0.26, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(2, 14, 22, 0.36)';
  ctx.fill();

  ctx.save();
  ctx.scale(fish.dir, 1);

  const atlas =
    host.blackLakeCreaturesAtlas &&
    host.blackLakeCreaturesAtlas.complete &&
    host.blackLakeCreaturesAtlas.naturalWidth >= 1024
      ? host.blackLakeCreaturesAtlas
      : null;

  if (atlas) {
    // Painterly 2.5D Mystical Underwater Sea Creature Atlas (4×2 of 256×256)
    let cellCol = 0;
    let cellRow = 0;
    let sizeMult = 2.55;
    switch (fish.species) {
      case 'minnow': // Cá Plimpy Lam (Lantern Anglerfish)
        cellCol = 0;
        cellRow = 0;
        sizeMult = 2.52;
        break;
      case 'clown': // Quỷ Nước Grindylow (Leafy Sea-Dragon / Hippocampus)
        cellCol = 1;
        cellRow = 0;
        sizeMult = 2.62;
        break;
      case 'emerald_koi': // Thủy Xà Slytherin (Emerald Sea-Serpent Dragon)
        cellCol = 2;
        cellRow = 0;
        sizeMult = 2.7;
        break;
      case 'moon_jelly': // Sứa Ánh Trăng Huyền Bí (Moon Crystal Jellyfish)
        cellCol = 3;
        cellRow = 0;
        sizeMult = 2.62;
        break;
      case 'puffer_bomb': // Cá Nóc Gai Tinh Quang (Glowing Spiky Sea Pufferfish)
        cellCol = 0;
        cellRow = 1;
        sizeMult = 2.58;
        break;
      case 'golden_ray': // Cá Đuối Hoàng Kim (Golden Celestial Manta Ray)
        cellCol = 1;
        cellRow = 1;
        sizeMult = 2.74;
        break;
      case 'leviathan_carp': // Mực Khổng Lồ Hồ Đen (Colossal Royal Kraken Boss)
        cellCol = 2;
        cellRow = 1;
        sizeMult = 2.95;
        break;
    }

    // Magical underwater bioluminescent aura behind special sea creatures
    if (fish.species === 'leviathan_carp') {
      ctx.save();
      ctx.rotate(nowSec * 0.75);
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.24, 0, Math.PI * 2);
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.76)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    } else if (fish.species === 'puffer_bomb') {
      const pulse = 1 + Math.sin(nowSec * 7.5 + fish.uid) * 0.07;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.12 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.68)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    } else if (fish.species === 'golden_ray') {
      for (let s = 1; s <= 3; s++) {
        ctx.beginPath();
        ctx.arc(
          -r * (0.65 + s * 0.28),
          Math.sin(nowSec * 7 + s) * r * 0.14,
          Math.max(1.4, r * (0.09 - s * 0.02)),
          0,
          Math.PI * 2
        );
        ctx.fillStyle = 'rgba(253, 224, 71, 0.68)';
        ctx.fill();
      }
    } else if (fish.species === 'moon_jelly') {
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.05, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
      ctx.fill();
    }

    const swimTilt = Math.sin(fish.tailPhase) * 0.082;
    const squash = 1 + Math.sin(fish.tailPhase * 1.35) * 0.032;
    ctx.save();
    ctx.rotate(swimTilt);
    ctx.scale(squash, 2 - squash);
    const dSz = r * sizeMult;
    ctx.drawImage(
      atlas,
      cellCol * 256,
      cellRow * 256,
      256,
      256,
      -dSz * 0.5,
      -dSz * 0.5,
      dSz,
      dSz
    );
    ctx.restore();

    if (fish.hitFlash > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.02, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(254, 249, 195, 0.36)';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (fish.species === 'leviathan_carp') {
    // BOSS: MỰC KHỔNG LỒ HỒ ĐEN (Giant Squid of Hogwarts)
    ctx.save();
    ctx.rotate(nowSec * 0.75);
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.18, 0, Math.PI * 2);
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 7 sweeping undulating tentacles with golden suction dots
    for (let t = -3; t <= 3; t++) {
      const baseY = t * r * 0.17;
      const wave1 = Math.sin(fish.tailPhase + t * 0.65) * r * 0.24;
      const wave2 = Math.cos(fish.tailPhase * 0.9 + t * 0.8) * r * 0.28;
      ctx.beginPath();
      ctx.moveTo(-r * 0.32, baseY);
      ctx.bezierCurveTo(
        -r * 0.85,
        baseY + wave1,
        -r * 1.32,
        baseY - wave2,
        -r * 1.68,
        baseY + wave1 * 0.75
      );
      ctx.strokeStyle = t % 2 === 0 ? '#be123c' : '#881337';
      ctx.lineWidth = Math.max(2.2, r * (0.14 - Math.abs(t) * 0.015));
      ctx.lineCap = 'round';
      ctx.stroke();

      // Golden suction ring spot
      ctx.beginPath();
      ctx.arc(-r * 0.92, baseY + wave1 * 0.45, Math.max(1.4, r * 0.048), 0, Math.PI * 2);
      ctx.fillStyle = '#fde047';
      ctx.fill();
    }

    // Spearhead royal squid mantle & lateral fins
    ctx.beginPath();
    ctx.moveTo(r * 1.18, 0);
    ctx.quadraticCurveTo(r * 0.55, -r * 0.92, -r * 0.35, -r * 0.58);
    ctx.lineTo(-r * 0.52, 0);
    ctx.lineTo(-r * 0.35, r * 0.58);
    ctx.quadraticCurveTo(r * 0.55, r * 0.92, r * 1.18, 0);
    ctx.closePath();
    const sqGrad = ctx.createRadialGradient(r * 0.25, -r * 0.18, r * 0.1, 0, 0, r * 1.18);
    sqGrad.addColorStop(0, fish.hitFlash > 0 ? '#ffffff' : '#fda4af');
    sqGrad.addColorStop(0.52, fish.hitFlash > 0 ? '#fde047' : '#be123c');
    sqGrad.addColorStop(1, '#4c0519');
    ctx.fillStyle = sqGrad;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#facc15';
    ctx.stroke();

    // Golden Hogwarts brow crown mark
    ctx.fillStyle = '#fde047';
    drawFourPointStar(ctx, r * 0.72, 0, r * 0.18, r * 0.07);
    ctx.fill();

    // Fierce glowing amber squid eye
    ctx.beginPath();
    ctx.arc(r * 0.28, -r * 0.2, Math.max(3.5, r * 0.2), 0, Math.PI * 2);
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(r * 0.31, -r * 0.2, Math.max(1.4, r * 0.06), Math.max(2.6, r * 0.15), 0, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
  } else if (fish.species === 'golden_ray') {
    // CÁ ĐUỐI HOÀNG KIM (Golden Celestial Manta Ray)
    const glide = Math.sin(fish.tailPhase * 1.6) * r * 0.18;
    // Whip-like golden manta tail
    ctx.beginPath();
    ctx.moveTo(-r * 0.45, 0);
    ctx.quadraticCurveTo(-r * 1.05, glide, -r * 1.55, -glide * 0.65);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = Math.max(2, r * 0.09);
    ctx.lineCap = 'round';
    ctx.stroke();

    // Wide sweeping diamond manta ray wings
    ctx.beginPath();
    ctx.moveTo(r * 0.95, 0);
    ctx.quadraticCurveTo(r * 0.25, -r * 1.08 + glide * 0.5, -r * 0.55, -r * 0.24);
    ctx.lineTo(-r * 0.65, 0);
    ctx.lineTo(-r * 0.55, r * 0.24);
    ctx.quadraticCurveTo(r * 0.25, r * 1.08 - glide * 0.5, r * 0.95, 0);
    ctx.closePath();
    const gGrad = ctx.createRadialGradient(r * 0.18, -r * 0.12, r * 0.08, 0, 0, r * 1.05);
    gGrad.addColorStop(0, fish.hitFlash > 0 ? '#ffffff' : '#fef9c3');
    gGrad.addColorStop(0.55, '#eab308');
    gGrad.addColorStop(1, '#854d0e');
    ctx.fillStyle = gGrad;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#fef08a';
    ctx.stroke();

    // Bioluminescent aqua rune spots on manta wings
    ctx.fillStyle = '#67e8f9';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(r * 0.12, side * r * 0.36, Math.max(1.8, r * 0.07), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (fish.species === 'puffer_bomb') {
    // CÁ NÓC GAI TINH QUANG (Glowing Spiky Sea Pufferfish)
    const pulse = 1 + Math.sin(nowSec * 6.5 + fish.uid) * 0.055;
    // Fluttering caudal tail fin
    ctx.beginPath();
    ctx.moveTo(-r * 0.65, 0);
    ctx.lineTo(-r * 1.15, -r * 0.32 + wag * r * 0.25);
    ctx.lineTo(-r * 1.15, r * 0.32 + wag * r * 0.25);
    ctx.closePath();
    ctx.fillStyle = '#2dd4bf';
    ctx.fill();

    // Radiating crystal sea-spines around inflated pufferfish body
    for (let i = 0; i < 10; i++) {
      const ang = ((Math.PI * 2) / 10) * i;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * r * 0.72 * pulse, Math.sin(ang) * r * 0.68 * pulse);
      ctx.lineTo(Math.cos(ang) * r * 1.04 * pulse, Math.sin(ang) * r * 0.98 * pulse);
      ctx.strokeStyle = i % 2 === 0 ? '#67e8f9' : '#fde047';
      ctx.lineWidth = Math.max(1.8, r * 0.08);
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Inflated golden-coral pufferfish body
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.82 * pulse, r * 0.74 * pulse, 0, 0, Math.PI * 2);
    const pOrb = ctx.createRadialGradient(r * 0.2, -r * 0.2, r * 0.08, 0, 0, r * 0.86);
    pOrb.addColorStop(0, fish.hitFlash > 0 ? '#ffffff' : '#fef3c7');
    pOrb.addColorStop(0.58, fish.hitFlash > 0 ? '#fde047' : '#f59e0b');
    pOrb.addColorStop(1, '#b45309');
    ctx.fillStyle = pOrb;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#67e8f9';
    ctx.stroke();

    // Wide expressive sea-pufferfish eye
    ctx.beginPath();
    ctx.arc(r * 0.38, -r * 0.14, Math.max(2.6, r * 0.18), 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.42, -r * 0.14, Math.max(1.3, r * 0.09), 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
  } else if (fish.species === 'moon_jelly') {
    // LINH QUANG HỘ MỆNH (Expecto Patronum Silvery Spirit Wisp)
    const pulse = 1 + Math.sin(nowSec * 4.2 + fish.uid) * 0.09;
    for (let t = -2; t <= 2; t++) {
      const ty = t * r * 0.18;
      const wispWave = Math.sin(fish.tailPhase + t * 0.8) * r * 0.26;
      ctx.beginPath();
      ctx.moveTo(-r * 0.1, ty);
      ctx.quadraticCurveTo(-r * 0.72, ty + wispWave, -r * 1.32, ty - wispWave * 0.6);
      ctx.strokeStyle = t % 2 === 0 ? 'rgba(224, 242, 254, 0.85)' : 'rgba(125, 211, 252, 0.68)';
      ctx.lineWidth = Math.max(1.6, r * 0.1);
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Translucent Patronus dome
    ctx.beginPath();
    ctx.ellipse(r * 0.12, 0, r * 0.78 * pulse, r * 0.68 * pulse, 0, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.quadraticCurveTo(-r * 0.35, 0, r * 0.12, -r * 0.68 * pulse);
    ctx.closePath();
    const patGrad = ctx.createRadialGradient(r * 0.22, -r * 0.12, r * 0.08, 0, 0, r * 0.9);
    patGrad.addColorStop(0, '#ffffff');
    patGrad.addColorStop(0.55, 'rgba(125, 211, 252, 0.88)');
    patGrad.addColorStop(1, 'rgba(99, 102, 241, 0.55)');
    ctx.fillStyle = patGrad;
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Orbiting Patronus star-spark
    ctx.fillStyle = '#ffffff';
    drawFourPointStar(ctx, r * 0.35, 0, r * 0.22, r * 0.07);
    ctx.fill();
  } else if (fish.species === 'emerald_koi') {
    // THỦY XÀ SLYTHERIN (Slytherin Horned Water Serpent)
    // Sinuous segmented emerald-silver body
    for (let seg = 4; seg >= 0; seg--) {
      const sx = -seg * r * 0.32;
      const sy = Math.sin(fish.tailPhase - seg * 0.7) * r * 0.22;
      const sr = r * (0.46 - seg * 0.055);
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(3, sr), 0, Math.PI * 2);
      ctx.fillStyle = seg % 2 === 0 ? '#059669' : '#10b981';
      ctx.fill();
      ctx.strokeStyle = '#a7f3d0';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    // Serpent head + silver horns + forked scarlet tongue
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(r * 0.88, r * 0.05);
    ctx.lineTo(r * 1.18, r * 0.02 + wag * r * 0.2);
    ctx.lineTo(r * 1.28, -r * 0.06 + wag * r * 0.2);
    ctx.moveTo(r * 1.18, r * 0.02 + wag * r * 0.2);
    ctx.lineTo(r * 1.28, r * 0.1 + wag * r * 0.2);
    ctx.stroke();

    // Silver Slytherin horns
    ctx.beginPath();
    ctx.moveTo(r * 0.22, -r * 0.28);
    ctx.quadraticCurveTo(-r * 0.1, -r * 0.78, -r * 0.42, -r * 0.62);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = Math.max(2, r * 0.1);
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(r * 0.36, 0, r * 0.62, r * 0.44, 0, 0, Math.PI * 2);
    const serpGrad = ctx.createRadialGradient(r * 0.45, -r * 0.12, r * 0.08, r * 0.3, 0, r * 0.65);
    serpGrad.addColorStop(0, fish.hitFlash > 0 ? '#ffffff' : '#6ee7b7');
    serpGrad.addColorStop(0.6, '#047857');
    serpGrad.addColorStop(1, '#022c22');
    ctx.fillStyle = serpGrad;
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Glowing silver-gold serpent eye
    ctx.beginPath();
    ctx.arc(r * 0.56, -r * 0.12, Math.max(2.4, r * 0.14), 0, Math.PI * 2);
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.fillStyle = '#022c22';
    ctx.fillRect(r * 0.55, -r * 0.22, 1.6, r * 0.2);
  } else if (fish.species === 'clown') {
    // QUỶ NƯỚC GRINDYLOW (Black Lake Horned Water Demon)
    // 4 writhing grasping tentacles
    for (let t = -1.5; t <= 1.5; t += 1) {
      const ty = t * r * 0.22;
      const tw = Math.sin(fish.tailPhase * 1.2 + t) * r * 0.26;
      ctx.beginPath();
      ctx.moveTo(-r * 0.2, ty);
      ctx.quadraticCurveTo(-r * 0.78, ty + tw, -r * 1.28, ty - tw * 0.5);
      ctx.strokeStyle = '#4d7c0f';
      ctx.lineWidth = Math.max(1.8, r * 0.11);
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Twin dark curved Grindylow horns
    ctx.strokeStyle = '#1a2e05';
    ctx.lineWidth = Math.max(2, r * 0.11);
    ctx.beginPath();
    ctx.moveTo(r * 0.18, -r * 0.36);
    ctx.quadraticCurveTo(-r * 0.08, -r * 0.92, -r * 0.34, -r * 0.78);
    ctx.moveTo(r * 0.36, -r * 0.28);
    ctx.quadraticCurveTo(r * 0.16, -r * 0.82, -r * 0.08, -r * 0.74);
    ctx.stroke();

    // Bulbous pale-green Grindylow head-torso
    ctx.beginPath();
    ctx.ellipse(r * 0.2, 0, r * 0.76, r * 0.58, 0, 0, Math.PI * 2);
    const grGrad = ctx.createRadialGradient(r * 0.32, -r * 0.16, r * 0.08, r * 0.15, 0, r * 0.8);
    grGrad.addColorStop(0, fish.hitFlash > 0 ? '#ffffff' : '#d9f99d');
    grGrad.addColorStop(0.6, fish.hitFlash > 0 ? '#fde047' : '#65a30d');
    grGrad.addColorStop(1, '#365314');
    ctx.fillStyle = grGrad;
    ctx.fill();
    ctx.strokeStyle = '#1a2e05';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Fierce glowing yellow Grindylow eye
    ctx.beginPath();
    ctx.arc(r * 0.52, -r * 0.12, Math.max(2.6, r * 0.18), 0, Math.PI * 2);
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.56, -r * 0.12, Math.max(1.2, r * 0.08), 0, Math.PI * 2);
    ctx.fillStyle = '#1a2e05';
    ctx.fill();
  } else {
    // CÁ PLIMPY LAM (Magical Plimpy of the Black Lake — round body + 2 kicking webbed legs!)
    for (const leg of [-1, 1]) {
      const kick = Math.sin(fish.tailPhase * 1.3 + leg) * r * 0.25;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = Math.max(1.8, r * 0.11);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.55, leg * r * 0.24);
      ctx.lineTo(-r * 1.05, leg * r * 0.36 + kick);
      ctx.lineTo(-r * 1.28, leg * r * 0.22 + kick);
      ctx.stroke();
    }

    // Glowing dorsal spell-lure antenna
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(r * 0.1, -r * 0.62);
    ctx.quadraticCurveTo(r * 0.45, -r * 1.05, r * 0.68, -r * 0.78);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r * 0.68, -r * 0.78, Math.max(2, r * 0.13), 0, Math.PI * 2);
    ctx.fillStyle = '#fde047';
    ctx.fill();

    // Plump spherical Plimpy body
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.88, r * 0.74, 0, 0, Math.PI * 2);
    const plGrad = ctx.createRadialGradient(r * 0.22, -r * 0.18, r * 0.08, 0, 0, r * 0.92);
    plGrad.addColorStop(0, fish.hitFlash > 0 ? '#ffffff' : def.bellyColor);
    plGrad.addColorStop(0.58, fish.hitFlash > 0 ? '#fde047' : def.bodyColor);
    plGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = plGrad;
    ctx.fill();
    ctx.strokeStyle = frozen ? '#bae6fd' : '#082f49';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Big expressive Plimpy eye
    ctx.beginPath();
    ctx.arc(r * 0.44, -r * 0.14, Math.max(2.5, r * 0.19), 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.48, -r * 0.14, Math.max(1.3, r * 0.1), 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
  }

  ctx.restore(); // end flip scale

  // Frost shimmer crystal ring when Glacius or Frost Shard chill is active
  if (frozen || (fish.chillTimer ?? 0) > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.06, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.88)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Golden quest target reticle & bouncing chevron arrow for active stage mission species
  if (isMissionTarget) {
    const pulse = 1 + Math.sin(nowSec * 6.4 + fish.uid) * 0.06;
    ctx.save();
    ctx.rotate(nowSec * 0.9 + fish.uid * 0.3);
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.18 * pulse, 0, Math.PI * 2);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.88)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const bob = Math.abs(Math.sin(nowSec * 5.2 + fish.uid)) * 4;
    const arrowY = -r * 1.38 - 10 - bob;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, arrowY + 7);
    ctx.lineTo(-5.5, arrowY);
    ctx.lineTo(5.5, arrowY);
    ctx.closePath();
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  // Mini HP bar above multi-HP damaged creature or Giant Squid boss
  if ((fish.maxHp > 1 && fish.hp < fish.maxHp) || fish.species === 'leviathan_carp') {
    const barW = Math.max(24, r * 1.45);
    const barH = 4.5;
    const bx = -barW * 0.5;
    const topExtentMult =
      fish.species === 'leviathan_carp'
        ? 1.42
        : fish.species === 'golden_ray' || fish.species === 'emerald_koi'
          ? 1.34
          : fish.species === 'moon_jelly' || fish.species === 'clown'
            ? 1.28
            : 1.24;
    const by = -r * topExtentMult - 7;
    const hpRatio = Math.max(0, Math.min(1, fish.hp / Math.max(1, fish.maxHp)));
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
    ctx.fillStyle =
      hpRatio < 0.35 ? '#fb7185' : fish.species === 'leviathan_carp' ? '#facc15' : '#34d399';
    ctx.fillRect(bx, by, barW * hpRatio, barH);
  }

  ctx.restore();
}

export function drawFishAmmoDrop(
  ctx: CanvasRenderingContext2D,
  drop: FloatingAmmoDrop,
  dx: number,
  dy: number,
  unitScale: number,
  nowSec: number,
  isMissionTarget = false
): void {
  const wDef = FISH_WEAPON_CATALOG[drop.weaponId];
  const r = Math.max(16, drop.radius * unitScale);
  const remainAge = drop.maxAge - drop.age;
  if (remainAge < 2.8 && Math.sin(nowSec * 18) < -0.25) {
    return;
  }

  ctx.save();
  ctx.translate(dx, dy);

  // Outer pulsing sea-pearl beacon aura
  const pulse = 0.88 + 0.14 * Math.sin(nowSec * 5.2 + drop.uid);
  const halo = ctx.createRadialGradient(0, 0, r * 0.25, 0, 0, r * 1.65 * pulse);
  halo.addColorStop(0, wDef.accentColor);
  halo.addColorStop(0.55, 'rgba(56, 189, 248, 0.24)');
  halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.65 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Rotating golden-aqua shoot-target reticle ring
  ctx.save();
  ctx.rotate(nowSec * 1.35 + drop.uid);
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Iridescent ocean pearl-bubble capsule body
  const sphereGrad = ctx.createRadialGradient(-r * 0.3, -r * 0.32, r * 0.1, 0, 0, r);
  sphereGrad.addColorStop(0, '#ffffff');
  sphereGrad.addColorStop(0.32, wDef.accentColor);
  sphereGrad.addColorStop(0.78, 'rgba(8, 47, 73, 0.92)');
  sphereGrad.addColorStop(1, 'rgba(4, 22, 38, 0.96)');
  ctx.fillStyle = sphereGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fffbeb';
  ctx.stroke();

  // Distinct crisp weapon vector emblem inside the capsule
  ctx.save();
  ctx.strokeStyle = '#fffbeb';
  ctx.fillStyle = '#fde047';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (drop.weaponId === 'trident_spread') {
    // 3-prong golden trident head
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#fde047';
    for (const ang of [-0.42, 0, 0.42]) {
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, r * 0.42);
      ctx.lineTo(0, -r * 0.46);
      ctx.lineTo(-r * 0.14, -r * 0.24);
      ctx.moveTo(0, -r * 0.46);
      ctx.lineTo(r * 0.14, -r * 0.24);
      ctx.stroke();
      ctx.restore();
    }
  } else if (drop.weaponId === 'chain_lightning') {
    // Crackling thunderbolt glyph
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(r * 0.12, -r * 0.56);
    ctx.lineTo(-r * 0.32, r * 0.04);
    ctx.lineTo(r * 0.02, r * 0.04);
    ctx.lineTo(-r * 0.14, r * 0.56);
    ctx.lineTo(r * 0.34, -r * 0.08);
    ctx.lineTo(0, -r * 0.08);
    ctx.closePath();
    ctx.fill();
  } else if (drop.weaponId === 'piercing_lance') {
    // Diagonal emerald-gold armor-piercing sea harpoon
    ctx.rotate(-Math.PI * 0.25);
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(r * 0.58, 0);
    ctx.lineTo(-r * 0.12, -r * 0.26);
    ctx.lineTo(-r * 0.02, 0);
    ctx.lineTo(-r * 0.12, r * 0.26);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#6ee7b7';
    ctx.beginPath();
    ctx.moveTo(-r * 0.55, 0);
    ctx.lineTo(r * 0.35, 0);
    ctx.stroke();
  } else if (drop.weaponId === 'vortex_bomb') {
    // Swirling tidal whirlpool spiral
    ctx.lineWidth = 2.1;
    ctx.strokeStyle = '#fffbeb';
    for (let arm = 0; arm < 3; arm++) {
      const baseA = nowSec * 3.2 + arm * ((Math.PI * 2) / 3);
      ctx.beginPath();
      for (let st = 0; st <= 10; st++) {
        const frac = st / 10;
        const a = baseA + frac * 2.2;
        const sr = frac * r * 0.56;
        const px = Math.cos(a) * sr;
        const py = Math.sin(a) * sr;
        if (st === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  } else {
    // Rapid Frost 6-point glacial star
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3 + nowSec * 0.8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -r * 0.5, Math.sin(a) * -r * 0.5);
      ctx.lineTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Glossy pearl specular crescent at top-left
  ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.32, -r * 0.34, r * 0.26, r * 0.14, -0.6, 0, Math.PI * 2);
  ctx.fill();

  // Clear mini tag right below orb so players immediately know to shoot it
  const tagText = `BẮN: ${wDef.badgeVi}`;
  ctx.font = '700 11px "Be Vietnam Pro", system-ui, sans-serif';
  const tagW = Math.max(62, Math.ceil(ctx.measureText(tagText).width) + 12);
  const tagH = 17;
  drawRoundedRect(ctx, -tagW * 0.5, r + 4, tagW, tagH, 8);
  ctx.fillStyle = 'rgba(4, 22, 36, 0.92)';
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = wDef.accentColor;
  ctx.stroke();
  ctx.fillStyle = '#fffbeb';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tagText, 0, r + 4 + tagH * 0.5);

  if (isMissionTarget) {
    const bob = Math.abs(Math.sin(nowSec * 5.6 + drop.uid)) * 4;
    const arrowY = -r * 1.32 - 8 - bob;
    ctx.beginPath();
    ctx.moveTo(0, arrowY + 7);
    ctx.lineTo(-5.5, arrowY);
    ctx.lineTo(5.5, arrowY);
    ctx.closePath();
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  ctx.restore();
}

export function drawFishShooterScene(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  engine: FishShooterEngine
): void {
  const virt = host.getVirtualCanvasSize();
  const vp = host.getFishViewportMetrics(virt.w, virt.h);
  const now = performance.now();
  const nowSec = now * 0.001;
  const isSandbox = host.isSandboxMode();
  const toX = (ax: number) => vp.offsetX + ax * vp.scaleX;
  const toY = (ay: number) => vp.offsetY + ay * vp.scaleY;

  const wardX = toX(6);
  const wardY = toY(6);
  const wardW = (engine.arenaW - 12) * vp.scaleX;
  const wardH = (engine.arenaH - 14) * vp.scaleY;

  // Clip ocean creatures, floating drops, nets & projectiles cleanly inside the golden ward frame
  ctx.save();
  drawRoundedRect(ctx, wardX, wardY, wardW, wardH, 12);
  ctx.clip();

  // 1. Swimming Black Lake Magical Creatures
  const frozen = engine.freezeTimer > 0;
  for (const fish of engine.fishList) {
    drawFishEntity(
      host,
      ctx,
      fish,
      toX(fish.x),
      toY(fish.y),
      vp.unitScale,
      frozen,
      nowSec,
      engine.isTargetMissionSpecies(fish.species)
    );
  }

  // 1B. Floating Shoot-to-Collect Mystical Ocean Ammo Capsules ("bắn vào để lấy")
  const weaponMissionActive = engine.hasIncompleteWeaponMission;
  for (const drop of engine.ammoDrops) {
    drawFishAmmoDrop(
      ctx,
      drop,
      toX(drop.x),
      toY(drop.y),
      vp.unitScale,
      nowSec,
      weaponMissionActive
    );
  }

  // 2. Expanding Hogwarts Runic Binding Circles, Whirlpool Vortexes & Shockwave Blasts
  for (const net of engine.nets) {
    const t = Math.min(1, net.age / net.duration);
    const alpha = Math.max(0, 1 - t);
    const nx = toX(net.x);
    const ny = toY(net.y);
    const rad = net.radius * (0.45 + t * 0.65) * vp.unitScale;
    const wStyle = net.weaponId && net.weaponId !== 'normal' ? FISH_WEAPON_CATALOG[net.weaponId] : null;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(nx, ny, rad, 0, Math.PI * 2);
    ctx.fillStyle =
      net.weaponId === 'vortex_bomb'
        ? 'rgba(251, 113, 133, 0.26)'
        : net.isExplosion
          ? 'rgba(45, 212, 191, 0.28)'
          : net.tier === 3
            ? 'rgba(250, 204, 21, 0.24)'
            : net.tier === 2
              ? 'rgba(56, 189, 248, 0.22)'
              : 'rgba(103, 232, 249, 0.22)';
    ctx.fill();
    ctx.lineWidth = net.isExplosion ? 3.2 : 2.2;
    ctx.strokeStyle = wStyle
      ? wStyle.accentColor
      : net.isExplosion
        ? '#67e8f9'
        : net.tier === 3
          ? '#fde047'
          : net.tier === 2
            ? '#38bdf8'
            : '#a5f3fc';
    ctx.stroke();

    if (net.weaponId === 'vortex_bomb') {
      // Swirling abyssal whirlpool spiral arms
      for (let arm = 0; arm < 4; arm++) {
        const baseA = -t * 4.2 + arm * (Math.PI * 0.5);
        ctx.beginPath();
        for (let st = 0; st <= 8; st++) {
          const frac = st / 8;
          const a = baseA + frac * 1.8;
          const sr = rad * (0.18 + frac * 0.78);
          const px = nx + Math.cos(a) * sr;
          const py = ny + Math.sin(a) * sr;
          if (st === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = arm % 2 === 0 ? '#fb7185' : '#2dd4bf';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
    } else if (net.isExplosion) {
      // Bioluminescent Pufferfish Sea-Crystal Tidal Shockwave Rays
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI / 4) * i + t * 0.8;
        ctx.beginPath();
        ctx.moveTo(nx + Math.cos(ang) * rad * 0.25, ny + Math.sin(ang) * rad * 0.25);
        ctx.lineTo(nx + Math.cos(ang) * rad * 0.96, ny + Math.sin(ang) * rad * 0.96);
        ctx.strokeStyle = i % 2 === 0 ? '#67e8f9' : '#fde047';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    } else {
      // Rotating Hogwarts 6-point Arcane Hexagram & inner rune circle
      ctx.beginPath();
      ctx.arc(nx, ny, rad * 0.68, 0, Math.PI * 2);
      ctx.lineWidth = 1.1;
      ctx.stroke();

      for (let tri = 0; tri < 2; tri++) {
        ctx.beginPath();
        for (let v = 0; v < 3; v++) {
          const ang = t * 1.4 + tri * (Math.PI / 3) + v * ((Math.PI * 2) / 3);
          const vx = nx + Math.cos(ang) * rad * 0.68;
          const vy = ny + Math.sin(ang) * rad * 0.68;
          if (v === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 2B. Crackling Chain-Lightning Arcs jumping across sea creatures
  for (const arc of engine.lightningArcs) {
    const alpha = Math.max(0, 1 - arc.age / arc.duration);
    const x1 = toX(arc.x1);
    const y1 = toY(arc.y1);
    const x2 = toX(arc.x2);
    const y2 = toY(arc.y2);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / len;
    const ny = dx / len;
    ctx.save();
    ctx.globalAlpha = alpha;
    for (const pass of [
      { w: 4.4, col: 'rgba(56, 189, 248, 0.55)' },
      { w: 1.9, col: '#ffffff' },
    ]) {
      ctx.strokeStyle = pass.col;
      ctx.lineWidth = pass.w;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      const segs = 5;
      for (let s = 1; s < segs; s++) {
        const frac = s / segs;
        const jitter = Math.sin(nowSec * 42 + s * 2.7 + arc.x1) * 9 * vp.unitScale;
        ctx.lineTo(x1 + dx * frac + nx * jitter, y1 + dy * frac + ny * jitter);
      }
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Flying Wand Projectiles (Distinct Visuals per Active Ammo Type)
  for (const b of engine.bolts) {
    const bx = toX(b.x);
    const by = toY(b.y);
    const bWeapon = b.weaponId ?? 'normal';
    const wDef = FISH_WEAPON_CATALOG[bWeapon];
    const rad = (5 + b.tier * 2) * vp.unitScale;
    const ang = Math.atan2(b.vy, b.vx);
    const coreColor =
      bWeapon !== 'normal'
        ? wDef.accentColor
        : b.tier === 3
          ? '#fde047'
          : b.tier === 2
            ? '#c084fc'
            : '#fb7185';
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(ang);

    if (bWeapon === 'piercing_lance') {
      // Long blazing emerald-gold armor-piercing sea harpoon
      const lanceLen = rad * 4.4;
      const tailGrad = ctx.createLinearGradient(-lanceLen, 0, rad * 1.4, 0);
      tailGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
      tailGrad.addColorStop(0.65, '#34d399');
      tailGrad.addColorStop(1, '#fef08a');
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(-lanceLen, 0);
      ctx.lineTo(-rad * 0.4, -rad * 0.55);
      ctx.lineTo(rad * 1.65, 0);
      ctx.lineTo(-rad * 0.4, rad * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-lanceLen * 0.5, 0);
      ctx.lineTo(rad * 1.4, 0);
      ctx.stroke();
    } else if (bWeapon === 'trident_spread') {
      // 3-pronged aqua-gold mini trident bolt
      const tailLen = rad * 3.1;
      const tailGrad = ctx.createLinearGradient(-tailLen, 0, rad, 0);
      tailGrad.addColorStop(0, 'rgba(45, 212, 191, 0)');
      tailGrad.addColorStop(1, '#2dd4bf');
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(-tailLen, 0);
      ctx.lineTo(0, -rad * 0.65);
      ctx.lineTo(0, rad * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-rad * 0.5, 0);
      ctx.lineTo(rad * 1.25, 0);
      ctx.moveTo(0, -rad * 0.72);
      ctx.lineTo(rad * 0.95, -rad * 0.42);
      ctx.moveTo(0, rad * 0.72);
      ctx.lineTo(rad * 0.95, rad * 0.42);
      ctx.stroke();
    } else if (bWeapon === 'vortex_bomb') {
      // Spinning coral-teal whirlpool plasma sphere
      const orbR = rad * 1.35;
      const vGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, orbR * 1.35);
      vGrad.addColorStop(0, '#ffffff');
      vGrad.addColorStop(0.45, '#fb7185');
      vGrad.addColorStop(0.85, '#2dd4bf');
      vGrad.addColorStop(1, 'rgba(45, 212, 191, 0)');
      ctx.fillStyle = vGrad;
      ctx.beginPath();
      ctx.arc(0, 0, orbR * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(nowSec * 9);
      ctx.strokeStyle = '#fffbeb';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, orbR * 0.78, 0, Math.PI * 1.35);
      ctx.stroke();
    } else if (bWeapon === 'chain_lightning') {
      // Crackling electric cyan-violet plasma bolt
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-rad * 3.2, 0);
      ctx.lineTo(-rad * 2.1, -rad * 0.55);
      ctx.lineTo(-rad * 1.0, rad * 0.55);
      ctx.lineTo(rad * 0.4, 0);
      ctx.stroke();
      const eGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, rad * 1.45);
      eGrad.addColorStop(0, '#ffffff');
      eGrad.addColorStop(0.5, '#38bdf8');
      eGrad.addColorStop(1, 'rgba(192, 132, 252, 0)');
      ctx.fillStyle = eGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rad * 1.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (bWeapon === 'rapid_frost') {
      // Crystalline glacial ice-diamond shard
      ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
      ctx.beginPath();
      ctx.moveTo(-rad * 2.6, 0);
      ctx.lineTo(0, -rad * 0.5);
      ctx.lineTo(0, rad * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rad * 1.35, 0);
      ctx.lineTo(0, -rad * 0.68);
      ctx.lineTo(-rad * 0.75, 0);
      ctx.lineTo(0, rad * 0.68);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Default luminous spell comet trail
      const tailLen = rad * (2.9 + b.tier * 0.55);
      const tailGrad = ctx.createLinearGradient(-tailLen, 0, rad * 0.5, 0);
      tailGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      tailGrad.addColorStop(1, coreColor);
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(-tailLen, 0);
      ctx.lineTo(0, -rad * 0.58);
      ctx.lineTo(0, rad * 0.58);
      ctx.closePath();
      ctx.fill();

      const orbGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, rad * 1.4);
      orbGrad.addColorStop(0, '#ffffff');
      orbGrad.addColorStop(0.55, coreColor);
      orbGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rad * 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      drawFourPointStar(ctx, rad * 0.2, 0, rad * 0.95, rad * 0.32);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore(); // end ward clip

  // 3B. Full-Backdrop Hogwarts Runic Ward Boundary Frame & Brass Corner Brackets (drawn ABOVE clipped entities)
  ctx.save();
  drawRoundedRect(ctx, wardX, wardY, wardW, wardH, 12);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle =
    engine.freezeTimer > 0
      ? 'rgba(186, 230, 253, 0.72)'
      : 'rgba(244, 198, 104, 0.48)';
  ctx.stroke();
  drawBrassCornerBrackets(ctx, wardX, wardY, wardW, wardH, 12);
  ctx.restore();

  const compactLandscapeHud = virt.h < 410;

  // 4A. Top Dedicated Countdown Timer Bar (drawn ABOVE creatures & bolts inside the full-backdrop ocean)
  if (!compactLandscapeHud) {
    ctx.save();
    drawRoundedRect(ctx, vp.timerBarX, vp.timerBarY, vp.timerBarW, vp.timerBarH, 8);
    const tBg = ctx.createLinearGradient(0, vp.timerBarY, 0, vp.timerBarY + vp.timerBarH);
    tBg.addColorStop(0, 'rgba(7, 30, 46, 0.94)');
    tBg.addColorStop(1, 'rgba(4, 18, 30, 0.97)');
    ctx.fillStyle = tBg;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.32)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 1.5;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.lineWidth = 1.2;
    ctx.strokeStyle =
      !isSandbox && engine.isTimeCritical
        ? 'rgba(239, 68, 68, 0.92)'
        : engine.timeFlashTimer > 0
          ? 'rgba(52, 211, 153, 0.92)'
          : 'rgba(103, 232, 249, 0.62)';
    ctx.stroke();

    const swX = vp.timerBarX + 14;
    const swY = vp.timerBarY + vp.timerBarH * 0.5 + 0.5;
    const swColor =
      !isSandbox && engine.isTimeCritical
        ? '#fca5a5'
        : engine.timeFlashTimer > 0
          ? '#6ee7b7'
          : '#67e8f9';
    ctx.strokeStyle = swColor;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(swX, swY, 5.2, 0, Math.PI * 2);
    ctx.moveTo(swX - 2, swY - 6.8);
    ctx.lineTo(swX + 2, swY - 6.8);
    ctx.moveTo(swX, swY - 5.2);
    ctx.lineTo(swX, swY);
    ctx.lineTo(swX + 2.8, swY + 1.4);
    ctx.stroke();

    const timeText = isSandbox ? '∞' : engine.formatRemainingTime();
    ctx.font = '800 11px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    const timeTextStartX = vp.timerBarX + 24;
    const leftW = 24 + Math.ceil(ctx.measureText(timeText).width) + 10;
    const rightPad = 10;

    ctx.fillStyle =
      !isSandbox && engine.isTimeCritical
        ? 0.5 + 0.5 * Math.sin(now * 0.014) > 0.45
          ? '#fecaca'
          : '#f87171'
        : '#fef3c7';
    ctx.textAlign = 'left';
    ctx.fillText(timeText, timeTextStartX, vp.timerBarY + vp.timerBarH * 0.5);

    const trackX = vp.timerBarX + leftW;
    const trackW = Math.max(40, vp.timerBarW - leftW - rightPad);
    const trackH = 7;
    const trackY = vp.timerBarY + (vp.timerBarH - trackH) * 0.5;
    drawRoundedRect(ctx, trackX, trackY, trackW, trackH, 3.5);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
    ctx.fill();

    const tRatio = isSandbox ? 1 : engine.timeProgressRatio;
    if (tRatio > 0.005) {
      const fillW = Math.max(4, Math.min(trackW, trackW * tRatio));
      drawRoundedRect(ctx, trackX, trackY, fillW, trackH, 3.5);
      const tFill = ctx.createLinearGradient(trackX, trackY, trackX + fillW, trackY);
      if (!isSandbox && engine.isTimeCritical) {
        tFill.addColorStop(0, '#fca5a5');
        tFill.addColorStop(1, '#dc2626');
      } else if (engine.timeFlashTimer > 0) {
        tFill.addColorStop(0, '#6ee7b7');
        tFill.addColorStop(1, '#10b981');
      } else if (tRatio <= 0.45) {
        tFill.addColorStop(0, '#fde047');
        tFill.addColorStop(1, '#f59e0b');
      } else {
        tFill.addColorStop(0, '#38bdf8');
        tFill.addColorStop(1, '#22c55e');
      }
      ctx.fillStyle = tFill;
      ctx.fill();
    }
    ctx.restore();
  }

  // 4B. Top Black Lake Score & Target Arcane Gauge Bar (unified single bar on short landscape)
  ctx.save();
  const hudW = Math.min(vp.arenaPxW - 28, 480);
  const hudX = vp.offsetX + (vp.arenaPxW - hudW) * 0.5;
  const hudY = compactLandscapeHud ? 10 : vp.timerBarY + vp.timerBarH + 4;
  const hudH = 22;
  drawRoundedRect(ctx, hudX, hudY, hudW, hudH, 11);
  ctx.fillStyle = 'rgba(6, 28, 36, 0.92)';
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle =
    engine.activeWeaponTimer > 0 && engine.activeWeapon !== 'normal'
      ? engine.activeWeaponDef.accentColor
      : 'rgba(244, 198, 104, 0.78)';
  ctx.stroke();

  const ratio = Math.max(0, Math.min(1, engine.score / Math.max(1, engine.targetScore)));
  if (ratio > 0.01) {
    drawRoundedRect(ctx, hudX + 3, hudY + 3, Math.max(8, (hudW - 6) * ratio), hudH - 6, 8);
    const barGrad = ctx.createLinearGradient(hudX, hudY, hudX + hudW, hudY);
    barGrad.addColorStop(0, '#059669');
    barGrad.addColorStop(0.55, '#14b8a6');
    barGrad.addColorStop(1, '#facc15');
    ctx.fillStyle = barGrad;
    ctx.fill();
  }

  ctx.fillStyle = '#fffbeb';
  ctx.font = '800 11px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const sep = hudW < 360 ? ' • ' : '  •  ';
  const compactTimePrefix = compactLandscapeHud
    ? `${isSandbox ? '∞' : engine.formatRemainingTime()}${sep}`
    : '';
  const activeWepTag =
    engine.activeWeaponTimer > 0 && engine.activeWeapon !== 'normal'
      ? `${sep}${engine.activeWeaponDef.badgeVi} ${Math.ceil(engine.activeWeaponTimer)}s`
      : '';
  const waitingMissions = engine.score >= engine.targetScore && !engine.allMissionsCompleted;
  const scoreCore = waitingMissions
    ? `Đủ điểm ✓${sep}Hoàn thành nhiệm vụ!`
    : `${engine.score.toLocaleString('vi-VN')} / ${engine.targetScore.toLocaleString('vi-VN')} điểm`;
  const scoreLbl = `${compactTimePrefix}${scoreCore}${
    !waitingMissions && engine.combo >= 2 ? `${sep}COMBO ×${engine.combo}` : ''
  }${activeWepTag}${engine.freezeTimer > 0 ? `${sep}GLACIUS ${Math.ceil(engine.freezeTimer)}s` : ''}`;
  ctx.fillText(scoreLbl, hudX + hudW * 0.5, hudY + hudH * 0.5, Math.max(120, hudW - 18));
  ctx.restore();

  // 4C. Active Stage Missions Pill Strip (must complete all missions + reach targetScore to clear stage)
  drawFishMissionCanvasBar(host, ctx, engine, hudX, hudY + hudH + 4, hudW, nowSec);

  // 5. Arcane Spell Aim Line & Runic Reticle (when playing)
  const tx = toX(engine.turretX);
  const ty = toY(engine.turretY);
  const ax = toX(engine.aimX);
  const ay = toY(engine.aimY);
  const hasSpecialWep = engine.activeWeaponTimer > 0 && engine.activeWeapon !== 'normal';
  const aimColor = hasSpecialWep ? engine.activeWeaponDef.accentColor : '#fde047';
  if (engine.status === 'playing') {
    ctx.save();
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = hasSpecialWep ? aimColor : 'rgba(253, 224, 71, 0.44)';
    ctx.globalAlpha = hasSpecialWep ? 0.62 : 1;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(ax, ay);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.arc(ax, ay, 11, 0, Math.PI * 2);
    ctx.strokeStyle = aimColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = aimColor;
    drawFourPointStar(ctx, ax, ay, 5.5, 1.8);
    ctx.fill();
    ctx.restore();
  }

  // 6. Bottom-Center Hogwarts Elder Wand Arcane Pedestal (Đài Đũa Phép Cơm Nguội — Liên Thanh)
  ctx.save();
  const baseR = Math.max(19, 24 * vp.unitScale);
  const screenAngle = Math.atan2(ay - ty, ax - tx);
  const wandGemColor = hasSpecialWep
    ? engine.activeWeaponDef.accentColor
    : engine.cannonTier === 3
      ? '#fde047'
      : engine.cannonTier === 2
        ? '#e879f9'
        : '#fb7185';

  // Active special weapon duration arc around the turret base
  if (hasSpecialWep) {
    const wepFrac = Math.max(
      0,
      Math.min(1, engine.activeWeaponTimer / Math.max(1, engine.activeWeaponMaxTimer))
    );
    ctx.save();
    ctx.beginPath();
    ctx.arc(tx, ty, baseR * 1.44, Math.PI, Math.PI + Math.PI * wepFrac);
    ctx.strokeStyle = engine.activeWeaponDef.accentColor;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // Rotating Hogwarts runic aura ring around stationary turret socket
  ctx.save();
  ctx.translate(tx, ty);
  ctx.rotate(nowSec * (engine.autoFire ? 1.15 : 0.55));
  ctx.beginPath();
  ctx.arc(0, 0, baseR * 1.28, Math.PI * 1.04, Math.PI * 1.96);
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = hasSpecialWep ? engine.activeWeaponDef.accentColor : 'rgba(250, 204, 21, 0.7)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Stationary Gilded Atlantean Sea-Pearl Turret Socket (never tilts sideways)
  const sockGrad = ctx.createRadialGradient(tx, ty - baseR * 0.25, baseR * 0.12, tx, ty, baseR * 1.06);
  sockGrad.addColorStop(0, hasSpecialWep ? engine.activeWeaponDef.accentColor : '#67e8f9');
  sockGrad.addColorStop(0.55, '#0f766e');
  sockGrad.addColorStop(1, '#042f2e');
  ctx.beginPath();
  ctx.arc(tx, ty + 2, baseR * 1.04, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = sockGrad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = hasSpecialWep ? engine.activeWeaponDef.accentColor : '#fde047';
  ctx.stroke();

  // Rotating Wand / Trident Barrel ONLY (cropped above the stone coral base so base never rotates!)
  ctx.save();
  ctx.translate(tx, ty - 2);
  ctx.rotate(screenAngle + Math.PI * 0.5);
  const recoilOffset = engine.cannonRecoil * 5.5;
  ctx.translate(0, recoilOffset);

  const wandLen = baseR * 1.85;
  const wandAtlas =
    host.blackLakeCreaturesAtlas &&
    host.blackLakeCreaturesAtlas.complete &&
    host.blackLakeCreaturesAtlas.naturalWidth >= 1024
      ? host.blackLakeCreaturesAtlas
      : null;

  if (wandAtlas) {
    const cropSrcH = 148;
    const wBoxW = wandLen * 1.48;
    const wBoxH = wBoxW * (cropSrcH / 256);
    ctx.drawImage(
      wandAtlas,
      3 * 256,
      1 * 256,
      256,
      cropSrcH,
      -wBoxW * 0.5,
      -wBoxH + baseR * 0.14,
      wBoxW,
      wBoxH
    );
  } else {
    const shaftGrad = ctx.createLinearGradient(-baseR * 0.18, 0, baseR * 0.18, 0);
    shaftGrad.addColorStop(0, '#78350f');
    shaftGrad.addColorStop(0.5, '#d97706');
    shaftGrad.addColorStop(1, '#3f1d0b');
    ctx.fillStyle = shaftGrad;
    ctx.beginPath();
    ctx.moveTo(-baseR * 0.19, baseR * 0.2);
    ctx.lineTo(-baseR * 0.07, -wandLen);
    ctx.lineTo(baseR * 0.07, -wandLen);
    ctx.lineTo(baseR * 0.19, baseR * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  // Blazing spell-tip aura at wand tip
  const tipY = wandAtlas ? -wandLen * 0.78 : -wandLen;
  const tipGlow = ctx.createRadialGradient(0, tipY, 1, 0, tipY, baseR * 0.52);
  tipGlow.addColorStop(0, wandAtlas ? 'rgba(255, 255, 255, 0.62)' : '#ffffff');
  tipGlow.addColorStop(0.45, wandGemColor);
  tipGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = tipGlow;
  ctx.beginPath();
  ctx.arc(0, tipY, baseR * 0.52, 0, Math.PI * 2);
  ctx.fill();
  if (!wandAtlas) {
    ctx.fillStyle = '#ffffff';
    drawFourPointStar(ctx, 0, tipY, baseR * 0.28, baseR * 0.09);
    ctx.fill();
  }
  ctx.restore();

  // Central pearl pivot cabochon covering wand hinge
  ctx.beginPath();
  ctx.arc(tx, ty - 2, Math.max(4.5, baseR * 0.24), 0, Math.PI * 2);
  ctx.fillStyle = '#fef08a';
  ctx.fill();
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Tier + Active Weapon badge cleanly inside the bottom ward frame
  const pedLabel = hasSpecialWep
    ? `${engine.activeWeaponDef.badgeVi} • ${Math.ceil(engine.activeWeaponTimer)}s`
    : `ĐÀI ĐŨA ×${engine.cannonTier} • ∞`;
  ctx.font = '700 11px "Be Vietnam Pro", system-ui, sans-serif';
  const badgeW = Math.max(82, Math.ceil(ctx.measureText(pedLabel).width) + 14);
  const badgeH = 18;
  const badgeY = Math.min(wardY + wardH - badgeH - 3, ty + 1);
  drawRoundedRect(ctx, tx - badgeW * 0.5, badgeY, badgeW, badgeH, 9);
  ctx.fillStyle = 'rgba(12, 22, 32, 0.94)';
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = hasSpecialWep ? engine.activeWeaponDef.accentColor : '#fde047';
  ctx.stroke();
  ctx.fillStyle = hasSpecialWep ? '#ffffff' : '#fef08a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pedLabel, tx, badgeY + badgeH * 0.5);
  ctx.restore();

  // 7. Floating "+Points" Catch Popups
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const pop of engine.popups) {
    const alpha = Math.max(0, 1 - pop.age / pop.duration);
    ctx.globalAlpha = alpha;
    ctx.font = '800 13px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.lineWidth = 3;
    ctx.strokeText(pop.text, toX(pop.x), toY(pop.y));
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, toX(pop.x), toY(pop.y));
  }
  ctx.restore();
}
