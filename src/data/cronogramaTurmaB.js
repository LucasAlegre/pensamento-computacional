/**
 * Cronograma 2027/1 da Turma B (Prof. Lucas Nunes Alegre), exibido em /turma-b.
 *
 * Campos de cada aula:
 * - tipo: "aula" | "lab" | "prova" | "revisao" | "exame" | "ead" | "evento"
 * - local: sala da aula (opcional; a coluna fica vazia enquanto não for definida).
 * - slides: arquivo em public/slides/ (HTML gerado pelo Quarto a partir de src/data/slides/*.qmd)
 *   ou em public/slides-pdf/ (PDF de aulas ainda não convertidas).
 * - lab: id do laboratório em labsConfig.js (semestre semestreId). O link para o enunciado
 *   só aparece depois que o laboratório é cadastrado lá.
 * - referencias: seções do livro DCIC (https://dcic-world.org).
 */
export const cronogramaTurmaB = {
  semestre: "2027/1",
  semestreId: "2027-1",
  turma: "B",
  professor: "Prof. Lucas Nunes Alegre",
  horario: "terças e quintas, às 10:30",
  semanas: [
    { semana: 1, aulas: [
      { data: "qui. 04/mar.", tipo: "evento", assunto: "Recepção aos Calouros (a confirmar)" },
    ] },
    { semana: 2, aulas: [
      { aula: 1, data: "ter. 09/mar.", tipo: "aula", assunto: "Introdução", slides: "slides/aula01-introducao.html" },
      { aula: 2, data: "qui. 11/mar.", tipo: "aula", assunto: "Problemas e Algoritmos", slides: "slides/aula02-problemas-algoritmos.html" },
    ] },
    { semana: 3, aulas: [
      { aula: 3, data: "ter. 16/mar.", tipo: "aula", assunto: "Expressões e Funções", slides: "slides/aula03-expressoes-funcoes.html", referencias: "Seções 3.1 e 3.2" },
      { aula: 4, data: "qui. 18/mar.", tipo: "aula", assunto: "Projeto de Algoritmos", slides: "slides/aula04-projeto-algoritmos.html", referencias: "Seções 3.3 e 8.3" },
    ] },
    { semana: 4, aulas: [
      { aula: 5, data: "ter. 23/mar.", tipo: "aula", assunto: "Expressões Condicionais", slides: "slides/aula05-expressoes-condicionais.html", referencias: "Seção 3.4" },
      { aula: 6, data: "qui. 25/mar.", tipo: "lab", assunto: "Laboratório 1", lab: 1 },
    ] },
    { semana: 5, aulas: [
      { aula: 7, data: "ter. 30/mar.", tipo: "aula", assunto: "Recursão e Listas", slides: "slides/aula07-recursao-listas.html", atividade: "Entrega Lab 1", referencias: "Seções 5.1, 5.2 e 5.3" },
      { aula: 8, data: "qui. 01/abr.", tipo: "ead", assunto: "Composição e Decomposição, Insertion Sort", local: "EAD" },
    ] },
    { semana: 6, aulas: [
      { data: "ter. 06/abr.", tipo: "evento", assunto: "Não haverá aula (professor em conferência)" },
      { data: "qui. 08/abr.", tipo: "evento", assunto: "Não haverá aula (professor em conferência)" },
    ] },
    { semana: 7, aulas: [
      { aula: 9, data: "ter. 13/abr.", tipo: "aula", assunto: "Recursão e Listas II", slides: "slides/aula09-recursao-listas-2.html", referencias: "Seções 5.1, 5.2 e 5.3" },
      { aula: 10, data: "qui. 15/abr.", tipo: "lab", assunto: "Laboratório 2", lab: 2 },
    ] },
    { semana: 8, aulas: [
      { aula: 11, data: "ter. 20/abr.", tipo: "revisao", assunto: "Revisão", atividade: "Entrega Lab 2" },
      { aula: 12, data: "qui. 22/abr.", tipo: "prova", assunto: "Prova 1", atividade: "Data Limite Q1 e Q2" },
    ] },
    { semana: 9, aulas: [
      { aula: 13, data: "ter. 27/abr.", tipo: "aula", assunto: "Dados Estruturados", slides: "slides/aula13-dados-estruturados.html", referencias: "Seção 6.1.1" },
      { aula: 14, data: "qui. 29/abr.", tipo: "aula", assunto: "Dados Estruturados II - Dados Condicionais", slides: "slides/aula14-dados-condicionais.html", referencias: "Seções 6.1.2, 6.1.3 e 6.2.1" },
    ] },
    { semana: 10, aulas: [
      { aula: 15, data: "ter. 04/maio", tipo: "lab", assunto: "Laboratório 3", lab: 3 },
      { aula: 16, data: "qui. 06/maio", tipo: "aula", assunto: "Funções de Alta-Ordem", slides: "slides/aula16-alta-ordem.html", atividade: "Entrega Lab 3", referencias: "Seções 8.1, 4.1.6, 5.1.4, 5.1.5 e 5.1.6" },
    ] },
    { semana: 11, aulas: [
      { aula: 17, data: "ter. 11/maio", tipo: "aula", assunto: "Funções de Alta-Ordem II", slides: "slides/aula17-alta-ordem2.html", referencias: "Seções 8.1, 4.1.6, 5.1.4, 5.1.5 e 5.1.6" },
      { aula: 18, data: "qui. 13/maio", tipo: "lab", assunto: "Laboratório 4", lab: 4 },
    ] },
    { semana: 12, aulas: [
      { aula: 19, data: "ter. 18/maio", tipo: "revisao", assunto: "Revisão", atividade: "Entrega Lab 4" },
      { aula: 20, data: "qui. 20/maio", tipo: "prova", assunto: "Prova 2", atividade: "Data Limite Q3 e Q4" },
    ] },
    { semana: 13, aulas: [
      { aula: 21, data: "ter. 25/maio", tipo: "aula", assunto: "Árvores Binárias e de Pesquisa", slides: "slides/aula21-arvores-binarias.html", referencias: "Seção 7" },
      { data: "qui. 27/maio", tipo: "evento", assunto: "Feriado - Corpus Christi" },
    ] },
    { semana: 14, aulas: [
      { aula: 22, data: "ter. 01/jun.", tipo: "aula", assunto: "Recursão Mútua e Árvores N-árias", slides: "slides/aula22-recursao-mutua.html", referencias: "Seção 16" },
      { aula: 23, data: "qui. 03/jun.", tipo: "lab", assunto: "Laboratório 5", lab: 5 },
    ] },
    { semana: 15, aulas: [
      { aula: 24, data: "ter. 08/jun.", tipo: "aula", assunto: "Grafos", slides: "slides/aula24-grafos.html", referencias: "Seção 17" },
      { aula: 25, data: "qui. 10/jun.", tipo: "aula", assunto: "Recursão Generativa, Terminação e Animações", slides: "slides/aula25-recursao-generativa.html", referencias: "Animações - Seção 27" },
    ] },
    { semana: 16, aulas: [
      { aula: 26, data: "ter. 15/jun.", tipo: "ead", assunto: "Transformação e Reuso", local: "EAD" },
      { aula: 27, data: "qui. 17/jun.", tipo: "aula", assunto: "Computabilidade e Complexidade Computacional", slides: "slides/aula27-computabilidade-complexidade.html", referencias: "Seções 14 e 15" },
    ] },
    { semana: 17, aulas: [
      { aula: 28, data: "ter. 22/jun.", tipo: "lab", assunto: "Laboratório 6", lab: 6 },
      { aula: 29, data: "qui. 24/jun.", tipo: "revisao", assunto: "Revisão" },
    ] },
    { semana: 18, aulas: [
      { aula: 30, data: "ter. 29/jun.", tipo: "prova", assunto: "Prova 3" },
    ] },
    { semana: null, aulas: [
      { data: "ter. 13/jul.", tipo: "exame", assunto: "Exame" },
    ] },
  ],
};
