class Item { //Cria os itens
  constructor(x, y, largura, altura, img) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.img = img;
    this.img.resize(this.largura, 0);// Redimensiona usando a largura como base,mantendo as proporcoes
    this.altura = img.height; // Reajusta a altura para ficar proporcional
  }

  desenhar() { //desenha os itens no jogo
    image(this.img, this.x, this.y);
  }

  moverDireita() { // Move o item 5 pixels para a direita.
    this.x += 5;
  }

  moverEsquerda() { //Move 5 pixels para a esquerda
    this.x -= 5;
  }
}
