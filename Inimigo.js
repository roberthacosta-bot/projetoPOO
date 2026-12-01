class Inimigo {
  constructor(x, y, largura, altura, animacao, distanciaPatrulha = 150, velocidade = 2) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.animacao = animacao;

    this.velocidade = velocidade;
    this.direcao = -1;
    this.distanciaPatrulha = distanciaPatrulha;
    this.deslocamento = 0;
  }

  atualizar() {
    this.animacao.avancarFrame();

    this.x += this.velocidade * this.direcao;
    this.deslocamento += this.velocidade * this.direcao;

    if (this.deslocamento <= -this.distanciaPatrulha) {
      this.direcao = 1;
    } else if (this.deslocamento >= 0) {
      this.direcao = -1;
    }
  }

  desenhar() {
    if (this.direcao === -1) {
      this.animacao.desenhar(this.x, this.y, this.largura, this.altura);
    } else {
      this.animacao.desenhar(this.x, this.y, this.largura, this.altura);
    }
  }

  moverEsquerda() {
    this.x -= velocidade;
  }

  moverDireita() {
    this.x += velocidade;
  }

  checarColisao(personagem) {
    return (
      this.x < personagem.x + personagem.largura &&
      this.x + this.largura > personagem.x &&
      this.y < personagem.y + personagem.altura &&
      this.y + this.altura > personagem.y
    );
  }
}