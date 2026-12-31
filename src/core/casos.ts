// Cenas do jogo Sombra ou Sol.
//
// Fonte do contexto: onda de calor de grande perigo na semana do Natal,
// com o verao comecando em 21/12, grande perigo no interior do Nordeste
// e leste do Norte entre 21 e 26/12 e 41,3 graus em Correntina em 18/12
// (INMET, 21/12/2026). As 18 cenas sao treino didatico com situacoes
// ficticias de exercicio: continuar com cuidado, pausar na sombra ou
// pedir socorro. Nao substitui atendimento de saude.

export type Decisao = "continuar" | "pausar" | "socorro";

export interface Caso {
  id: string;
  local: string;
  titulo: string;
  cenario: string;
  combinado: string;
  visor: string;
  cartao: string;
  decisao: Decisao;
  sinal: string;
  oQueFazer: string;
  perguntaChave: string;
}

export const FONTE = {
  nome: "INMET, aviso de onda de calor",
  data: "21/12/2026",
  atualizadoEm: "2026-12-31",
  validoAte: "2027-03-31",
  resumo:
    "Onda de calor de grande perigo na semana do Natal, verao comecando em 21/12 e 41,3 graus registrados em Correntina em 18/12/2026. Este jogo treina a decisao de cuidar de idoso, crianca e trabalhador ao sol, cena a cena.",
} as const;

export const ROTULOS: Record<Decisao, string> = {
  continuar: "Continuar com cuidado",
  pausar: "Pausar na sombra",
  socorro: "Pedir socorro",
};

function cena(
  id: string, local: string, titulo: string, cenario: string,
  combinado: string, visor: string, cartao: string, decisao: Decisao,
  sinal: string, oQueFazer: string, perguntaChave: string,
): Caso {
  return { id, local, titulo, cenario, combinado, visor, cartao, decisao, sinal, oQueFazer, perguntaChave };
}

export const CASOS: readonly Caso[] = [
  cena("idosa-varanda", "Varanda de casa", "A idosa que quer regar as plantas", "Sua vizinha de 78 anos quer regar as plantas às 10h, com chapéu, garrafa de água ao lado e sombra da varanda a dois passos. Ela está bem, sem tontura.", "78 anos, bem", "31 °C, manhã", "Chapéu, água e sombra perto", "continuar", "Com sombra perto, água, chapéu e sem sinais de mal-estar, a atividade leve de manhã pode seguir com vigilância.", "Deixe a garrafa cheia ao alcance e combine pausas na sombra a cada poucos minutos.", "Há sombra, água e nenhum sinal de mal-estar?"),
  cena("crianca-parque", "Parque da cidade", "A criança que não quer sair do sol", "Meio-dia, 38 °C. Seu filho de 6 anos corre no parquinho sem sombra, rosto vermelho, e diz que está com dor de cabeça. A garrafa acabou.", "6 anos, dor de cabeça", "38 °C, meio-dia", "Sem sombra, sem água", "pausar", "Dor de cabeça, rosto vermelho e sol do meio-dia pedem pausa imediata na sombra com água, antes de qualquer brincadeira.", "Leve para a sombra, ofereça água aos poucos e só volte em horário mais fresco.", "A criança já está na sombra, bebendo água?"),
  cena("trabalhador-telhado", "Obra no telhado", "O pedreiro no telhado às 14h", "O pedreiro trabalha no telhado às 14h, 40 °C, sem pausa desde as 11h. Ele diz que está bem, mas a equipe percebe passo lento e respostas curtas.", "Adulto, passo lento", "40 °C, 14h", "Sem pausa há 3 horas", "pausar", "Esforço pesado no pico, sem pausa e com mudança de comportamento: pausa na sombra com água agora, sem esperar passar mal.", "Desça do telhado, sombra, água e conferência dos sinais antes de retomar.", "Ele já desceu e está na sombra com água?"),
  cena("idoso-confuso", "Calçada do bairro", "O senhor confuso na calçada", "Um senhor de 82 anos está sentado na calçada ao sol, confuso, pele muito quente e sem suar. Ele não sabe dizer onde mora.", "82 anos, confusão", "39 °C, tarde", "Pele quente, sem suor", "socorro", "Confusão, pele muito quente e ausência de suor são sinais de emergência pelo calor. Não é caso de só oferecer água e esperar.", "Chame o socorro (192), leve para a sombra, afrouxe a roupa e resfrie com pano úmido até a ajuda chegar.", "O socorro já foi chamado?"),
  cena("entregador-bike", "Rua do centro", "O entregador de bicicleta", "Entregador pedala desde as 9h, são 13h30, 37 °C. Ele parou na sombra, bebe água e diz que a próxima entrega é a duas quadras. Sem tontura.", "Adulto, bem", "37 °C, 13h30", "Pausou, bebendo água", "continuar", "Pausa feita, água reposta e sem sinais: pode seguir, mantendo pausas programadas e não só quando passar mal.", "Combine a próxima pausa antes de sair e leve a garrafa cheia.", "A pausa e a água já aconteceram?"),
  cena("crianca-carro", "Estacionamento", "A criança esperando no carro", "Você vê uma criança pequena sozinha dentro de carro fechado ao sol, chorando, vidros fechados. Não há adulto por perto.", "Criança pequena, chorando", "Sol forte, carro fechado", "Sozinha, sem ventilação", "socorro", "Carro fechado ao sol vira forno em minutos. Criança sozinha dentro é emergência, não espera de alguns minutos.", "Chame o socorro e a polícia na hora e tente abrir o carro se a criança estiver em risco imediato.", "O socorro já foi acionado?"),
  cena("agro-colheita", "Roça da família", "A colheita que não pode esperar", "A família colhe desde as 6h. São 11h, 36 °C, todos com chapéu, água gelada na sombra da árvore e pausas combinadas de hora em hora. Ninguém passou mal.", "Adultos, bem", "36 °C, 11h", "Chapéu, água, pausas", "continuar", "Começo cedo, pausas combinadas, água e sombra: o trabalho pode seguir até o pico, com a pausa do meio-dia respeitada.", "Mantenha o relógio das pausas e pare no pico, mesmo com a colheita pela metade.", "As pausas estão sendo cumpridas no relógio?"),
  cena("idosa-tontura", "Feira livre", "A feirante com tontura", "A feirante de 70 anos diz que o mundo girou, está suando muito e com náusea. A barraca não tem sombra e são 12h30.", "70 anos, tontura e náusea", "37 °C, 12h30", "Sem sombra na barraca", "pausar", "Tontura com náusea ao sol do meio-dia pede sombra, sentar e água aos poucos agora. Se piorar, vira socorro.", "Sente na sombra, água em goles pequenos e alguém fica junto até melhorar.", "Ela já está sentada na sombra?"),
  cena("trabalhador-desmaio", "Canteiro de obra", "O colega que desmaiou", "Um trabalhador desmaiou no canteiro depois de horas ao sol. Ele respira, mas não acorda direito e a pele está muito quente.", "Adulto, desmaio", "40 °C, tarde", "Pele muito quente", "socorro", "Desmaio pelo calor é emergência. Água pela boca em quem não acorda direito pode engasgar.", "Chame o socorro (192), sombra, afrouxe a roupa, resfrie o corpo e não ofereça líquido até ele acordar bem.", "O socorro já está a caminho?"),
  cena("crianca-piscina", "Clube do bairro", "A tarde na piscina", "Crianças brincam na piscina às 16h, com protetor reaplicado, guarda-sol, água e adultos olhando. Temperatura de 33 °C e vento leve.", "Crianças, bem", "33 °C, 16h", "Sombra, água, supervisão", "continuar", "Horário mais fresco, sombra, água e supervisão: a brincadeira pode seguir com pausas para beber água.", "Chame para beber água de tempos em tempos, mesmo sem sede.", "As crianças beberam água na última hora?"),
  cena("idoso-caminhada", "Praça do bairro", "A caminhada das 15h", "Seu pai de 75 anos quer caminhar às 15h, 39 °C, trajeto sem sombra. Ele toma remédio para pressão e ontem sentiu tontura.", "75 anos, tontura ontem", "39 °C, 15h", "Trajeto sem sombra", "pausar", "Pico de calor, trajeto sem sombra e tontura recente: a caminhada espera o fim da tarde. Adiar não é proibir.", "Remarque para depois das 17h30, com água e trajeto com sombra.", "A caminhada foi remarcada para o fim da tarde?"),
  cena("entregador-nausea", "Porta do restaurante", "O motoboy enjoado", "O motoboy chegou enjoado, suando frio e dizendo que a vista escureceu no caminho. São 13h e ele quer pegar a próxima entrega.", "Adulto, vista escureceu", "38 °C, 13h", "Suor frio, enjoo", "pausar", "Vista escurecendo e enjoo são o corpo pedindo pausa antes do desmaio. Entrega nenhuma vale esse risco.", "Sombra, sentar, água aos poucos e só voltar se melhorar de verdade; se piorar, socorro.", "Ele já sentou na sombra?"),
  cena("bebe-carrinho", "Calçada ensolarada", "O bebê no carrinho coberto", "Um carrinho de bebê está coberto com manta grossa ao sol para proteger do vento, às 12h. O bebê está quieto demais e vermelho.", "Bebê, vermelho e quieto", "36 °C, meio-dia", "Manta grossa ao sol", "socorro", "Cobrir o carrinho ao sol prende o calor dentro. Bebê vermelho e quieto demais precisa de sombra e frescor já.", "Tire a manta, vá para a sombra, refresque e observe; se não melhorar, procure atendimento.", "A manta já saiu e o bebê está na sombra?"),
  cena("idosa-sem-agua", "Casa sem ventilador", "A casa quente e sem água gelada", "Sua tia de 80 anos mora sozinha, casa muito quente, umidade baixa e ela diz que não sente sede. Está lúcida e sem tontura.", "80 anos, sem sede", "Casa quente, tarde", "Sem ventilador", "continuar", "Sem sinais de emergência, o cuidado é rotina: água ao alcance, casa ventilada e visita ou ligação combinada.", "Deixe garrafa cheia ao lado, abra a ventilação e combine o próximo contato.", "Há água ao alcance e contato combinado?"),
  cena("trabalhador-vomito", "Fábrica de blocos", "O operário que vomitou", "Depois de vomitar duas vezes ao sol, o operário quer voltar ao forno de blocos porque o turno está acabando.", "Adulto, vômitos", "39 °C, tarde", "Quer voltar ao forno", "socorro", "Vômito repetido pelo calor, com volta ao calor extremo, é risco de piora rápida e pede avaliação de saúde.", "Não volte ao forno: sombra, resfriamento e atendimento de saúde no mesmo dia.", "Ele foi avaliado por profissional de saúde?"),
  cena("crianca-futebol", "Campinho do bairro", "O futebol das 17h", "A pelada das crianças começa às 17h, 32 °C, com garrafas cheias, sombra da árvore ao lado e pausas combinadas para água.", "Crianças, bem", "32 °C, 17h", "Água e sombra ao lado", "continuar", "Fim de tarde, água, sombra e pausas combinadas: o jogo pode acontecer com vigilância.", "Pare o jogo para água no meio, mesmo se ninguém pedir.", "A pausa para água está combinada?"),
  cena("idoso-sol-forte", "Ponto de ônibus", "A espera no ponto sem sombra", "Uma senhora de 76 anos espera o ônibus há 40 minutos em ponto sem sombra, 38 °C, sem água. Ela está bem, mas cansada.", "76 anos, cansada", "38 °C, tarde", "Sem sombra, sem água", "pausar", "Espera longa ao sol sem água cansa e desidrata. Sombra próxima e água mudam a cena.", "Ofereça sombra e água e, se der, acompanhe até o ônibus chegar.", "Ela já está na sombra com água?"),
  cena("equipe-sinal", "Mutirão do bairro", "O mutirão com um colega estranho", "No mutirão, um colega de repente fica irritado, confuso e para de suar, mesmo com 39 °C e esforço pesado.", "Adulto, confusão", "39 °C, esforço pesado", "Parou de suar", "socorro", "Mudança de comportamento e parar de suar no calor extremo são sinais de emergência, não de cansaço comum.", "Pare tudo, sombra, resfrie o corpo e chame o socorro (192).", "O socorro já foi chamado?"),
];

export function validarCasos(casos: readonly Caso[]): string[] {
  const erros: string[] = [];
  const ids = new Set<string>();
  for (const caso of casos) {
    if (ids.has(caso.id)) erros.push(`id repetido: ${caso.id}`);
    ids.add(caso.id);
    for (const campo of ["titulo", "cenario", "sinal", "oQueFazer"] as const) {
      if (caso[campo].trim().length < 10) erros.push(`campo curto: ${caso.id}.${campo}`);
    }
  }
  return erros;
}
export function frescorVencido(hoje: Date = new Date()): boolean {
  return hoje > new Date(`${FONTE.validoAte}T23:59:59-03:00`);
}
