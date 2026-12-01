// ===== Identidade visual da série: ajuste cores, fontes e medidas aqui =====

export const CORES = {
  roxo: '#3B1F5C',
  roxoEscuro: '#1C0D2E',
  roxoMaisEscuro: '#12081F',
  dourado: '#C9A227',
  douradoClaro: '#E8C95A',
  creme: '#F5EFE0',
  texto: '#FFFFFF',
  textoCartao: '#2A1840',
};

// Fontes (carregadas em src/fontes.ts a partir dos pacotes @fontsource)
export const FONTES = {
  serifada: '"Playfair Display", Georgia, serif',
  legenda: '"Montserrat", "Arial Black", sans-serif',
};

export const VIDEO = {largura: 1080, altura: 1920, fps: 30};

// Área segura do TikTok: nada importante nos 250 px de baixo nem nos 150 px da direita.
// Usamos 150 px dos dois lados para manter o conteúdo centralizado.
export const SEGURO = {baixo: 250, direita: 150, esquerda: 150, topo: 120};

// Terço médio da tela, onde fica a legenda
export const TERCO_MEDIO = {topo: 640, altura: 640};

export const LEGENDA = {
  tamanho: 92,
  maxPalavras: 4,
  minPalavras: 2,
};
