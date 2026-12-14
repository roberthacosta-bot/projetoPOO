
class Inimigo { // Cria a classe responsável pelos inimigos do jogo.
  constructor(x, y, largura, altura, animacao, distanciaPatrulha = 150, velocidade = 2) {
    this.x = x; // Posição horizontal do inimigo.
    this.y = y; // Posição vertical do inimigo.
    this.largura = largura; // Largura do inimigo.
    this.altura = altura; // Altura do inimigo.
    this.animacao = animacao; // Armazena sua animação.
    this.velocidade = velocidade; // Define a velocidade de movimentação.
    this.direcao = -1; // Define a direção inicial (esquerda).
    this.distanciaPatrulha = distanciaPatrulha; // Distância máxima da patrulha.
    this.deslocamento = 0; // Armazena o deslocamento realizado.
  }

  atualizar() { // Atualiza a animação e a movimentação do inimigo
    this.animacao.avancarFrame();// Avança os quadros da animação.
    this.x += this.velocidade * this.direcao;// Atualiza a posição horizontal conforme a velocidade e a direção.
    this.deslocamento += this.velocidade * this.direcao;// Registra o deslocamento realizado pelo inimigo.
    if (this.deslocamento <= -this.distanciaPatrulha) {
      this.direcao = 1; // Ao atingir o limite esquerdo, muda a direção para a direita.
    } else if (this.deslocamento >= 0) {
      this.direcao = -1; // Ao retornar à posição inicial, muda a direção para a esquerda.
    }
  }

  desenhar() { // Desenha o inimigo na tela.
    let olhandoDireita = this.direcao === 1;// Verifica se o inimigo está se move para a direita.
    this.animacao.desenhar(this.x, this.y, this.largura, this.altura, olhandoDireita);
    // Desenha o inimigo
  }

  moverEsquerda() { // Move o inimigo 5 unidades para a esquerda.
    this.x -= velocidade;
  }

  moverDireita() { // Move o inimigo 5 unidades para a direita.
  
    this.x += velocidade;
  }

  checarColisao(personagem) {// Verifica se o inimigo está colidindo com o personagem.
    return (
      this.x < personagem.x + personagem.largura && // Verifica a sobreposição horizontal pela esquerda.
      this.x + this.largura > personagem.x && // Verifica a sobreposição horizontal pela direita.
      this.y < personagem.y + personagem.altura && // Verifica a sobreposição vertical na parte superior.
      this.y + this.altura > personagem.y // Verifica a sobreposição vertical pela parte inferior.
    );
    // Retorna true se houver colisão e false caso contrário.
  }
}
