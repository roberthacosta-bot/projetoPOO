
class Animacao { // Cria a classe rque controla e desenha as animações dos personagens e inimigos.
  constructor(mapeamento, sprites) {
    this.mapeamento = mapeamento; // Armazena as configurações dos quadros.
    this.sprites = sprites; // Armazena a imagem com os sprites.
    this.frameAtual = 0; // Define o primeiro quadro da animação.
    this.ultimoTempo = 0; // Guarda o tempo da última atualização.
    this.congelada = false; // Indica se a animação está congelada.
  }

  avancarFrame() { // Controla o avanço dos quadros da animação.
    if (this.congelada) return; // Se a animação estiver congelada, interrompe o método.
    let atual = millis(); // Obtém o tempo atual em milissegundos.
    if (atual - this.ultimoTempo >= 80) { // Verifica se passaram pelo menos 80 milissegundos.
      this.frameAtual =
        (this.frameAtual + 1) % this.mapeamento.frames.length;
// Avança para o próximo quadro. O operador % faz a animação voltar ao primeiro quadro quando chega ao último.

      this.ultimoTempo = atual;
      // Atualiza o momento da última mudança de quadro.
    }
  }

  desenhar(x, y, largura, altura, olhandoDireita = true) { // Desenha o quadro atual da animação na tela.
    let quadro = this.mapeamento.frames[this.frameAtual]; // Obtém as coordenadas do quadro atual na imagem de sprites.
    let escala = this.mapeamento.escala || 1; // Define o tamanho da animação. Sem escala é 1
    let larguraDesenho = largura * escala; // Calcula a largura final do desenho.
    let alturaDesenho = altura * escala; // Calcula a altura final do desenho.
    let xDesenho = x - (larguraDesenho - largura) / 2; // Ajusta a posição horizontal para centralizar o desenho.
    let yDesenho = y + altura - alturaDesenho; // Ajusta a posição vertical para alinhar a parte inferior.
    yDesenho += 5; // Adiciona 5 pixels de deslocamento vertical.
    if (olhandoDireita) { // Verifica se o personagem está olhando para a direita.
      image( this.sprites, xDesenho, yDesenho, larguraDesenho, alturaDesenho, quadro.x, quadro.y, this.mapeamento.frameWidth, this.mapeamento.frameHeight);
      // Desenha o quadro correspondente diretamente na tela.

    } else { // Executa quando o personagem está olhando para a esquerda.
      push(); // Salva as configurações atuais de transformação.
      translate(xDesenho + larguraDesenho, yDesenho); // Desloca a origem do desenho para permitir o espelhamento.
      scale(-1, 1); // Inverte horizontalmente a imagem.
      image(this.sprites, 0, 0, larguraDesenho, alturaDesenho, quadro.x, quadro.y, this.mapeamento.frameWidth, this.mapeamento.frameHeight);
      // Desenha o quadro atual espelhado.

      pop(); // Restaura as configurações anteriores.
    }
  }
}
