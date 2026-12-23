// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('aberto');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('aberto');
    });
  });
}

// Filtro de áreas de atuação
const botoesFiltro = document.querySelectorAll('#filtrosAtuacao .filtro-btn');
const cardsServico = document.querySelectorAll('#listaServicos .servico-card');

botoesFiltro.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesFiltro.forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');

    const areaSelecionada = botao.dataset.area;

    cardsServico.forEach((card) => {
      const corresponde = areaSelecionada === 'todos' || card.dataset.area === areaSelecionada;
      card.style.display = corresponde ? '' : 'none';
    });
  });
});

// Envio do formulário para WhatsApp
const formConsultoria = document.getElementById('formConsultoria');

if (formConsultoria) {
  formConsultoria.addEventListener('submit', (e) => {
    e.preventDefault();

    const nomeInput = document.getElementById('nomeContato');
    const tipoSelect = document.getElementById('tipoServico');
    const resumoInput = document.getElementById('mensagemDemanda');

    const nome = nomeInput ? nomeInput.value.trim() : '';
    const tipo = tipoSelect ? tipoSelect.value : 'Atendimento';
    const resumo = resumoInput ? resumoInput.value.trim() : '';

    if (!nome) {
      nomeInput?.focus();
      return;
    }

   let mensagem = `Olá! Meu nome é ${nome}. Tenho interesse em: ${tipo}.`;
    if (resumo) {
      mensagem += `\nDetalhes: ${resumo}`;
    }

    const telefone = '7791673783'; // Substitua pelo número real
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

// FAQ Acordeão
const perguntasFaq = document.querySelectorAll('.faq-pergunta');

perguntasFaq.forEach((btn) => {
  btn.addEventListener('click', () => {
    const itemAtual = btn.closest('.faq-item');
    if (!itemAtual) return;

    const estaAtivo = itemAtual.classList.contains('ativo');

    document.querySelectorAll('.faq-item').forEach((item) => {
      item.classList.remove('ativo');
      const icone = item.querySelector('.faq-icone');
      if (icone) icone.textContent = '+';
    });

    if (!estaAtivo) {
      itemAtual.classList.add('ativo');
      const iconeAtual = itemAtual.querySelector('.faq-icone');
      if (iconeAtual) iconeAtual.textContent = '−';
    }
  });
});
