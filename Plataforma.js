
class Plataforma { //crie a classe plataforma
  constructor(x, y, largura, diferenca, movimento, n, img, tipo) {
    this.x = x; 
    this.xInicial = x; // Guarda a posição horizontal inicial.
    this.y = y; 
    this.largura = largura * n;
    this.larguraImg = largura; 
    this.diferenca = diferenca; // Diferença utilizada no posicionamento.
    this.movimento = movimento; // Distância que a plataforma pode percorrer.
    this.velocidade = 0.5; // Velocidade de movimentação.
    this.n = n; // Quantidade de imagens que formam a plataforma.
    this.img = img; // Imagem utilizada na plataforma.
    this.tipo = tipo; // Identifica o tipo da plataforma.
    this.img.resize(largura, 0); // Redimensiona a imagem mantendo sua proporção.
    this.altura = this.img.height; // Guarda a altura da imagem após o redimensionamento.
  }

  atualizar() { // Atualiza a movimentação da plataforma.
    if (this.movimento > 0) { // Verifica se a plataforma possui movimento.
      this.x += this.velocidade; // Altera sua posição horizontal.
      if (this.x > this.xInicial + this.movimento || this.x < this.xInicial) {
        this.velocidade *= -1; // Inverte a velocidade para mudar a direção do movimento.
      }
    }
  }

  moverDireita() { // Move a plataforma e sua posição inicial para a direita.
    this.x += 5;
    this.xInicial += 5;
  }

  moverEsquerda() { // Move a plataforma e sua posição inicial para a esquerda.
    this.x -= 5;
    this.xInicial -= 5;
  }

  desenhar() {
    fill(this.cor);
    for (let i = 0; i < this.n; i++) { // Repete a imagem conforme a quantidade definida em n.
      image(this.img, this.x + i * this.larguraImg, this.y); // Desenha cada parte da plataforma lado a lado.
    }
  }
}
