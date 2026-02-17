// Minimal, framework-free UI component to provide accessible controls and keyboard focus
const mount = document.createElement('div');
mount.id = 'main-ui';
mount.setAttribute('role', 'region');
mount.setAttribute('aria-label', 'Main controls');
mount.style.position = 'absolute';
mount.style.top = '12px';
mount.style.left = '12px';
mount.style.zIndex = '50';
mount.style.display = 'flex';
mount.style.gap = '8px';

const btn = document.createElement('button');
btn.id = 'prestige-btn';
btn.textContent = 'Prestige';
btn.setAttribute('aria-label', 'Prestige your factory');
btn.tabIndex = 0;
btn.style.padding = '8px 12px';
btn.style.background = '#0ea5e9';
btn.style.color = '#04263a';
btn.style.border = 'none';
btn.style.borderRadius = '6px';
btn.style.cursor = 'pointer';

btn.addEventListener('click', () => {
  // placeholder: in future this will call prestige flow
  console.info('Prestige clicked');
});

mount.appendChild(btn);

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  if (app && app.parentElement) {
    app.parentElement.appendChild(mount);
  } else if (document.body) {
    document.body.appendChild(mount);
  }
});

export {};
