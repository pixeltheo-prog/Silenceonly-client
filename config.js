// The only place to change when the files move or a new version of the program is out.
// (What the app fetches by itself lies in update/, made by desktop-app/publish.py.)
window.SILENCE = {
  version: '1.0.0',
  // where the three programs lie, ending with a slash
  files: 'https://github.com/pixeltheo-prog/Silenceonly-client/releases/latest/download/',
  mac: { file: 'SilenceOnly-mac-15.zip', size: '235 MB', needs: 'macOS 15 or newer' },
  macold: { file: 'SilenceOnly-mac.zip', size: '169 MB', needs: 'macOS 10.13 to 14' },
  windows: { file: 'SilenceOnly-windows.zip', size: '118 MB' },
  linux: { file: 'SilenceOnly-linux.zip', size: '127 MB' }
};
