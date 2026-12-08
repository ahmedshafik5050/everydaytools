import './styles/variables.css';
import './styles/reset.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/tools.css';
import './styles/responsive.css';

import { initNav } from './ui/nav.js';
import { initSearch } from './components/search.js';
import { initTheme } from './ui/theme.js';

initTheme();
initNav();
initSearch();
