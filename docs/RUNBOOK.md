# Operacao do Sombra ou Sol

Este roteiro cobre a pagina do jogo de decisoes no calor publicada no
GitHub Pages. Nao existe servidor nosso nem conta de jogador: as 18
cenas vivem no codigo, o placar fica no aparelho e a unica coisa que
pode cair e a pagina estatica ou um workflow do repositorio.

## Como a pagina sobe

Push no main dispara o workflow de Pages, que roda `npm run build`
com tsc e Vite e publica o dist. Antes de empurrar mudanca em
src/core/casos.ts ou src/core/jogo.ts, rodar `npm test` e
`npm run typecheck` na maquina; cena nova sem fonte e data nao entra,
porque o jogo ensina cuidado com idoso, crianca e trabalhador e
numero sem fonte vira desinformacao de saude.

## Sinais de que esta saudavel

O uptime horario abre issue se a pagina nao responder ou se o titulo
sumir. Saude completa e: pagina abrindo na sessao curta de 6 cenas,
historico gravando na chave sombra-ou-sol:historico:v2, console
silencioso no job proprio e frescor da fonte INMET dentro da validade
pelo `npm run check:frescor`. Alerta de dependencia ou de CodeQL
aberto tambem e sinal vermelho, mesmo com a pagina no ar.

## Quando algo quebra

Jogador relata placar errado: reproduzir com a semente e o nivel da
sessao, conferir placar() em src/core/jogo.ts e o registro validado
em src/core/historico.ts; historico adulterado precisa virar aviso
na tela, nunca tela branca. Pagina fora do ar: olhar o run de Pages
e o de uptime, nessa ordem. Fonte vencida: atualizar casos e datas
com a fonte nova antes de qualquer outra mudanca, porque cena com
temperatura velha ensina a decisao errada.

## Voltar atras

Rollback aqui e republicar a versao anterior da pagina: reverter o
commit defeituoso com commit novo, aguardar o Pages e jogar uma
sessao curta inteira conferindo placar e historico. O drill de
rollback do CI mede esse caminho com RTO; se o defeito for so de
texto de cena, a reversao pode ser so do arquivo da cena, sem tocar
no motor. Historico ja gravado no aparelho do jogador nunca e
apagado por rollback nosso.

## Quem chamar

Mantenedor: Manoel Victor Duarte, pelo repositorio
ManoelVictorD/sombra-ou-sol. Falha que envolva orientacao de saude
errada escala na hora, com a cena, a fonte e a data em questao, e a
correcao entra antes de qualquer melhoria. Relato de seguranca vai
pelo canal privado do SECURITY.md. Depois do conserto, registrar no
CHANGELOG o que quebrou, como foi visto e qual teste novo impede a
repeticao na proxima onda de calor.
