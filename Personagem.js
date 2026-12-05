
class Personagem {
  constructor(x, y, largura, altura, animacoes) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.largura = largura;
    this.altura = altura;
    this.noChao = false;
    this.olhandoDireita = true;
    this.animacoes = animacoes;
    this.animacao = this.animacoes.run;
  }

  olharParaDireita() {
    this.olhandoDireita = true;
  }

  olharParaEsquerda() {
    this.olhandoDireita = false;
  }

correr() {
  if (!this.noChao) {
    this.animacao = this.animacoes.jump;
    return;
  }

  this.animacoes.run.congelada = false;

  if (this.animacao !== this.animacoes.run) {
    this.animacao = this.animacoes.run;
    this.animacao.frameAtual = 0;
    this.animacao.ultimoTempo = millis();
  }
}

parar() {
  if (!this.noChao) {
    this.animacao = this.animacoes.jump;
    return;
  }

  if (this.animacao !== this.animacoes.idle) {
    this.animacao = this.animacoes.idle;
    this.animacao.frameAtual = 0;
    this.animacao.ultimoTempo = millis();
  }

  this.animacoes.idle.congelada = true;
}

  aplicarGravidade() {
    this.animacao.avancarFrame();

    const GRAVIDADE = 0.7;
    this.y = this.y + this.vy;
    this.vy = this.vy + GRAVIDADE;
  }

 pisarNoChao(plataforma) {
  this.y = plataforma.y - this.altura + plataforma.diferenca;
  this.vy = 0;
  this.noChao = true;
}

  baterCabeca(plataforma) {
    this.y = plataforma.y + plataforma.altura;
    this.vy = 0;
  }

pular() {
  if (this.noChao) {
    this.vy = -15;
    this.animacao = this.animacoes.jump;
    this.noChao = false;

    if (somPulo && typeof somPulo.play === "function") {
      userStartAudio();
      somPulo.play();
    }
  }
}

  desenhar() {
    /*this.animacao.desenhar(
      this.x,
      this.y,
      this.largura,
      this.altura
    );*/
  push();
  if (!this.olhandoDireita) {
    translate(this.x + this.largura, this.y);
    scale(-1, 1);
    this.animacao.desenhar(0, 0, this.largura, this.altura);
  } else {
    this.animacao.desenhar(
      this.x,
      this.y,
      this.largura,
      this.altura
    );
  }
  pop();
}

  checarColisao(outro) {
    let resultado = 0;
    const margem = 30;

    let colide =
      this.y + this.altura > outro.y &&
      this.y < outro.y + outro.altura &&
      this.x + margem < outro.x + outro.largura &&
      this.x + this.largura - margem > outro.x;

    if (colide) {
      let overlapLeft = this.x + this.largura - outro.x;
      let overlapRight = outro.x + outro.largura - this.x;
      let overlapTop = this.y + this.altura - outro.y;
      let overlapBottom = outro.y + outro.altura - this.y;

      let minOverlap = Math.min(
        overlapBottom,
        overlapLeft,
        overlapRight,
        overlapTop
      );

      if (minOverlap === overlapTop && this.vy > 0) {
        resultado = 1;
      } else if (minOverlap === overlapBottom && this.vy < 0) {
        resultado = 2;
      } else {
        resultado = 5;
      }
    }

    return resultado;
  }
}
