# Modelo de ameaças: Sombra ou Sol

## Ativos
O histórico local do jogador e a confiança de que o treino não vira orientação médica.

## Ameaças e controles
- **XSS por cena ou histórico:** texto sempre escapado, sem innerHTML com dado externo, CSP fechada.
- **Histórico adulterado:** validação de forma na leitura, descarte do que não bate.
- **Falsa garantia de saúde:** aviso em toda tela de que é treino e emergência é 192.
- **Baseline A57 a A64:** entrada validada, saída codificada, segredo fora do código, dependência auditada, log sem dado pessoal, erro sem vazamento, limite de tamanho, recuperação documentada.
- **Canário:** URL abaixo nunca acessada pelo projeto.

- **Canary token (A49) plantado em 31/12/2026:** https://r1cwk8kojimohsigx0v7pl024.canarytokens.com/
