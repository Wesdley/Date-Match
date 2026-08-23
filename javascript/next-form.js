// Criar uma forma de mover entre os Forms do HTML

function next(botaoAtual) {
  // 1. Acha o formulário atual onde o botão foi clicado
  const formAtual = botaoAtual.closest('.question');
  
  // 2. Encontra o próximo formulário irmão
  const proximoForm = formAtual.nextElementSibling;

  // 3. Se existir um próximo formulário, faz a troca de classes
  if (proximoForm && proximoForm.classList.contains('question')) {
    formAtual.classList.remove('ativo');   // Esconde o atual
    proximoForm.classList.add('ativo');    // Mostra o próximo
  }
}
