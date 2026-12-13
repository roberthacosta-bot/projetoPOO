class Plataforma {
  constructor(x, y, largura, diferenca, movimento, n, img, tipo) {
    this.x = x;
    this.xInicial = x;
    this.y = y;
    this.largura = largura * n;
    this.larguraImg = largura;
    this.diferenca = diferenca;
    this.movimento = movimento;
    this.velocidade = 0.5;
    this.n = n;
    this.img = img;
    this.tipo = tipo;
    this.img.resize(largura, 0);
    this.altura = this.img.height;
    this.cor = "#FFFFFF";
  }

  atualizar() {
    if (this.movimento > 0) {
      this.x += this.velocidade;

      if (this.x > this.xInicial + this.movimento || this.x < this.xInicial) {
        this.velocidade *= -1;
      }
    }
  }

  moverDireita() {
    this.x += 5;
    this.xInicial += 5;
  }

  moverEsquerda() {
    this.x -= 5;
    this.xInicial -= 5;
  }

  setCor(novaCor) {
    this.cor = novaCor;
  }

  desenhar() {
    fill(this.cor);
    for (let i = 0; i < this.n; i++) {
      image(this.img, this.x + i * this.larguraImg, this.y);
    }
  }
}