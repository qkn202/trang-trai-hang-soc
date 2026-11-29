/**
 * Unified cross-platform device performance profiler (iOS Safari, Android Chrome,
 * budget phones, tablets, laptops & high-DPI desktops).
 * Pure, SSR/test-safe helper used by WebGL2/Canvas2D renderers, SpriteRegistry,
 * and Đại Sảnh Khảo Thí puzzle renderers to keep steady 60fps without thermal throttling
 * or iOS Safari canvas backing-store memory pressure.
 */

export type DevicePerfTier = 'low' | 'mid' | 'high';

export interface DevicePerfProfile {
  readonly tier: DevicePerfTier;
  readonly isTouch: boolean;
  readonly isIOS: boolean;
  readonly saveData: boolean;
  readonly initialDprCap: number;
  readonly maxDprCap: number;
  readonly enableCanvasShadows: boolean;
  readonly spriteConcurrency: number;
  readonly maxMipCacheEntries: number;
  readonly decodeBudgetMs: number;
}

export interface DeviceProbeInput {
  hardwareConcurrency?: number;
  deviceMemory?: number;
  maxTouchPoints?: number;
  userAgent?: string;
  platform?: string;
  coarsePointer?: boolean;
  saveData?: boolean;
  reducedMotion?: boolean;
}

let cachedProfile: DevicePerfProfile | null = null;

export function computeDevicePerfProfile(input: DeviceProbeInput): DevicePerfProfile {
  const ua = String(input.userAgent ?? '');
  const platform = String(input.platform ?? '');
  const maxTouch = Math.max(0, Number(input.maxTouchPoints) || 0);
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (/Macintosh/i.test(platform) && maxTouch > 1);
  const isTouch = Boolean(input.coarsePointer) || maxTouch > 0 || isIOS;
  const saveData = Boolean(input.saveData);
  const reducedMotion = Boolean(input.reducedMotion);

  const cores =
    typeof input.hardwareConcurrency === 'number' && Number.isFinite(input.hardwareConcurrency) && input.hardwareConcurrency > 0
      ? input.hardwareConcurrency
      : isTouch
        ? 4
        : 8;
  const memGb =
    typeof input.deviceMemory === 'number' && Number.isFinite(input.deviceMemory) && input.deviceMemory > 0
      ? input.deviceMemory
      : isIOS
        ? 4
        : isTouch
          ? 4
          : 8;

  let tier: DevicePerfTier = 'high';
  if (saveData || memGb <= 3 || cores <= 4 || (isTouch && memGb <= 4 && !isIOS)) {
    tier = 'low';
  } else if (isTouch || isIOS || cores <= 6 || memGb <= 4) {
    tier = 'mid';
  }

  if (tier === 'low') {
    return {
      tier,
      isTouch,
      isIOS,
      saveData,
      initialDprCap: isTouch ? 1.35 : 1.5,
      maxDprCap: 1.5,
      enableCanvasShadows: false,
      spriteConcurrency: saveData ? 4 : 6,
      maxMipCacheEntries: 64,
      decodeBudgetMs: 22,
    };
  }

  if (tier === 'mid') {
    return {
      tier,
      isTouch,
      isIOS,
      saveData,
      initialDprCap: isTouch ? 1.65 : 1.75,
      maxDprCap: 1.75,
      enableCanvasShadows: !isTouch && !reducedMotion,
      spriteConcurrency: 10,
      maxMipCacheEntries: 140,
      decodeBudgetMs: 28,
    };
  }

  return {
    tier,
    isTouch,
    isIOS,
    saveData,
    initialDprCap: 2.0,
    maxDprCap: 2.0,
    enableCanvasShadows: !reducedMotion,
    spriteConcurrency: 16,
    maxMipCacheEntries: 320,
    decodeBudgetMs: 36,
  };
}

export function getDevicePerfProfile(): DevicePerfProfile {
  if (cachedProfile) return cachedProfile;
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    cachedProfile = computeDevicePerfProfile({ hardwareConcurrency: 8, deviceMemory: 8 });
    return cachedProfile;
  }
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const coarsePointer = Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  cachedProfile = computeDevicePerfProfile({
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    maxTouchPoints: nav.maxTouchPoints,
    userAgent: nav.userAgent,
    platform: nav.platform,
    coarsePointer,
    saveData: Boolean(nav.connection?.saveData),
    reducedMotion,
  });
  return cachedProfile;
}

export function resetDevicePerfProfileForTest(): void {
  cachedProfile = null;
}
