//Criação das variaveis
let ultimaRaca = '';
let ultimoatr = '';
let checkBoxSelecionadas = 0;
let checkBoxBonusSelecionadas = 0;
let totalAtributo = [0, 0, 0, 0, 0, 0];
let ultimovalor = [0, 0, 0, 0, 0, 0];
let ultimoBonusRaca = [0, 0, 0, 0, 0, 0];
let ultimoBonus = [0, 0, 0, 0, 0, 0];
let camposRacas = new Array(6);
const mapaAtributos = {
  for: 0,
  des: 1,
  con: 2,
  int: 3,
  sab: 4,
  car: 5
};

const tabelaCusto = {
  '-1': -1,
  0: 0,
  1: 1,
  2: 2,
  3: 4,
  4: 7
};

const templateFixo = {
  escolhasFlexiveis: 0,
  atributosBloqueados: [],
  tamanho: false,
  animal: false
};

const templateGolem = {
  escolhasFlexiveis: 0,
  atributosBloqueados: [],
  animal: false,
  tamanho: 'golem'
};

const templateMoreau = {
  escolhasFlexiveis: 2,
  atributosBloqueados: [],
  animal: false,
  tamanho: false
};

const bancoRacas = {
  humano: {
    base: [0, 0, 0, 0, 0, 0],
    escolhasFlexiveis: 3,
    atributosBloqueados: [],
    tamanho: false,
    animal: false
  },
  anao: {
    ...templateFixo,
    base: [0, -1, 2, 0, 1, 0]
  },
  dahllan: {
    ...templateFixo,
    base: [0, 1, 0, -1, 2, 0]
  },
  elfo: {
    ...templateFixo,
    base: [0, 1, -1, 2, 0, 0]
  },
  goblin: {
    ...templateFixo,
    base: [0, 2, 0, 1, 0, -1]
  },
  lefou: {
    base: [0, 0, 0, 0, 0, -1],
    escolhasFlexiveis: 3,
    atributosBloqueados: ['car'],
    tamanho: false,
    animal: false
  },
  minotauro: {
    ...templateFixo,
    base: [2, 0, 1, 0, -1, 0]
  },
  qareen: {
    ...templateFixo,
    base: [0, 0, 0, 1, -1, 2]
  },
  golemBa: {
    ...templateGolem,
    base: [1, 0, 2, 0, 0, -1]
  },
  golemB: {
    ...templateGolem,
    base: [1, 0, 0, 0, 0, -1],
    escolhasFlexiveis: 2
  },
  golemC: {
    ...templateGolem,
    base: [2, 0, 2, 0, 0, -2]
  },
  golemE: {
    ...templateGolem,
    base: [1, 0, -1, 0, 1, 1]
  },
  golemF: {
    ...templateGolem,
    base: [2, 0, 1, 0, 0, -1]
  },
  golemG: {
    ...templateGolem,
    base: [1, 0, 2, 0, 0, -1]
  },
  golemP: {
    ...templateGolem,
    base: [1, 0, 2, 0, 0, -1]
  },
  golemS: {
    ...templateGolem,
    base: [2, 0, 1, 0, 0, -1]
  },
  hynne: {
    ...templateFixo,
    base: [-1, 2, 0, 0, 0, 1]
  },
  kliren: {
    ...templateFixo,
    base: [-1, 0, 0, 2, 0, 1]
  },
  medusa: {
    ...templateFixo,
    base: [0, 2, 0, 0, 0, 1]
  },
  osteon: {
    base: [0, 0, -1, 0, 0, 0],
    escolhasFlexiveis: 3,
    atributosBloqueados: ['con'],
    tamanho: false,
    animal: false
  },
  sereia: {
    base: [0, 0, 0, 0, 0, 0],
    escolhasFlexiveis: 3,
    atributosBloqueados: [],
    tamanho: false,
    animal: false
  },
  silfide: {
    ...templateFixo,
    base: [-2, 1, 0, 0, 0, 2]
  },
  aggelus: {
    ...templateFixo,
    base: [0, 0, 0, 0, 2, 1]
  },
  sulfure: {
    ...templateFixo,
    base: [0, 2, 0, 1, 0, 0]
  },
  trog: {
    ...templateFixo,
    base: [1, 0, 2, -1, 0, 0]
  },
  'meio-orc': {
    base: [2, 0, 0, 0, 0, 0],
    escolhasFlexiveis: 1,
    atributosBloqueados: ['for', 'car'],
    tamanho: false,
    animal: false
  },
  orc: {
    ...templateFixo,
    base: [2, 0, 1, -1, 0, 0]
  },
  tabrachi: {
    ...templateFixo,
    base: [1, 0, 2, 0, 0, -1]
  },
  trogA: {
    ...templateFixo,
    base: [1, -1, 2, -1, 0, 0]
  },
  ogro: {
    ...templateFixo,
    base: [3, 0, 2, -1, 0, -1]
  },
  bugbear: {
    ...templateFixo,
    base: [2, 1, 0, 0, 0, -1]
  },
  hobgoblin: {
    ...templateFixo,
    base: [0, 1, 2, 0, 0, -1]
  },
  centauro: {
    ...templateFixo,
    base: [1, 0, 0, -1, 2, 0]
  },
  gnoll: {
    ...templateFixo,
    base: [0, 0, 2, -1, 1, 0]
  },
  kallyanach: {
    ...templateFixo,
    base: [0, 0, 0, 0, 0, 0],
    regraEspecial: 'kallyanach'
  },
  kaijin: {
    ...templateFixo,
    base: [2, 0, 1, 0, 0, -2]
  },
  kappa: {
    ...templateFixo,
    base: [0, 2, 1, 0, 0, -1]
  },
  nezumi: {
    ...templateFixo,
    base: [0, 1, 2, -1, 0, 0]
  },
  tengu: {
    ...templateFixo,
    base: [0, 2, 0, 1, 0, 0]
  },
  minauro: {
    base: [1, 0, 0, 0, 0, 0],
    escolhasFlexiveis: 2,
    atributosBloqueados: [],
    tamanho: false,
    animal: false
  },
  kobolds: {
    ...templateFixo,
    base: [-1, 2, 0, 0, 0, 0]
  },
  harpia: {
    ...templateFixo,
    base: [0, 2, 0, -1, 0, 1]
  },
  ceratops: {
    ...templateFixo,
    base: [1, -1, 2, -1, 0, 0]
  },
  pteros: {
    ...templateFixo,
    base: [0, 1, 0, -1, 2, 0]
  },
  velocis: {
    ...templateFixo,
    base: [0, 2, 0, -1, 1, 0]
  },
  voracis: {
    ...templateFixo,
    base: [0, 2, 1, -1, 0, 0]
  },
  yidishan: {
    base: [0, 0, 0, 0, 0, -2],
    escolhasFlexiveis: 3,
    atributosBloqueados: ['car'],
    tamanho: false,
    animal: false
  },
  mashin: {
    ...templateGolem,
    base: [1, 0, 0, 0, 0, -1],
    escolhasFlexiveis: 2,
    tamanho: false
  },
  moreauC: {
    ...templateMoreau,
    base: [0, 0, 0, 0, 1, 0]
  },
  moreauH: {
    ...templateMoreau,
    base: [0, 0, 0, 0, 1, 0]
  },
  moreauR: {
    ...templateMoreau,
    base: [0, 0, 0, 1, 0, 0]
  },
  moreauS: {
    ...templateMoreau,
    base: [0, 0, 0, 1, 0, 0]
  },
  moreauB: {
    ...templateMoreau,
    base: [1, 0, 0, 0, 0, 0]
  },
  moreauCO: {
    ...templateMoreau,
    base: [0, 1, 0, 0, 0, 0]
  },
  moreauCR: {
    ...templateMoreau,
    base: [0, 0, 1, 0, 0, 0]
  },
  moreauG: {
    ...templateMoreau,
    base: [0, 0, 0, 0, 0, 1]
  },
  moreauL: {
    ...templateMoreau,
    base: [1, 0, 0, 0, 0, 0]
  },
  moreauLO: {
    ...templateMoreau,
    base: [0, 0, 0, 0, 0, 1]
  },
  moreauM: {
    ...templateMoreau,
    base: [0, 1, 0, 0, 0, 0]
  },
  moreauU: {
    ...templateMoreau,
    base: [0, 0, 1, 0, 0, 0]
  },
  elfoM: {
    ...templateFixo,
    base: [0, 2, 1, -1, 0, 0]
  },
  nagahM: {
    ...templateFixo,
    base: [1, 1, 1, 0, 0, 0]
  },
  nagahF: {
    ...templateFixo,
    base: [0, 0, 0, 1, 1, 1]
  },
  finntroll: {
    ...templateFixo,
    base: [-1, 0, 1, 2, 0, 0]
  },
  duende: {
    base: [0, 0, 0, 0, 0, 0],
    escolhasFlexiveis: 2,
    atributosBloqueados: [],
    tamanho: 'minusculo',
    animal: true
  },
  duendeVM: {
    base: [0, 0, 0, 0, 0, 0],
    escolhasFlexiveis: 2,
    atributosBloqueados: [],
    tamanho: 'minusculo',
    animal: false
  },
  eiradaan: {
    ...templateFixo,
    base: [-1, 0, 0, 0, 2, 1]
  },
  'meio-elfo': {
    base: [0, 0, 0, 1, 0, 0],
    escolhasFlexiveis: 2,
    atributosBloqueados: ['con'],
    tamanho: false,
    animal: false
  },
  'meio-gigante': {
    base: [1, 0, 1, 0, 0, -1],
    escolhasFlexiveis: 1,
    atributosBloqueados: [],
    tamanho: false,
    animal: false
  },
  satiro: {
    ...templateFixo,
    base: [0, 1, 0, 0, -1, 2]
  },
  inevitavel: {
    ...templateGolem,
    base: [2, 0, 0, 0, 0, 1]
  },
  naidora: {
    ...templateFixo,
    base: [0, 2, -1, 0, 0, 1]
  },
  personalizado: {
    ...templateFixo,
    base: [0, 0, 0, 0, 0, 0],
    regraEspecial: 'personalizado'
  }
};
function CalculaCustoGlobal() {
  let inputsValor = [
    'val_for',
    'val_des',
    'val_con',
    'val_int',
    'val_sab',
    'val_car'
  ];
  let pontosGastos = 0;

  inputsValor.forEach((id) => {
    let input = document.getElementById(id);

    // Se o campo estiver vazio, considera 0. Senão, converte para Número.
    let valor = input.value === '' ? 0 : Number(input.value);

    valor = Math.max(-1, Math.min(4, Math.trunc(valor)));

    // 2. Descobre o custo desse valor na nossa tabela
    let custoDoAtributo = tabelaCusto[valor];

    // 3. Atualiza o custo individual na tela
    let idCusto = id.replace('val_', 'cus_');
    document.getElementById(idCusto).innerText = custoDoAtributo;

    // 4. Soma no total de pontos gastos
    pontosGastos += custoDoAtributo;
  });

  // 5. Atualiza o painel principal (10 pontos iniciais menos os gastos)
  document.getElementById('custo').innerText = 10 - pontosGastos;
}

function atualizarBonusdeRaca(racaSelecionada) {
  // 1. Limpa a tela e reseta as variáveis de contagem em uma única chamada
  limparInterfaceDinamica();

  camposRacas = [
    document.getElementById('raca_for'),
    document.getElementById('raca_des'),
    document.getElementById('raca_con'),
    document.getElementById('raca_int'),
    document.getElementById('raca_sab'),
    document.getElementById('raca_car')
  ];

  // 2. Trata o caso de saída da raça "Personalizado"
  for (let i = 0; i < 6; i++) {
    if (ultimaRaca === 'personalizado') {
      camposRacas[i].disabled = true;
    }
  }

  // 3. Atualiza o controle de qual é a raça atual
  ultimaRaca = racaSelecionada;

  // 4. Aplica os valores base da nova raça puxando do nosso banco de dados
  for (let i = 0; i < 6; i++) {
    // NOVA SINTAXE: Busca o array "base" da raça selecionada no bancoRacas
    camposRacas[i].value = bancoRacas[racaSelecionada].base[i];

    // Chama a função de soma (que iremos refatorar no próximo tópico)
    processarMudanca(camposRacas[i].id);
  }
  CriarCheckbox(racaSelecionada);
}

function HabilitarInputsPersonalizados() {
  for (let i = 0; i < 6; i++) {
    camposRacas[i].disabled = false;
  }
}

function ValorMaior(campo) {
  //Ao ser chamada, essa função armazena o campo passado, adiciona +2 ao seu valor e
  let b1 = document.getElementById(campo); //chama a função de somar no total do atributo passando o campo de bônus racial do atributo correspondente
  b1.value = Number(b1.value) + 2;
  processarMudanca(campo);
}

function ValorMenor(campo) {
  //Ao ser chamada, essa função armazena o campo passado, adiciona +1 ao seu valor e
  let b1 = document.getElementById(campo); //chama a função de somar no total do atributo passando o campo de bônus racial do atributo correspondente
  b1.value = Number(b1.value) + 1;
  processarMudanca(campo);
}

function Penalidade(campo) {
  //Ao ser chamada, essa função armazena o campo passado, diminui -1 ao seu valor e
  let b1 = document.getElementById(campo); //chama a função de somar no total do atributo passando o campo de bônus racial do atributo correspondente
  b1.value = Number(b1.value) - 1;
  processarMudanca(campo);
}

function PenalidadeMaior(campo) {
  //Ao ser chamada, essa função armazena o campo passado, diminui -2 ao seu valor e
  let b1 = document.getElementById(campo); //chama a função de somar no total do atributo passando o campo de bônus racial do atributo correspondente
  b1.value = Number(b1.value) - 2;
  processarMudanca(campo);
}

function ResetarValor(campo) {
  let b1 = document.getElementById(campo);
  b1.value = 0;
  processarMudanca(campo);
}

function CriarCheckbox(racaSelecionada) {
  let dadosDaRaca = bancoRacas[racaSelecionada];

  // 1. REGRAS ESPECIAIS (As exceções absolutas)
  if (dadosDaRaca.regraEspecial === 'kallyanach') {
    CriarAtrKally();
  }

  if (dadosDaRaca.regraEspecial === 'personalizado') {
    // Habilita os inputs que estavam disabled
    HabilitarInputsPersonalizados();
    return;
  }

  // 2. GERADOR PADRÃO (Para as outras 95% das raças)
  if (
    dadosDaRaca.escolhasFlexiveis > 0 ||
    dadosDaRaca.regraEspecial === 'kallyanach'
  ) {
    let atributos = ['for', 'des', 'con', 'int', 'sab', 'car'];

    atributos.forEach((atr) => {
      if (!dadosDaRaca.atributosBloqueados.includes(atr)) {
        let label = document.createElement('label');
        label.id = `label_${atr}`;
        label.innerText = atr.charAt(0).toUpperCase() + atr.slice(1);
        label.setAttribute('for', `selet_${atr}`);

        let box = document.createElement('input');
        box.type = 'checkbox';
        box.id = `selet_${atr}`;
        box.onclick = function () {
          BonusRacaCheckbox(this.id);
        };

        document.getElementById('checkracas').appendChild(label);
        document.getElementById('checkracas').appendChild(box);
      }
    });
  }

  // 3. TAMANHO E ANIMAL
  if (dadosDaRaca.tamanho !== false) {
    CriarTamanhos(dadosDaRaca.tamanho);
  }

  if (dadosDaRaca.animal === true) {
    CriarSelectAnimal();
  }
}

function CriarTamanhos() {
  //cria os arrays de labels e boxes, cria os elementos, os armazena e dá a eles os ids e as funções
  let raca = document.getElementById('racas');
  let valor = raca.options[raca.selectedIndex].value;
  let labels = new Array(2);
  let box = new Array(2);
  for (let i = 0; i < 2; i++) {
    labels[i] = document.createElement('label');
    box[i] = document.createElement('input');
    box[i].setAttribute('type', 'checkbox');
  }
  labels[0].setAttribute('id', 'label_peq');
  if (valor == 'duende' || valor == 'duendeVM') {
    labels[0].innerText = 'Minúsculo';
  } else {
    labels[0].innerText = 'Pequeno';
  }
  labels[1].setAttribute('id', 'label_gra');
  labels[1].innerText = 'Grande';
  box[0].setAttribute('id', 'selet_peq');
  box[0].setAttribute('onclick', "BonusTamanho('selet_peq')");
  labels[0].setAttribute('for', 'selet_peq');
  box[1].setAttribute('id', 'selet_gra');
  box[1].setAttribute('onclick', "BonusTamanho('selet_gra')");
  labels[1].setAttribute('for', 'selet_gra');
  for (let i = 0; i < 2; i++) {
    document.getElementById('checktamanhos').appendChild(labels[i]);
    document.getElementById('checktamanhos').appendChild(box[i]);
  }
}

function CriarAtrKally() {
  //cria os arrays de labels e boxes, cria os elementos e os armazena e dá a eles os ids e as funções
  let labels = new Array(2);
  let box = new Array(2);
  for (let i = 0; i < 2; i++) {
    labels[i] = document.createElement('label');
    box[i] = document.createElement('input');
    box[i].setAttribute('type', 'checkbox');
  }
  labels[0].setAttribute('id', 'label_atr1');
  labels[0].setAttribute('for', 'selet_atr1');
  labels[0].innerText = '+2 em 1 atributo';
  labels[1].setAttribute('id', 'label_atr2');
  labels[1].setAttribute('for', 'selet_atr2');
  labels[1].innerText = '+1 em 2 atributos';
  box[0].setAttribute('id', 'selet_atr1');
  box[0].setAttribute('onclick', "BonusKallyanach('selet_atr1')");
  box[1].setAttribute('id', 'selet_atr2');
  box[1].setAttribute('onclick', "BonusKallyanach('selet_atr2')");
  for (let i = 0; i < 2; i++) {
    document.getElementById('checktamanhos').appendChild(labels[i]);
    document.getElementById('checktamanhos').appendChild(box[i]);
  }
}

function CriarSelectAnimal() {
  let selectanimal = document.createElement('select');
  selectanimal.id = 'atranimal';

  // Array de objetos contendo o texto visual e o valor lógico do sistema
  let opcoes = [
    { texto: 'Força', valor: 'for' },
    { texto: 'Destreza', valor: 'des' },
    { texto: 'Constituição', valor: 'con' },
    { texto: 'Inteligência', valor: 'int' },
    { texto: 'Sabedoria', valor: 'sab' },
    { texto: 'Carisma', valor: 'car' }
  ];

  let placeholder = document.createElement('option');
  placeholder.textContent = 'Selecione o atributo da natureza animal';
  placeholder.disabled = true;
  placeholder.selected = true;
  placeholder.hidden = true;
  selectanimal.appendChild(placeholder);

  opcoes.forEach((opcaoObj) => {
    let opcao = document.createElement('option');
    opcao.value = opcaoObj.valor; // injeta 'for', 'des', etc.
    opcao.textContent = opcaoObj.texto;
    selectanimal.appendChild(opcao);
  });

  selectanimal.onchange = function () {
    let atratual = this.value; // ex: 'for'
    let indiceAtr = mapaAtributos[atratual];
    let campo = `raca_${atratual}`;

    // Se já havia outro selecionado antes, remove o bônus dele primeiro
    if (ultimoatr !== '') {
      let indiceAntigo = mapaAtributos[ultimoatr];
      let campoAntigo = `raca_${ultimoatr}`;
      Penalidade(campoAntigo);
    }

    // Aplica o bônus no atributo novo
    ValorMenor(campo);

    ultimoatr = atratual; // Salva para o futuro
  };

  document.getElementById('divanimal').appendChild(selectanimal);
}

function BonusRacaCheckbox(checkbox) {
  let racaSelecionada = document.getElementById('racas').value;
  let limiteDeEscolhas = bancoRacas[racaSelecionada].escolhasFlexiveis; // Puxa o limite direto do BD (1, 2 ou 3)

  // Identificação dinâmica com split
  let atributoAbreviado = checkbox.split('_')[1]; // Ex: "for"
  let indiceAtr = mapaAtributos[atributoAbreviado]; // Ex: 0
  let campo = `raca_${atributoAbreviado}`; // Ex: "raca_for"

  let c = document.getElementById(checkbox);

  // 1. Tratamento da exceção absoluta (Kallyanach)
  if (bancoRacas[racaSelecionada].regraEspecial === 'kallyanach') {
    let atrMaisDois = document.getElementById('selet_atr1');
    let atrMaisUm = document.getElementById('selet_atr2');

    if (atrMaisDois.checked) {
      if (c.checked) {
        if (checkBoxSelecionadas < 1) {
          ValorMaior(campo);
          checkBoxSelecionadas++;
        } else c.checked = false;
      } else {
        if (checkBoxSelecionadas >= 0) {
          PenalidadeMaior(campo);
          checkBoxSelecionadas--;
        }
      }
    } else if (atrMaisUm.checked) {
      if (c.checked) {
        if (checkBoxSelecionadas < 2) {
          ValorMenor(campo);

          checkBoxSelecionadas++;
        } else c.checked = false;
      } else {
        if (checkBoxSelecionadas >= 0) {
          Penalidade(campo);
          checkBoxSelecionadas--;
        }
      }
    } else {
      c.checked = false;
    }
    return; // Encerra a função aqui se for Kallyanach
  }

  // 2. Gerador Padrão (Para todas as outras raças)
  // Veja como o limite (1, 2 ou 3) agora é injetado dinamicamente pela variável limiteDeEscolhas!
  if (c.checked) {
    if (checkBoxSelecionadas < limiteDeEscolhas) {
      ValorMenor(campo);
      checkBoxSelecionadas++;
    } else {
      c.checked = false; // Bloqueia se passar do limite
    }
  } else {
    if (checkBoxSelecionadas >= 0) {
      Penalidade(campo);
      checkBoxSelecionadas--;
    }
  }
}

function BonusTamanho(checkbox) {
  //A função recebe o id da checkbox de tamanho que foi clicada
  let raca = document.getElementById('racas'); //Recebe o select de raças
  let valor = raca.options[raca.selectedIndex].value; //Armazena a raça selecionada
  let c = document.getElementById(checkbox); //Recebe o id da checkbox selecionada
  if (valor == 'duende' || valor == 'duendeVM') {
    //Se for um dos duendes
    if (c.checked) {
      if (checkBoxBonusSelecionadas < 1) {
        if (checkbox == 'selet_peq') {
          //se o tamanho minúsculo for selecionado
          Penalidade('raca_for'); //aplica o -1 em força
          checkBoxBonusSelecionadas++;
        } else {
          Penalidade('raca_des'); //Mesma lógica acima, mas muda o tamanho pra grande e o atributo pra destreza
          checkBoxBonusSelecionadas++;
        }
      } else {
        c.checked = false;
      }
    } else {
      if (checkBoxBonusSelecionadas >= 0) {
        //inverte a lógica acima, se deixar de ser selecionado tira o redutor
        if (checkbox == 'selet_peq') {
          ValorMenor('raca_for');
          checkBoxBonusSelecionadas--;
        } else {
          ValorMenor('raca_des');
          checkBoxBonusSelecionadas--;
        }
      }
    }
  } else {
    //Para todas as outras raças com tamanho variado, segue a mesma lógica
    if (c.checked) {
      if (checkBoxBonusSelecionadas < 1) {
        if (checkbox == 'selet_peq') {
          ValorMenor('raca_des');
          checkBoxBonusSelecionadas++;
        } else {
          Penalidade('raca_des');
          checkBoxBonusSelecionadas++;
        }
      } else {
        c.checked = false;
      }
    } else {
      if (checkBoxBonusSelecionadas >= 0) {
        if (checkbox == 'selet_peq') {
          Penalidade('raca_des');
          checkBoxBonusSelecionadas--;
        } else {
          ValorMenor('raca_des');
          checkBoxBonusSelecionadas--;
        }
      }
    }
  }
}

function BonusKallyanach(checkbox) {
  //A função recebe o id da checkbox de bônus de kallyanach que foi clicada
  let c = document.getElementById(checkbox); //armazena a checkbox selecionada
  if (c.checked) {
    //Se a checkbox está selecionada
    if (checkBoxBonusSelecionadas < 1) {
      //Se não tem nenhuma das duas selecionadas
      checkBoxBonusSelecionadas++; //Encrementa a quantidade
    } else {
      c.checked = false; //Se não, mantem deselecionada
    }
  } else {
    //Se a checkbox não está selecionada
    //if (checkBoxBonusSelecionadas >= 0) {//Se uma das duas está selecionada
    checkBoxBonusSelecionadas--; //Decrementa a quantidade
    checkBoxSelecionadas = 0; //Zera o bônus racial em todos os atributos
    document.getElementById('selet_for').checked = false;
    document.getElementById('selet_des').checked = false;
    document.getElementById('selet_con').checked = false;
    document.getElementById('selet_int').checked = false;
    document.getElementById('selet_sab').checked = false;
    document.getElementById('selet_car').checked = false;
    for (let i = 0; i < 6; i++) {
      camposRacas[i].value = 0;
      processarMudanca(camposRacas[i].id); // Nova chamada unificada
    }
    //}
  }
}

function limparInterfaceDinamica() {
  // 1. Esvazia completamente o HTML interno das divs
  document.getElementById('checkracas').innerHTML = '';
  document.getElementById('checktamanhos').innerHTML = '';
  document.getElementById('divanimal').innerHTML = '';

  // 2. Reseta as variáveis globais de controle de clique
  checkBoxSelecionadas = 0;
  checkBoxBonusSelecionadas = 0;
  ultimoatr = '';
}

function processarMudanca(campoId) {
  let [tipo, atributo] = campoId.split('_');
  let indiceAtr = mapaAtributos[atributo];

  let inputAtual = document.getElementById(campoId);
  let valorAtual = inputAtual.value === '' ? 0 : Number(inputAtual.value);
  // Normaliza: atributo é inteiro; valor base fica entre -1 e 4
  valorAtual = Math.trunc(valorAtual);
  if (tipo === 'val') {
    if (valorAtual < -1) valorAtual = -1;
    if (valorAtual > 4) valorAtual = 4;
  }
  if (inputAtual.value !== '') {
    inputAtual.value = valorAtual;
  }

  let idTotal = `tot_${atributo}`;

  if (tipo === 'val') {
    let diferenca = valorAtual - ultimovalor[indiceAtr];
    totalAtributo[indiceAtr] += diferenca;
    ultimovalor[indiceAtr] = valorAtual;
  } else if (tipo === 'raca') {
    let diferenca = valorAtual - ultimoBonusRaca[indiceAtr];
    totalAtributo[indiceAtr] += diferenca;
    ultimoBonusRaca[indiceAtr] = valorAtual;
  } else if (tipo === 'bon') {
    let diferenca = valorAtual - ultimoBonus[indiceAtr];
    totalAtributo[indiceAtr] += diferenca;
    ultimoBonus[indiceAtr] = valorAtual;
  }

  document.getElementById(idTotal).innerText = totalAtributo[indiceAtr];
}

// Seleciona a tabela inteira
const tabelaAtributos = document.querySelector('table');

// 1. Escuta quando o usuário "sai" de um campo (substituto do onblur)
// Usamos 'focusout' porque ele borbulha pela tabela, ao contrário do 'blur'
tabelaAtributos.addEventListener('focusout', function (event) {
  // Verifica se o elemento que perdeu o foco foi um dos nossos inputs
  if (event.target.tagName === 'INPUT' && event.target.type === 'number') {
    // Chama a função unificada do Tópico 4 passando o ID do campo
    processarMudanca(event.target.id);

    // Se for a coluna de valores base (val_), também recalcula o custo total
    let tipo = event.target.id.split('_')[0];
    if (tipo === 'val') {
      CalculaCustoGlobal();
    }
  }
});

// 2. Escuta a tecla Enter globalmente na tabela
tabelaAtributos.addEventListener('keydown', function (event) {
  if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
    // Ao apertar Enter, tira o foco do campo.
    // Isso dispara o "focusout" automaticamente e faz a conta de cima rodar!
    event.target.blur();
  }
});

// Escuta a troca de raça no seletor
document.getElementById('racas').addEventListener('change', function (event) {
  atualizarBonusdeRaca(event.target.value);
});
