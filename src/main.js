import { Shell } from './core/shell.js';
import { LighthouseScene } from './scenes/lighthouse.js';

window.game = new Shell({ game: 'lighthousecaves', key: 'lighthouse', Scene: LighthouseScene });
