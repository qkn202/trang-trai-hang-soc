// Lazy-loaded modal stylesheet registry.
// Defers heavy modal-only CSS out of the eager `dist/assets/index-*.css` bundle
// while preserving exact CSS `@layer` cascade priority declared in `src/styles/main.css`.

export type LazyModalCssGroup =
  | 'events'
  | 'workshop'
  | 'megaSystems'
  | 'neighbor'
  | 'suitcase'
  | 'album'
  | 'quest'
  | 'settings';

const loadedGroups = new Map<LazyModalCssGroup, Promise<unknown>>();

export function ensureModalCss(group: LazyModalCssGroup): Promise<unknown> {
  const existing = loadedGroups.get(group);
  if (existing) return existing;

  let loader: Promise<unknown>;
  switch (group) {
    case 'events':
      loader = Promise.all([
        import('../styles/harvestFeastModal.css'),
        import('../styles/farmModalsExtended.css'),
      ]);
      break;
    case 'workshop':
      loader = import('../styles/farmModalsExtended.css');
      break;
    case 'megaSystems':
      loader = import('../styles/megaSystems.css');
      break;
    case 'neighbor':
      loader = import('../styles/neighborModal.css');
      break;
    case 'suitcase':
      loader = import('../styles/suitcaseModal.css');
      break;
    case 'album':
      loader = Promise.all([
        import('../styles/albumModal.css'),
        import('../styles/farmModalsExtended.css'),
      ]);
      break;
    case 'quest':
      loader = Promise.all([
        import('../styles/questModal.css'),
        import('../styles/weeklyDerby.css'),
      ]);
      break;
    case 'settings':
      loader = import('../styles/settingsModal.css');
      break;
  }

  loadedGroups.set(group, loader);
  return loader;
}
