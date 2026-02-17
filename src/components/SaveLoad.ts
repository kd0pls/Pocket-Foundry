import saveManager from '../lib/saveManager';

const mountId = 'save-load-ui';

function ensureMount() {
  let mount = document.getElementById(mountId);
  if (!mount) {
    mount = document.createElement('div');
    mount.id = mountId;
    mount.style.position = 'absolute';
    mount.style.top = '12px';
    mount.style.right = '12px';
    mount.style.zIndex = '60';
    mount.style.display = 'flex';
    mount.style.gap = '8px';
    document.body.appendChild(mount);
  }
  return mount as HTMLElement;
}

export function mountSaveLoadUI() {
  const mount = ensureMount();

  const exp = document.createElement('button');
  exp.id = 'export-save-btn';
  exp.textContent = 'Export Save';
  exp.style.padding = '6px 8px';
  exp.addEventListener('click', async () => {
    const s = await saveManager.load();
    const json = s ? saveManager.exportJSON(s) : '{}';
    // trigger download
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pocket-foundry-save.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  const imp = document.createElement('input');
  imp.type = 'file';
  imp.id = 'import-save-input';
  imp.accept = 'application/json';
  imp.style.display = 'none';
  imp.addEventListener('change', async (ev) => {
    const f = (ev.target as HTMLInputElement).files?.[0];
    if (!f) return;
    const txt = await f.text();
    try {
      await saveManager.importJSON(txt);
      console.info('Import successful');
    } catch (err) {
      console.error('Import failed', err);
    }
  });

  const impBtn = document.createElement('button');
  impBtn.id = 'import-save-btn';
  impBtn.textContent = 'Import Save';
  impBtn.style.padding = '6px 8px';
  impBtn.addEventListener('click', () => imp.click());

  // Append (idempotent)
  if (!document.getElementById('export-save-btn')) mount.appendChild(exp);
  if (!document.getElementById('import-save-input')) mount.appendChild(imp);
  if (!document.getElementById('import-save-btn')) mount.appendChild(impBtn);
}

// Auto-mount in browser environment
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => mountSaveLoadUI());
}

export default { mountSaveLoadUI };
