let img, imgCapa, jogoConcluido = false, videoVitoria, telaInicial = true, canvasJogo, imgGameOver;
let imgCenario, cenarioX = 0, alturaCenario, larguraCenario = 2146;
let x, y, vx, vy, g, largura;
let personagem, onca, sucuri, tamandua, tatu, escorpiao, taturana, jacare;
let plataformas = [], imgPlataformas, imgPersonagem;
let font, font2, somPulo, somGameOver, gameOverTocado = false;
let executando = true, invencivel = false;
let itens = [], imgPocao;
let pontos = 0, tempoDano = 0, velocidade = 5, centroTela = 400;
let animacoes, mapeamento;
let imgPorta, porta, portaX, portaY;
let fases = {}, faseAtual = 1, fase1, faseR, estaFase;

async function setup() {
  canvasJogo = createCanvas(800, 600);

  font = await loadFont("assets/Silkscreen-Regular.ttf");
  font2 = await loadFont("assets/Rationale-Regular.ttf");

  imgCapa = await loadImage("assets/BioARA.png");
  imgGameOver = await loadImage("assets/gameover.png");
  videoVitoria = createVideo("assets/vitoria.mp4");
  videoVitoria.size(800, 600);
  videoVitoria.volume(1);
  videoVitoria.hide();
  let posicaoCanvas = canvasJogo.position();
  videoVitoria.position(posicaoCanvas.x, posicaoCanvas.y);
  videoVitoria.style("object-fit", "fill");  
  img = await loadImage("personagens/flora.png");
  imgPocao = await loadImage("itens/pocao.png");
  imgPorta = await loadImage("itens/porta.png");
  somPulo = await loadSound("assets/pulo.mp3")
  somGameOver = await loadSound("assets/gameover.mp3")
  
  fase1 = await loadJSON("fases/fase1.json");
  fases[1] = fase1;
  fases[2] = await loadJSON("fases/fase2.json");
  fases[3] = await loadJSON("fases/fase3.json");
  fases[4] = await loadJSON("fases/fase4.json");
  fases[5] = await loadJSON("fases/fase5.json");

  imgCenario = {
    fase1: await loadImage("fases/fase1.png"),
    fase2: await loadImage("fases/fase2.png"),
    fase3: await loadImage("fases/fase3.png"),
    fase4: await loadImage("fases/fase4.png"),
    fase5: await loadImage("fases/fase5.png"),
  };

  imgPlataformas = {
    P1:await loadImage("itens/plataforma1.png"),
    P2:await loadImage("itens/plataforma2.png"),
    P3:await loadImage("itens/plataforma3.png"),
    P4:await loadImage("itens/plataforma4.png"),
    P5:await loadImage("itens/plataforma5.png"),
    P6:await loadImage("itens/plataforma6.png"),
    P7:await loadImage("itens/plataforma7.png"),
    P8:await loadImage("itens/plataforma8.png"),
    P9:await loadImage("itens/plataforma9.png"),
    P10:await loadImage("itens/plataforma10.png"),
    P11:await loadImage("itens/plataforma11.png"),
    P12:await loadImage("itens/plataforma12.png"),
    P13:await loadImage("itens/plataforma13.png"),
    P14:await loadImage("itens/plataforma14.png"), 
    P15:await loadImage("itens/plataforma15.png"),
    P16:await loadImage("itens/plataforma16.png"),
    P17:await loadImage("itens/plataforma17.png"),
    P18:await loadImage("itens/plataforma18.png"),
    P19:await loadImage("itens/plataforma19.png"),
    P20:await loadImage("itens/plataforma20.png"),
    P21:await loadImage("itens/plataforma21.png"),
    P22:await loadImage("itens/plataforma22.png"),
    P23:await loadImage("itens/plataforma23.png"),
    P24:await loadImage("itens/plataforma24.png"),
    P25:await loadImage("itens/plataforma25.png"),
    P26:await loadImage("itens/plataforma26.png"),
    P27:await loadImage("itens/plataforma27.png"),
    P28:await loadImage("itens/plataforma28.png"),
    P29:await loadImage("itens/plataforma29.png"),
    P30:await loadImage("itens/plataforma30.png"),
    P31:await loadImage("itens/plataforma31.png"),
    P32:await loadImage("itens/plataforma32.png"),
    P33:await loadImage("itens/plataforma33.png"),
    P34:await loadImage("itens/plataforma34.png"),
    P35:await loadImage("itens/plataforma35.png"),
    P36:await loadImage("itens/plataforma36.png"),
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
        { x: 11, y: 168 },
        { x: 286, y: 168 },
        { x: 545, y: 177 },
        { x: 784, y: 175 },
        { x: 1042, y: 177 },
        { x: 1308, y: 177 },
      ],
      frameWidth: 256,
      frameHeight: 143,
    },

    tamandua: {
      frames: [
        { x: 16, y: 275 },
        { x: 404, y: 280 },
        { x: 755, y: 277 },
        { x: 1109, y: 280 },
        { x: 1468, y: 280 },
        { x: 1830 , y: 280 },
      ],
      frameWidth: 343,
      frameHeight: 162,
    },

   tatu: {
      frames: [
        { x: 13, y: 315 },
        { x: 378, y: 315 },
        { x: 756, y: 315 },
        { x: 1122, y: 315 },
        { x: 1500, y: 315 },
        { x: 1874, y: 315 },
      ],
      frameWidth: 286,
      frameHeight: 112,
    },

    escorpiao: {
      frames: [
        { x: 20, y: 59 },
        { x: 309, y: 62 },
        { x: 562, y: 62 },
        { x: 828, y: 55 },
        { x: 1087, y: 62 },
        { x: 1355, y: 70 },
      ],
      frameWidth: 240,
      frameHeight: 200,
    },

    taturana: { 
      frames: [
        { x: 17, y: 76 },
        { x: 287, y: 63 },
        { x: 552, y: 55 },
        { x: 819, y: 33 },
        { x: 1068, y: 58 },
        { x: 1331, y: 45 },
      ],
      frameWidth: 244,
      frameHeight: 134,
    },

    sucuri: {
      frames: [
        { x: 13, y: 209},
        { x: 282, y: 209},
        { x: 556, y: 217 },
        { x: 810, y: 209 },
        { x: 1074, y: 211 },
        { x: 1334, y: 215 },
      ],
      frameWidth: 253,
      frameHeight: 101,
    },

    jacare: { 
      frames: [
        { x: 5, y: 86},
        { x: 271, y: 76 },
        { x: 535, y: 73},
        { x: 799, y: 76 },
        { x: 1061, y: 73 },
        { x: 1328, y: 81 },
      ],
      frameWidth: 264,
      frameHeight: 104,
    },
  };

  imgPersonagem = {
    run: await loadImage("personagens/run.png"),
    jump: await loadImage("personagens/jump.png"),
    idle: await loadImage("personagens/idle.png"),
    onca: await loadImage("personagens/onca.png"),
    sucuri: await loadImage("personagens/sucuri.png"),
    tamandua: await loadImage("personagens/tamandua.png"),
    tatu: await loadImage("personagens/tatu.png"),
    escorpiao: await loadImage("personagens/escorpiao.png"),
    taturana: await loadImage("personagens/taturana.png"),
    jacare: await loadImage("personagens/jacare.png"),
  };

  animacoes = {
    run: new Animacao(mapeamento.run, imgPersonagem.run),
    jump: new Animacao(mapeamento.jump, imgPersonagem.jump),
    idle: new Animacao(mapeamento.idle, imgPersonagem.idle),
    onca: new Animacao(mapeamento.onca, imgPersonagem.onca),
    sucuri: new Animacao(mapeamento.sucuri, imgPersonagem.sucuri),
    tamandua: new Animacao(mapeamento.tamandua, imgPersonagem.tamandua),
    tatu: new Animacao(mapeamento.tatu, imgPersonagem.tatu),
    escorpiao: new Animacao(mapeamento.escorpiao, imgPersonagem.escorpiao),
    taturana: new Animacao(mapeamento.taturana, imgPersonagem.taturana),
    jacare: new Animacao(mapeamento.jacare, imgPersonagem.jacare),
  };

  porta = new Porta(1665, 155, 130, 200, imgPorta);

  personagem = new Personagem(0, 0, 46 * 2, 68 * 2, animacoes);

  estaFase = montarFase(imgCenario.fase1, fase1);
}

function montarFase(cenario, jsonFase) {
  let objFase1 = new Fase(cenario);

  for (let p of jsonFase.plataformas) {
    objFase1.plataformas.push(
      new Plataforma(p.x, p.y, p.largura, p.diferenca ? p.diferenca : 0, p.movimento ? p.movimento : 0, p.n ? p.n : 0, imgPlataformas[p.tipo], p.tipo));
  }

  for (let i of jsonFase.itens) {
    objFase1.itens.push(
      new Item(i.x, i.y, i.largura, i.altura, imgPocao)
    );
  }

  for (let i of jsonFase.inimigos) {
    objFase1.inimigos.push(
      new Inimigo(i.x, i.y, i.largura, i.altura, animacoes[i.tipo], i.distanciaPatrulha, i.velocidade));
  }

  return objFase1;
}

function mudarFase() {
  if (faseAtual < 5) {
    faseAtual++;
    cenarioX = 0;

    let cenario = imgCenario["fase" + faseAtual];
    larguraCenario = cenario.width * (height / cenario.height);
    estaFase = montarFase(cenario, fases[faseAtual]);
    personagem.x = 50;
    personagem.y = height - 40 - (68 * 2);
    personagem.vx = 0;
    personagem.vy = 0;
    personagem.noChao = false;
    porta = new Porta(1665, 155, 130, 200, imgPorta);

    } else {
  jogoConcluido = true;
  userStartAudio();
  videoVitoria.show();
  videoVitoria.volume(1);
  videoVitoria.time(0);
  videoVitoria.play();
  }
}

function draw() {
  if (telaInicial) {
    image(imgCapa, 0, 0, width, height);
    return;
  }
  if (jogoConcluido) {
    return;
  }
  if (executando) {
    desenharJogo();
  } else {
    desenharGameOver();
  }
}

function desenharGameOver() {
  image(imgGameOver, 0, 0, width, height);
} 

function desenharVitoria() {
  gifVitoria.show();
}

function desenharPontuacao() {
  fill("#ffffff83");
  noStroke();
  rect(40, 40, 150, 60);

  image(imgPocao, 50, 50);

  fill("black");
  textSize(30);
  text("x " + pontos, 95, 80);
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

      for (let inimigo of estaFase.inimigos) {
        inimigo.moverDireita();
      }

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

      for (let inimigo of estaFase.inimigos) {
        inimigo.moverEsquerda();
      }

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

  if(!gameOverTocado){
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

  for (let item of estaFase.itens) {
    item.desenhar();
  }

  for (let plataforma of estaFase.plataformas) {
  plataforma.atualizar();
  if ((faseAtual === 1 && plataforma.tipo === "P5") || (faseAtual === 3 && plataforma.tipo === "P18")) {
  
    let encostou = (
      plataforma.x < personagem.x + personagem.largura &&
      plataforma.x + plataforma.largura > personagem.x &&
      plataforma.y < personagem.y + personagem.altura &&
      plataforma.y + plataforma.altura > personagem.y
    );

    if (encostou) {
      executando = false;
      if (!gameOverTocado) {
        somGameOver.play();
        gameOverTocado = true;
      }
      break;
    }
  }

  let colisao = personagem.checarColisao(plataforma);
  if (colisao === 1) {
    personagem.pisarNoChao(plataforma);
  } else if (colisao === 2) {
    personagem.baterCabeca(plataforma);
  }
}

  for (let inimigo of estaFase.inimigos) {
    inimigo.atualizar();
    inimigo.desenhar();

    if (inimigo.checarColisao(personagem) && !invencivel) {
      if (pontos > 0) {
        pontos--;
        invencivel = true;
        tempoDano = millis();
      } else {
        executando = false;
        if (!gameOverTocado) {
          somGameOver.play();
          gameOverTocado = true;
        }
      }
    }
  }

  if (invencivel && millis() - tempoDano > 2500) {
    invencivel = false;
  }
  
  porta.desenhar();

  personagem.desenhar();

  for (let p of estaFase.plataformas) {
    p.desenhar();
  }

  desenharPontuacao();

  if (porta && porta.verificarColisao(personagem)) {
    push();
    textFont(font2);
    textSize(22);
    textAlign(CENTER, CENTER);

    fill(0, 0, 0, 180);
    noStroke();
    rectMode(CENTER);
    rect(width / 2, height - 60, 620, 55, 10);

    fill(255);
    text("Pressione ESPAÇO para passar de fase", width / 2, height - 60);
    pop();
    }
  }

function keyPressed() {
  if (telaInicial) {
    if (key === " ") {
      telaInicial = false;
    }
    return;
  }
  if (jogoConcluido) {
    return;
  }
  if (key === " ") {
    if (porta.verificarColisao(personagem)) {
      mudarFase();
    } else {
      personagem.pular();
    }
  } else if (keyCode === UP_ARROW) {
    personagem.pular();
  }
}