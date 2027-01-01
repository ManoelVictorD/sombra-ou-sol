# Sombra ou Sol

Jogo de decisões cuidando de idoso, criança e trabalhador ao sol: em cada cena, confira pessoa, temperatura e sinais e decida continuar com cuidado, pausar na sombra ou pedir socorro.

## A dor

O verão começa em 21/12 com onda de calor de grande perigo no interior do Nordeste e leste do Norte entre 21 e 26/12, e 41,3 °C registrados em Correntina em 18/12 (INMET, 21/12/2026). Quem cuida precisa reconhecer a hora da sombra e a hora do socorro.

## Como joga

- 18 cenas em linguagem simples, sessões de 6, 12 ou 18, placar, sequência e patente.
- Conferências marcáveis valem pontos: pessoa, temperatura e sinais.
- Histórico local, filtro por decisão, teclado completo e leitor de tela.
- Treino didático: não substitui atendimento de saúde. Emergência é 192.

Demo: https://manoelvictord.github.io/sombra-ou-sol/

## Como rodar

```bash
npm ci --ignore-scripts
npm test
npm run build
```

- **Canary token (A49) plantado em 31/12/2026:** https://r1cwk8kojimohsigx0v7pl024.canarytokens.com/

Licença MIT. Autor: Manoel Victor Duarte.

## Testes

Matriz de testes A65 em docs/MATRIZ-TESTES.md: unidade do motor e do
historico, interface em jsdom, fuzz de partidas e de historico
adulterado, metamorfico de embaralhar cenas, axe e regressao visual
em 3 tamanhos, console silencioso, mutacao dirigida, cobertura com
piso, performance, frescor da fonte e gates de seguranca no CI.
Operacao da pagina em docs/RUNBOOK.md.

