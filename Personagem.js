class Personagem { //Cria a classe personagem
  constructor(x, y, largura, altura, animacoes) {
    this.x = x;
    this.y = y;   
    this.vx = 0; // Velocidade horizontal.
    this.vy = 0; // Velocidade vertical.
    this.largura = largura; 
    this.altura = altura;
    this.noChao = false; // Indica se está apoiado em uma plataforma.
    this.olhandoDireita = true; // Define a direção para a qual está olhando.
    this.animacoes = animacoes; // Armazena as animações disponíveis.
    this.animacao = this.animacoes.run; // Define a animação inicial de corrida.
  }

  olharParaDireita() {
    this.olhandoDireita = true; // Faz o personagem olhar para a direita.
  }

  olharParaEsquerda() {
    this.olhandoDireita = false; // Faz o personagem olhar para a esquerda.
  }

  correr() { // Controla a animação de corrida.
    if (!this.noChao) {
      this.animacao = this.animacoes.jump;
      return; // Se estiver no ar, utiliza a animação de pulo e encerra o método.
    }

    this.animacoes.run.congelada = false;  // Descongela a animação de corrida.
    if (this.animacao !== this.animacoes.run) {  // Verifica se a animação atual é diferente da corrida.
      this.animacao = this.animacoes.run;
      this.animacao.frameAtual = 0;  // Reinicia a animação pelo primeiro quadro.
      this.animacao.ultimoTempo = millis(); // Registra o tempo atual para controlar a animação.
    }
  }

  parar() {  // Controla a animação quando o personagem está parado.
    if (!this.noChao) {
      this.animacao = this.animacoes.jump;
      return; // Se estiver no ar, mantém a animação de pulo.
    }

    if (this.animacao !== this.animacoes.idle) {  // Verifica se precisa trocar para a animação parado.
      this.animacao = this.animacoes.idle;
      this.animacao.frameAtual = 0;  // Reinicia a animação pelo primeiro quadro.
      this.animacao.ultimoTempo = millis(); // Registra o tempo atual da animação.
    }

    this.animacoes.idle.congelada = true;  // Congela a animação de parado.
  }

  aplicarGravidade(){ // Atualiza a animação e aplica a gravidade.
    this.animacao.avancarFrame();// Avança os quadros da animação atual.
    const GRAVIDADE = 0.7; // Define a intensidade da gravidade.
    this.y = this.y + this.vy; // Atualiza a posição vertical conforme a velocidade.
    this.vy = this.vy + GRAVIDADE; // Aumenta a velocidade vertical pela gravidade.
  }
  pisarNoChao(plataforma) {    // Posiciona o personagem sobre uma plataforma.
    this.y = plataforma.y - this.altura + plataforma.diferenca;// Ajusta a posição vertical para ficar em cima da plataforma.
    this.vy = 0;    // Zera a velocidade vertical.
    this.noChao = true;    // Indica que o personagem está no chão.
  }
  baterCabeca(plataforma) {    // Corrige a posição quando o personagem bate a cabeça na parte inferior de uma plataforma.
    this.y = plataforma.y + plataforma.altura;
    this.vy = 0;    // Posiciona abaixo da plataforma e interrompe a subida.
  }
  pular(){    // Controla o pulo do personagem.
    if (this.noChao) { // Só permite pular quando está no chão.
      this.vy = -15; // Define a velocidade inicial do pulo. O valor negativo faz o personagem subir.
      this.animacao = this.animacoes.jump;  
      this.noChao = false; // Indica que o personagem saiu do chão.
      if (somPulo && typeof somPulo.play === "function") { // Verifica se o som existe e se possui a função play().
        userStartAudio(); // Permite iniciar o áudio após a interação do usuário.
        somPulo.play(); // Reproduz o som do pulo.
      }
    }
  }
  desenhar() { // Desenha o personagem na tela.
    this.animacao.desenhar( this.x,  this.y, this.largura, this.altura, this.olhandoDireita
    ); // Envia posição, dimensões e direção para o método desenhar da animação atual.
  }
  checarColisao(outro) { // Verifica a colisão entre o personagem e outro objeto.
    let resultado = 0; // Inicializa o resultado da colisão.
    const margem = 30; // Define uma margem para diminuir a área horizontal considerada na colisão.
    let colide =
      this.y + this.altura > outro.y &&
      this.y < outro.y + outro.altura &&
      this.x + margem < outro.x + outro.largura &&
      this.x + this.largura - margem > outro.x;
    // Verifica se os retângulos dos objetos estão se sobrepondo.

    if (colide) { //Executa os cálculos somente se houver colisão.
      let overlapLeft = this.x + this.largura - outro.x;
      let overlapRight = outro.x + outro.largura - this.x;
      let overlapTop = this.y + this.altura - outro.y;
      let overlapBottom = outro.y + outro.altura - this.y;
      // Calcula a sobreposição entre as laterais dos objetos.
      let minOverlap = Math.min(
        overlapBottom,
        overlapLeft,
        overlapRight,
        overlapTop
      );  // Identifica a menor sobreposição entre os dois objetos.
      if (minOverlap === overlapTop && this.vy > 0) {
        resultado = 1;  // Colisão por cima: o personagem está caindo sobre o objeto.
      } else if (minOverlap === overlapBottom && this.vy < 0) {
        resultado = 2;  // Colisão por baixo: o personagem está subindo e bate no objeto.

      } else {
        resultado = 5; // Outro tipo de colisão, como pelas laterais.
      }
    }

    return resultado;
    // Devolve o código que representa o resultado da colisão.
  }
}

