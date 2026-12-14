class Porta { //inicializa a criação da porta
  constructor(x, y, largura, altura, imagem) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.imagem = imagem;
  }

  desenhar() { // Método responsável por desenhar a porta na tela.
    image(
      this.imagem,
      this.x + cenarioX,    // this.x + cenarioX: posição horizontal da porta na tela.

      this.y,
      this.largura,
      this.altura
    );
  }

  verificarColisao(personagem) { // Verifica se o personagem está encostando na porta.personagem como parâmetro.
    const portaTelaX = this.x + cenarioX; // Calcula a posição horizontal da porta na tela.
    return (
      personagem.x + personagem.largura > portaTelaX &&
      // Verifica se o lado direito do personagem ultrapassou o lado esquerdo da porta.
      personagem.x < portaTelaX + this.largura &&
      // Verifica se o lado esquerdo do personagem está antes do lado direito da porta.
      personagem.y + personagem.altura > this.y &&
      // Verifica se a parte inferior do personagem ultrapassou a parte superior da porta.
      personagem.y < this.y + this.altura
      // Verifica se a parte superior do personagem está antes da parte inferior da porta.
    );
    // Se todas as condições forem verdadeiras retorna true (existe colisão).
    // Se alguma for falsa, retorna false (não existe colisão).
  }
}
