export type Palavra = {texto: string; inicio: number; fim: number};

export type Bloco = {
  tipo: 'gancho' | 'contexto' | 'capitulo' | 'versiculo' | 'significado' | 'aplicacao' | 'fechamento';
  texto: string;
  tema?: string;
  referencia?: string;
  traducao?: string;
  pergunta_tela?: string;
  amanha?: string;
  inicio: number;
  fim: number;
  palavras: Palavra[];
};

export type PropsVideo = {
  dia: number;
  capitulo: string;
  titulo: string;
  vinheta: number;
  telaFinalInicio: number;
  totalFrames: number;
  audios: {src: string; inicio: number}[];
  trilha: string | null;
  blocos: Bloco[];
};
