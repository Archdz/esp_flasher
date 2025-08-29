let logEl = null;

export function setLogElement(el) {
  logEl = el || null;
}

export function log(...args) {
  const text = args.map(a => {
    if (typeof a === 'string') return a;
    try { return JSON.stringify(a); } catch (e) { return String(a); }
  }).join(' ');

  const timestamp = new Date().toLocaleTimeString();
  const line = `[${timestamp}] ${text}`;

  if (logEl) {
    //Prepend new line at the top
    logEl.textContent = line + '\n' + logEl.textContent;
    logEl.scrollTop = 0;
  } else {
    console.log(line);
  }
}