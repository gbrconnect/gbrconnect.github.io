import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/playfair-display/600-italic.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/800.css';
import {continueRender, delayRender} from 'remotion';

const handle = delayRender('Carregando fontes');
Promise.all([
  document.fonts.load('600 40px "Playfair Display"'),
  document.fonts.load('700 40px "Playfair Display"'),
  document.fonts.load('italic 400 40px "Playfair Display"'),
  document.fonts.load('italic 600 40px "Playfair Display"'),
  document.fonts.load('600 40px "Montserrat"'),
  document.fonts.load('800 40px "Montserrat"'),
])
  .then(() => continueRender(handle))
  .catch(() => continueRender(handle));
