let img, imgCenario;
let x, y, vx, vy, g;
let largura;
let personagem, onca;
let plataformas = [];
let imgPlataformas;
let imgPersonagem;
let font;
let executando = true;
let itens = [];
let imgPocao;
let pontos = 0;
let mapeamento;
let cenarioX = 0;
let velocidade = 5;
let alturaCenario, larguraCenario = 2146;
let centroTela = 400;
let animacoes;
let somPulo, somGameOver;
let gameOverTocado = false;
let imgPorta, porta;
let portaX, portaY;
let faseAtual = 1;
let fase1, faseR;
let estaFase;

async function setup() {
  createCanvas(800, 600);

  font = await loadFont("assets/Silkscreen-Regular.ttf");

  img = await loadImage("personagens/flora.png");
  imgPocao = await loadImage("itens/pocao.png");
  imgPorta = await loadImage("itens/porta.png");
  somPulo = await loadSound("assets/pulo.mp3");
  somGameOver = await loadSound("assets/gameover.mp3");

  fase1 = await loadJSON("fases/fase1.json");

  imgCenario = {
    fase1: await loadImage("fases/fase1.png"),
    fase2: await loadImage("fases/fase2.png"),
    fase3: await loadImage("fases/fase3.png"),
    fase4: await loadImage("fases/fase4.png"),
    fase5: await loadImage("fases/fase5.png"),
  };

  imgPlataformas = {
    P1: await loadImage("itens/plataforma1.png"),
    P2: await loadImage("itens/plataforma2.png"),
    P3: await loadImage("itens/plataforma3.png"),
    P4: await loadImage("itens/plataforma4.png"),
    P5: await loadImage("itens/plataforma5.png"),
    P6: await loadImage("itens/plataforma6.png"),
    P7: await loadImage("itens/plataforma7.png"),
    P8: await loadImage("itens/plataforma8.png"),
    P9: await loadImage("itens/plataforma9.png"),
    P10: await loadImage("itens/plataforma10.png"),
  };

  alturaCenario = height;

  larguraCenario =
    imgCenario.fase1.width *
    (alturaCenario / imgCenario.fase1.height);

  x = 620;
  y = height - 40 - (68 * 2);

  vx = 0;
  vy = 0;
  g = 0.8;
  largura = 100;

  mapeamento = {
    idle: {
      frames: [
        { x: 0, y: 22 },
        { x: 216, y: 10 },
        { x: 436, y: 16 },
        { x: 655, y: 27 },
        { x: 871, y: 28 },
        { x: 1098, y: 30 },
        { x: 1321, y: 35 },
      ],
      frameWidth: 216,
      frameHeight: 214,
    },

    jump: {
      frames: [
        { x: 0, y: 57 },
        { x: 259, y: 38 },
        { x: 516, y: 6 },
        { x: 762, y: 2 },
        { x: 1009, y: 26 },
        { x: 1261, y: 66 },
        { x: 1506, y: 67 },
      ],
      frameWidth: 211,
      frameHeight: 198,
    },

    run: {
      frames: [
        { x: 16, y: 43 },
        { x: 264, y: 43 },
        { x: 517, y: 43 },
        { x: 764, y: 43 },
        { x: 1010, y: 43 },
        { x: 1262, y: 43 },
        { x: 1513, y: 43 },
      ],
      frameWidth: 199,
      frameHeight: 200,
    },

    onca: {
      frames: [
        { x: 0, y: 0 },
        { x: 362, y: 0 },
        { x: 724, y: 0 },
        { x: 1086, y: 0 },
        { x: 1448, y: 0 },
        { x: 1810, y: 0 },
      ],
      frameWidth: 362,
      frameHeight: 724,
    },
  };

  imgPersonagem = {
    run: await loadImage("personagens/run.png"),
    jump: await loadImage("personagens/jump.png"),
    idle: await loadImage("personagens/idle.png"),
  };

  let imgOncaSprite = await loadImage("personagens/onca_pintada.png");
  let animOnca = {
    idle: new Animacao(mapeamento.onca, imgOncaSprite),
    run: new Animacao(mapeamento.onca, imgOncaSprite),
    jump: new Animacao(mapeamento.onca, imgOncaSprite),
  };

  animacoes = {
    run: new Animacao(mapeamento.run, imgPersonagem.run),
    jump: new Animacao(mapeamento.jump, imgPersonagem.jump),
    idle: new Animacao(mapeamento.idle, imgPersonagem.idle),
  };

  // Porta posicionada exatamente em cima da plataforma final (x: 1580, y: 200)
  porta = new Porta(1580, 200, 140, 240, imgPorta);

  // Personagem começa em cima da primeira plataforma à esquerda
  personagem = new Personagem(30, 100, 46 * 2, 68 * 2, animacoes);

  // Onça posicionada em cima do platô grande (x: 1120, y: 115)
  onca = new Personagem(1120, 115, 110, 200, animOnca);

  estaFase = montarFase(imgCenario.fase1, fase1);
}

function montarFase(cenario, jsonFase) {
  let objFase1 = new Fase(cenario);

  for (let p of jsonFase.plataformas) {
    objFase1.plataformas.push(
      new Plataforma(p.x, p.y, p.largura, p.altura, p.n, imgPlataformas[p.tipo])
    );
  }

  for (let i of jsonFase.itens) {
    objFase1.itens.push(
      new Item(i.x, i.y, i.largura, i.altura, imgPocao)
    );
  }

  return objFase1;
}

function draw() {
  if (executando) {
    desenharJogo();
  } else {
    desenharGameOver();
  }
}

function desenharGameOver() {
  image(imgCenario["fase" + faseAtual], 0, 0, width, height);
  imgCenario["fase" + faseAtual].filter(GRAY);
  fill("red");
  textSize(90);
  textFont(font);
  textAlign(CENTER, CENTER);
  text("Game Over", width / 2, height / 2);
}

function desenharPontuacao() {
  push();
  textFont(font);

  // Canto superior esquerdo: Contador de poções
  fill("#ffffff83");
  noStroke();
  rect(25, 20, 140, 55, 8);
  image(imgPocao, 35, 28, 38, 38);

  fill("black");
  textSize(26);
  textAlign(LEFT, CENTER);
  text("x " + pontos, 82, 48);

  // Canto superior direito: Pontuação, Fase e Pause (igual à foto)
  fill("white");
  stroke("black");
  strokeWeight(3);
  textAlign(RIGHT, TOP);
  textSize(16);
  text("PONTUAÇÃO: " + (pontos * 100), width - 75, 22);
  text("FASE: " + faseAtual, width - 75, 44);

  // Botão Pause
  fill(0, 0, 0, 150);
  stroke(255);
  strokeWeight(2);
  rect(width - 60, 20, 40, 40, 8);
  fill(255);
  noStroke();
  rect(width - 47, 30, 5, 20);
  rect(width - 37, 30, 5, 20);

  // Botões visuais na parte inferior (Esquerda, Direita e Pular)
  fill(0, 0, 0, 130);
  stroke(255, 255, 255, 180);
  strokeWeight(2);
  rect(25, height - 70, 55, 50, 10);
  rect(90, height - 70, 55, 50, 10);
  rect(width - 80, height - 70, 55, 50, 10);

  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(24);
  text("←", 52, height - 45);
  text("→", 117, height - 45);
  text("↑", width - 52, height - 45);
  pop();
}

function desenharJogo() {
  background(220);

  if (keyIsDown(LEFT_ARROW)) {
    personagem.olharParaEsquerda();
    personagem.correr();

    if (personagem.x > 0 && personagem.x <= centroTela) {
      personagem.x -= velocidade;
    } else if (cenarioX < 0 && personagem.x <= centroTela) {
      cenarioX += velocidade;

      if (cenarioX > 0) cenarioX = 0;

      for (let p of estaFase.plataformas) {
        p.moverDireita();
      }

      for (let item of estaFase.itens) {
        item.moverDireita();
      }

      porta.x += velocidade;
      onca.x += velocidade;

    } else if (personagem.x > 0) {
      personagem.x -= velocidade;
    }

  } else if (keyIsDown(RIGHT_ARROW)) {
    personagem.olharParaDireita();
    personagem.correr();

    if (personagem.x < centroTela && cenarioX === 0) {
      personagem.x += velocidade;
    } else if (cenarioX > width - larguraCenario) {
      cenarioX -= velocidade;

      if (cenarioX < width - larguraCenario) {
        cenarioX = width - larguraCenario;
      }

      for (let p of estaFase.plataformas) {
        p.moverEsquerda();
      }

      for (let item of estaFase.itens) {
        item.moverEsquerda();
      }

      porta.x -= velocidade;
      onca.x -= velocidade;

    } else {
      personagem.x += velocidade;
    }

  } else {
    personagem.parar();
  }

  if (cenarioX > 0) cenarioX = 0;

  if (cenarioX < width - larguraCenario) {
    cenarioX = width - larguraCenario;
  }

  image(
    imgCenario["fase" + faseAtual],
    cenarioX, 0, larguraCenario, height
  );

  personagem.aplicarGravidade();

  if (personagem.y > height) {
    executando = false;

    if (!gameOverTocado) {
      somGameOver.play();
      gameOverTocado = true;
    }
  }

  for (let i = 0; i < estaFase.itens.length; i++) {
    if (personagem.checarColisao(estaFase.itens[i])) {
      estaFase.itens.splice(i, 1);
      pontos++;
      i--;
    }
  }

  for (let plataforma of estaFase.plataformas) {
    if (personagem.checarColisao(plataforma) === 1) {
      personagem.pisarNoChao(plataforma);
    } else if (personagem.checarColisao(plataforma) === 2) {
      personagem.baterCabeca(plataforma);
    }
  }

  for (let p of estaFase.plataformas) {
    p.desenhar();
  }

  for (let item of estaFase.itens) {
    item.desenhar();
  }

  porta.desenhar();
  onca.desenhar();
  personagem.desenhar();
  desenharPontuacao();
}

function keyPressed() {
  if (keyCode === UP_ARROW || key === " ") {
    if (porta.verificarColisao(personagem)) {
      print("esta colidindo");
    } else {
      personagem.pular();
    }
  }
}
