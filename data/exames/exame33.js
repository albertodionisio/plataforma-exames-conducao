// Exame 33 (25 perguntas originais, conteúdo ESTRADA; não existe no APK).
// Foco: cruzamentos, entroncamentos e rotundas. Fonte: Código da Estrada de Moçambique.
// Rastreabilidade: docs/referencias-exames/exame33-mapeamento.md.
window.EXAMES = window.EXAMES || {};
window.EXAMES[33] = [
  {
    "numero": 1,
    "tema": "Intersecções sem sinalização",
    "dificuldade": "média",
    "enunciado": "Num cruzamento sem sinais de prioridade, outro veículo aproxima-se pela sua direita. Qual é a regra geral?",
    "opcoes": [
      "Deve ceder passagem ao veículo que se apresenta pela direita.",
      "Tem prioridade, por circular numa via mais larga do que a do outro veículo.",
      "Tem prioridade, por pretender seguir em frente e não virar noutra direcção.",
      "Passa primeiro o veículo mais pesado, por ter mais dificuldade em travar."
    ],
    "correta": 0,
    "explicacao": "Num cruzamento sem sinais, quem chega pela direita tem prioridade e o outro condutor deve cedê-la. Esta regra geral só vale quando não há sinalização especial e sem prejuízo dos veículos que têm prioridade própria, como os de socorro e da polícia.",
    "imagem": null
  },
  {
    "numero": 2,
    "tema": "Efeito da prioridade",
    "dificuldade": "média",
    "enunciado": "Um condutor tem prioridade e já tomou as precauções necessárias. Como devem proceder os restantes?",
    "opcoes": [
      "Manter a velocidade e obrigar o condutor que tem prioridade a parar para os deixar passar.",
      "Avançar ao mesmo tempo, desde que indiquem a direcção da manobra.",
      "Usar a buzina para decidir entre todos quem passa em primeiro lugar.",
      "Abrandar ou parar e, se necessário, recuar para lhe facultar a passagem."
    ],
    "correta": 3,
    "explicacao": "Quem tem prioridade pode seguir sem alterar a velocidade nem a direcção, depois de tomar as precauções necessárias. São os outros condutores que têm de abrandar, parar e, se for preciso, recuar para o deixar passar.",
    "imagem": null
  },
  {
    "numero": 3,
    "tema": "Sinalização nas intersecções",
    "dificuldade": "média",
    "enunciado": "A regra geral de prioridade aponta para um veículo, mas existe sinalização especial que determina outra ordem. O que prevalece?",
    "opcoes": [
      "A regra da direita em todos os casos, mesmo havendo sinais.",
      "A decisão do condutor que chegou primeiro ao cruzamento.",
      "A sinalização especial que regula a passagem no local.",
      "A dimensão dos veículos que se encontram no cruzamento."
    ],
    "correta": 2,
    "explicacao": "A regra de prioridade pela direita só vale quando não há sinalização especial. Se existir um sinal que defina outra ordem de passagem, é esse sinal que se cumpre.",
    "imagem": null
  },
  {
    "numero": 4,
    "tema": "Cumprimento do sinal de paragem obrigatória",
    "dificuldade": "média",
    "enunciado": "Ao aproximar-se de um cruzamento com sinal de paragem obrigatória, mesmo sem ver outros veículos, o que deve fazer?",
    "opcoes": [
      "Abrandar e avançar se não vir veículos.",
      "Parar apenas se outro condutor chegar ao cruzamento ao mesmo tempo.",
      "Buzinar e avançar devagar, sem parar completamente.",
      "Imobilizar o veículo antes de entrar no cruzamento e só prosseguir depois de verificar que é seguro."
    ],
    "correta": 3,
    "explicacao": "O sinal M2 de paragem obrigatória exige que o condutor imobilize o veículo antes de entrar no cruzamento, mesmo quando não vê outros veículos. Depois de observar as condições de circulação, só deve prosseguir quando for seguro.",
    "imagem": {
      "descricao": "Sinal octogonal vermelho com a palavra STOP",
      "src": "public/sinais/M2-paragem-obrigatoria-pdf.png"
    }
  },
  {
    "numero": 5,
    "tema": "Entrada numa rotunda",
    "dificuldade": "fácil",
    "enunciado": "Um condutor aproxima-se de uma rotunda e pretende entrar. Que dever específico deve observar?",
    "opcoes": [
      "Ceder passagem antes de entrar na rotunda, em vez de forçar a entrada.",
      "Entrar primeiro se ligar o indicador de direcção antes dos outros.",
      "Acelerar para se integrar na rotunda antes de chegarem os outros.",
      "Parar sempre, mesmo quando a rotunda está vazia e sem trânsito."
    ],
    "correta": 0,
    "explicacao": "Quem vai entrar numa rotunda tem de ceder passagem. Ligar o indicador ou acelerar não dá prioridade a ninguém. Também não é preciso parar quando a rotunda está livre: o dever é ceder quando houver trânsito a circular.",
    "imagem": null
  },
  {
    "numero": 6,
    "tema": "Ilhéu central",
    "dificuldade": "fácil",
    "enunciado": "Numa rotunda, a placa central está situada no eixo da faixa de rodagem. Por que lado deve circular o veículo?",
    "opcoes": [
      "Pelo lado esquerdo da placa central em todas as situações.",
      "Por cima da placa central se não houver peões na rotunda.",
      "Dando a direita à parte central da rotunda.",
      "Pelo lado que permita percorrer a menor distância possível."
    ],
    "correta": 2,
    "explicacao": "Nos cruzamentos, entroncamentos e rotundas, o trânsito faz-se dando a direita à parte central ou à placa colocada no eixo da via. Por isso não se passa por cima da placa nem se escolhe o lado só para encurtar o caminho.",
    "imagem": null
  },
  {
    "numero": 7,
    "tema": "Ilhéu em via de sentido único",
    "dificuldade": "difícil",
    "enunciado": "Numa via de sentido único existe um ilhéu direccional no eixo da faixa afecta a esse sentido. Como pode o condutor contorná-lo?",
    "opcoes": [
      "Apenas pelo lado habitualmente usado pelos veículos pesados.",
      "Pela direita ou pela esquerda, conforme o destino que pretende seguir.",
      "Sempre pela direita, sem qualquer excepção, em todas as situações.",
      "Pelo lado indicado pelo veículo que segue atrás dele na via."
    ],
    "correta": 1,
    "explicacao": "Numa via de sentido único, o ilhéu pode ser contornado pelos dois lados e o condutor escolhe o lado que convém ao seu destino. Nestas vias não há obrigação de dar a direita ao dispositivo.",
    "imagem": null
  },
  {
    "numero": 8,
    "tema": "Velocidade na aproximação",
    "dificuldade": "média",
    "enunciado": "Ao aproximar-se de um cruzamento com visibilidade limitada, mesmo sem ver outro veículo, o condutor deve:",
    "opcoes": [
      "Manter a velocidade máxima permitida, porque não vê qualquer perigo.",
      "Acelerar para atravessar o cruzamento rapidamente e libertar a via.",
      "Parar sempre, independentemente das condições e do trânsito.",
      "Moderar a velocidade de forma especial, conforme a visibilidade."
    ],
    "correta": 3,
    "explicacao": "Os cruzamentos e os locais onde se vê mal exigem velocidade especialmente moderada. Mesmo sem ver outro veículo, pode haver alguém a aproximar-se fora da vista, e só a baixa velocidade se consegue parar a tempo.",
    "imagem": null
  },
  {
    "numero": 9,
    "tema": "Cruzamento congestionado",
    "dificuldade": "difícil",
    "enunciado": "O semáforo fica verde, mas a fila do outro lado está parada e não há espaço para o seu veículo sair. O que deve fazer?",
    "opcoes": [
      "Avançar até ao centro do cruzamento e esperar que a fila ande.",
      "Não entrar enquanto puder ficar parado no cruzamento e bloquear a passagem.",
      "Entrar, porque a luz verde elimina todas as restantes obrigações do condutor.",
      "Avançar parcialmente e deixar a traseira do veículo na via transversal."
    ],
    "correta": 1,
    "explicacao": "Mesmo com semáforo verde ou com prioridade, o condutor não deve entrar num cruzamento se for previsível que vai ficar parado lá dentro. Ao fazê-lo, bloqueia o trânsito das outras vias e pode provocar um engarrafamento ou um acidente.",
    "imagem": {
      "descricao": "Semáforo de três luzes: vermelha em cima, amarela ao meio e verde em baixo",
      "src": "public/sinais/temp-semaforo-tres-luzes.png"
    }
  },
  {
    "numero": 10,
    "tema": "Saída de cruzamento regulado por semáforos",
    "dificuldade": "difícil",
    "enunciado": "Um veículo ficou imobilizado dentro de um cruzamento com semáforos. O sinal muda e deixa de autorizar a marcha. Em que condição pode sair?",
    "opcoes": [
      "Nunca pode sair do cruzamento até o sinal voltar a ficar verde.",
      "Pode sair, desde que não embarace quem circula no sentido aberto.",
      "Pode sair, mesmo que bloqueie a via transversal que tem sinal verde.",
      "Só pode sair com autorização verbal de outro condutor que esteja parado."
    ],
    "correta": 1,
    "explicacao": "Quem ficou parado dentro de um cruzamento com semáforos pode sair, mesmo que o sinal já não o autorize a avançar. Só não deve atrapalhar os condutores que passam no sentido em que o trânsito está aberto.",
    "imagem": {
      "descricao": "Semáforo de três luzes: vermelha em cima, amarela ao meio e verde em baixo",
      "src": "public/sinais/temp-semaforo-tres-luzes.png"
    }
  },
  {
    "numero": 11,
    "tema": "Intersecção e peões",
    "dificuldade": "média",
    "enunciado": "Ao aproximar-se de um cruzamento, o condutor vê um peão junto à zona de travessia. Qual é a conduta exigida?",
    "opcoes": [
      "Abrandar e poder parar com segurança, para dar passagem a quem tenha esse direito.",
      "Acelerar para atravessar o cruzamento antes que o peão comece a passar.",
      "Buzinar e manter a velocidade para avisar o peão da sua passagem.",
      "Parar apenas se outro veículo também parar junto do cruzamento."
    ],
    "correta": 0,
    "explicacao": "Ao aproximar-se de um cruzamento, o condutor deve ter prudência especial e ir devagar, para conseguir parar com segurança e dar passagem aos peões e aos veículos com preferência. Acelerar ou apenas buzinar não afasta o perigo.",
    "imagem": null
  },
  {
    "numero": 12,
    "tema": "Ultrapassagem em cruzamentos",
    "dificuldade": "média",
    "enunciado": "Um condutor pretende ultrapassar o veículo da frente imediatamente antes de um cruzamento. Qual é a regra geral?",
    "opcoes": [
      "É permitida se ligar o indicador de direcção e houver espaço à frente.",
      "É permitida se o veículo da frente circular muito lentamente na via.",
      "É proibida antes e dentro dos cruzamentos, salvo excepções legais.",
      "É permitida sempre que não haja peões à vista junto ao cruzamento."
    ],
    "correta": 2,
    "explicacao": "A ultrapassagem é proibida imediatamente antes de um cruzamento ou entroncamento e dentro dele, salvo nos casos que a lei prevê expressamente como excepção. É nesses locais que mais trajectos se cruzam, por isso o risco de choque é maior.",
    "imagem": null
  },
  {
    "numero": 13,
    "tema": "Recuo no cruzamento de veículos",
    "dificuldade": "média",
    "enunciado": "Num troço estreito, dois veículos em sentidos opostos não conseguem cruzar-se devido a um obstáculo. Se for necessário recuar, que regra se aplica?",
    "opcoes": [
      "Recua sempre o veículo que está a subir, sem considerar as condições do local.",
      "Recua o veículo mais próximo do local onde o cruzamento é possível; numa via de inclinação acentuada, recua o que sobe, salvo se for manifestamente mais fácil para o que desce.",
      "Recua o veículo que chegou primeiro ao obstáculo.",
      "Recua sempre o veículo mais pesado, por ser mais difícil de manobrar."
    ],
    "correta": 1,
    "explicacao": "Se o impedimento não puder ser resolvido com a cedência de passagem, recua o veículo que se encontre mais próximo do local onde o cruzamento é possível. Nas vias de inclinação acentuada, recua o que está a subir, excepto se essa manobra for manifestamente mais fácil para o veículo que desce.",
    "imagem": null
  },
  {
    "numero": 14,
    "tema": "Preparação da mudança à direita",
    "dificuldade": "média",
    "enunciado": "Numa via com dois sentidos, um condutor prepara-se para virar à direita num cruzamento. De que posição deve aproximar-se com antecedência?",
    "opcoes": [
      "Da berma esquerda, para fazer a curva o mais fechada que for possível.",
      "Do limite direito da via, em qualquer circunstância.",
      "Do centro da rotunda mais próxima, se existir alguma na zona.",
      "Do eixo da via, deixando à esquerda a parte central do cruzamento."
    ],
    "correta": 3,
    "explicacao": "Para virar à direita, o condutor aproxima-se com antecedência do eixo da via e faz a manobra deixando a parte central do cruzamento ou entroncamento do seu lado esquerdo. É diferente de virar à esquerda, em que se encosta à margem esquerda.",
    "imagem": null
  },
  {
    "numero": 15,
    "tema": "Mudança à esquerda",
    "dificuldade": "média",
    "enunciado": "Ao preparar uma mudança de direcção para a esquerda numa via de dois sentidos, qual é a posição indicada?",
    "opcoes": [
      "Aproximar-se, com antecedência, da margem esquerda da via.",
      "Aproximar-se sempre da berma direita, para não atrapalhar ninguém.",
      "Circular pelo centro da via até ao momento de iniciar a curva.",
      "Ocupar a via contrária antes de verificar o trânsito que vem."
    ],
    "correta": 0,
    "explicacao": "Para virar à esquerda, o condutor deve encostar-se com antecedência à margem esquerda da faixa de rodagem e fazer a manobra pelo trajecto mais curto. Invadir a via contrária antes de verificar o trânsito cria risco de choque.",
    "imagem": null
  },
  {
    "numero": 16,
    "tema": "Mudança em via de sentido único",
    "dificuldade": "difícil",
    "enunciado": "Numa via de sentido único, o condutor pretende mudar de direcção. Como deve posicionar-se, quando possível?",
    "opcoes": [
      "Sempre junto ao centro da faixa, qualquer que seja o destino que pretenda tomar.",
      "Encostado à berma, qualquer que seja o destino que pretenda tomar, para não atrapalhar.",
      "Na via contrária, para ganhar mais espaço e fazer a manobra com mais folga.",
      "Junto ao limite direito ou esquerdo, consoante a direcção, pelo trajecto mais curto."
    ],
    "correta": 3,
    "explicacao": "Numa via de sentido único, quem vai mudar de direcção aproxima-se com antecedência e, quando possível, do limite da faixa que fica do lado para onde vai virar, e faz a manobra pelo trajecto mais curto.",
    "imagem": null
  },
  {
    "numero": 17,
    "tema": "Inversão do sentido de marcha",
    "dificuldade": "difícil",
    "enunciado": "Um condutor pretende inverter o sentido de marcha num cruzamento de visibilidade reduzida. Pode fazê-lo?",
    "opcoes": [
      "Não: é proibido inverter em cruzamentos ou entroncamentos de visibilidade reduzida.",
      "Sim, se não houver veículos a circular atrás dele nesse momento.",
      "Sim, desde que ligue as luzes de perigo durante a manobra.",
      "Sim, desde que faça a manobra com muita lentidão e cuidado."
    ],
    "correta": 0,
    "explicacao": "Em cruzamentos e entroncamentos onde se vê mal não se pode inverter o sentido de marcha, porque os outros condutores não conseguem ver a manobra a tempo. Luzes de perigo, lentidão ou a falta de veículos atrás não tornam a manobra permitida.",
    "imagem": null
  },
  {
    "numero": 18,
    "tema": "Inversão com trânsito intenso",
    "dificuldade": "média",
    "enunciado": "Mesmo num cruzamento com boa visibilidade, o trânsito está muito intenso. O condutor pode inverter o sentido de marcha?",
    "opcoes": [
      "Sim, desde que não exista nenhum sinal a proibir a inversão no local.",
      "Não: é proibido inverter onde há grande intensidade de tráfego.",
      "Sim, desde que outro condutor lhe dê passagem durante a manobra.",
      "Sim, se fizer a manobra em marcha atrás para não atrasar ninguém."
    ],
    "correta": 1,
    "explicacao": "A inversão do sentido de marcha é proibida onde o trânsito é muito intenso, mesmo com boa visibilidade e sem sinal de proibição. A manobra obriga a parar ou a atravessar a via e bloqueia ou põe em risco os outros condutores.",
    "imagem": null
  },
  {
    "numero": 19,
    "tema": "Marcha atrás em intersecções",
    "dificuldade": "difícil",
    "enunciado": "Um condutor passa a saída de um cruzamento e pensa recuar em marcha atrás. A intersecção tem visibilidade reduzida. Qual é a regra?",
    "opcoes": [
      "Pode recuar, se ligar as luzes de perigo antes de começar.",
      "Pode recuar, se não houver peões a atravessar nesse momento.",
      "É proibida em cruzamentos ou entroncamentos de visibilidade reduzida.",
      "Pode recuar, se outro condutor o orientar do lado de fora do veículo parado."
    ],
    "correta": 2,
    "explicacao": "A marcha atrás é proibida nas curvas, nos cruzamentos e nos entroncamentos onde se vê mal, porque o condutor não consegue ver quem se aproxima. Ajuda de outra pessoa, luzes de perigo ou falta de peões não tornam a manobra permitida.",
    "imagem": null
  },
  {
    "numero": 20,
    "tema": "Marcha atrás como manobra auxiliar",
    "dificuldade": "média",
    "enunciado": "Um condutor considera fazer marcha atrás para corrigir a posição antes de entrar numa via transversal. Em termos gerais, quando é permitida?",
    "opcoes": [
      "Como forma normal de circular em sentido contrário ao do trânsito, se for devagar.",
      "Sempre que a via transversal esteja livre de outros veículos e de peões.",
      "Sempre que a distância a recuar seja inferior a cinquenta metros, mesmo com pouca visibilidade.",
      "Só como manobra de recurso, em local de boa visibilidade e sem prejudicar o trânsito."
    ],
    "correta": 3,
    "explicacao": "A marcha atrás não é uma forma normal de circular: só se usa como manobra auxiliar ou de recurso, por exemplo para corrigir a posição, num local de boa visibilidade e sem prejudicar o trânsito. Não depende da distância a recuar.",
    "imagem": null
  },
  {
    "numero": 21,
    "tema": "Paragem junto de intersecções",
    "dificuldade": "fácil",
    "enunciado": "Um condutor pretende parar a três metros de um cruzamento, sem que o trânsito imponha a imobilização. A conduta é permitida?",
    "opcoes": [
      "Não: a menos de cinco metros de cruzamentos, entroncamentos ou rotundas não se pode parar.",
      "Sim, desde que deixe espaço suficiente para a passagem de um motociclo ou bicicleta.",
      "Sim, desde que o condutor permaneça sempre dentro do veículo, com o motor ligado.",
      "Sim, desde que ligue as luzes de perigo enquanto estiver parado nesse local."
    ],
    "correta": 0,
    "explicacao": "A menos de cinco metros de um cruzamento, entroncamento ou rotunda, de um e outro lado, é proibido parar ou estacionar, porque o veículo tapa a visão de quem se aproxima. Ficar dentro do veículo, deixar espaço ou ligar as luzes de perigo não muda isso.",
    "imagem": null
  },
  {
    "numero": 22,
    "tema": "Paragem fora das localidades",
    "dificuldade": "difícil",
    "enunciado": "Fora de uma localidade, um condutor procura estacionar perto de um entroncamento de visibilidade reduzida. Qual é a distância mínima geral?",
    "opcoes": [
      "Pode parar a menos de dez metros, se ligar as luzes de perigo e ficar pouco tempo.",
      "Pode parar a menos de vinte metros, se não houver trânsito no momento.",
      "Não pode parar ou estacionar a menos de cinquenta metros desses locais.",
      "Pode estacionar a qualquer distância, se ficar fora da faixa de rodagem."
    ],
    "correta": 2,
    "explicacao": "Fora das localidades, não se pode parar nem estacionar a menos de cinquenta metros de cruzamentos, entroncamentos, curvas ou lombas onde a visibilidade é reduzida. Ligar as luzes de perigo ou não haver trânsito não dispensa essa distância.",
    "imagem": null
  },
  {
    "numero": 23,
    "tema": "Ilhéu central da rotunda",
    "dificuldade": "média",
    "enunciado": "Um condutor pretende imobilizar o veículo sobre a placa central de uma rotunda com trânsito giratório. Pode fazê-lo?",
    "opcoes": [
      "É permitido por poucos minutos, desde que o veículo fique bem visível.",
      "É proibido parar ou estacionar na placa central de rotundas com trânsito.",
      "É permitido apenas durante o dia, quando há boa visibilidade no local.",
      "É permitido se não houver veículos a circular na rotunda nesse preciso momento."
    ],
    "correta": 1,
    "explicacao": "Não se pode parar nem estacionar sobre a placa central de uma rotunda com trânsito giratório, mesmo por pouco tempo, de dia ou com a rotunda vazia. Um veículo parado ali perturba a circulação e a visão de quem circula.",
    "imagem": null
  },
  {
    "numero": 24,
    "tema": "Visibilidade dos semáforos",
    "dificuldade": "difícil",
    "enunciado": "Um veículo alto pretende parar antes de um cruzamento, num ponto onde pode encobrir o semáforo para quem se aproxima. Que distância deve respeitar?",
    "opcoes": [
      "Não deve parar nem estacionar a menos de vinte metros do semáforo, se o encobrir.",
      "Deve manter apenas dois metros de distância em relação ao poste do semáforo.",
      "Pode parar mesmo junto ao semáforo, se ligar as luzes de perigo e ficar pouco tempo.",
      "A regra aplica-se apenas aos veículos de transporte colectivo de passageiros."
    ],
    "correta": 0,
    "explicacao": "Um veículo alto, com ou sem carga, pode esconder o semáforo de quem se aproxima. Por isso não se pode parar nem estacionar a menos de vinte metros antes dos sinais luminosos à entrada de um cruzamento, quando o veículo os encobrir. A regra não depende do tipo de veículo.",
    "imagem": null
  },
  {
    "numero": 25,
    "tema": "Publicidade e visibilidade das intersecções",
    "dificuldade": "média",
    "enunciado": "Um anúncio é colocado junto de um cruzamento e dificulta a visibilidade dos condutores ou pode confundir-se com um sinal de trânsito. Como deve ser avaliado?",
    "opcoes": [
      "É permitido se tiver autorização do proprietário do terreno onde fica colocado o anúncio.",
      "É permitido se estiver bem iluminado durante a noite, para ser visto de longe.",
      "Não deve ser colocado: não pode confundir-se com sinais nem tapar a visibilidade.",
      "Só é proibido quando estiver colocado dentro da faixa de rodagem da estrada."
    ],
    "correta": 2,
    "explicacao": "Anúncios e cartazes junto das estradas não podem parecer-se com sinais de trânsito, nem escondê-los, nem reduzir a visibilidade das curvas, cruzamentos e entroncamentos. A autorização do dono do terreno ou a iluminação do anúncio não resolvem isso.",
    "imagem": null
  }
];
