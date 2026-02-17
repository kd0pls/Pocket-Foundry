/* @jest-environment jsdom */
import { mountSaveLoadUI } from '../components/SaveLoad';

describe('SaveLoad UI', () => {
  beforeEach(() => {
    // ensure clean DOM
    document.body.innerHTML = '';
  });

  test('mounts export/import controls', () => {
    mountSaveLoadUI();
    expect(document.getElementById('export-save-btn')).not.toBeNull();
    expect(document.getElementById('import-save-btn')).not.toBeNull();
  });
});
