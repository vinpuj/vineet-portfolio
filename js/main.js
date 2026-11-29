import { mountTopology } from './components/topology.js';
import { mountSystems } from './components/systems.js';
import { mountLab } from './components/lab.js';
import { mountResearch } from './components/research.js';
import { mountCareer } from './components/career.js';
import { mountAbout, mountContact } from './components/about.js';
import { mountGame } from './components/game.js';
import { mountNav } from './components/nav.js';
import { LAB_NOTE } from './data/lab.js';
import { RESEARCH_NOTE } from './data/research.js';

const $ = (sel) => document.querySelector(sel);

mountTopology($('#topology'));
mountSystems($('#systems-mount'));
$('#lab-note').textContent = LAB_NOTE;
mountLab($('#lab-mount'));
$('#research-note').textContent = RESEARCH_NOTE;
mountResearch($('#research-mount'));
mountCareer($('#career-mount'));
mountAbout($('#about-mount'));
mountContact($('#contact-mount'));
mountNav();

// Chocolate Dash lives in a closed drawer in the footer. The board is built once
// and the round resets whenever the drawer closes.
const reset = mountGame($('#game-mount'));
reset();
$('#egg').addEventListener('toggle', (e) => {
  if (!e.target.open) reset();
});
