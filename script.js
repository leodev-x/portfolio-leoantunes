// ================================================
// PORTFÓLIO - LEONARDO ROGÉRIO DA SILVA ANTUNES
// Arquivo: script.js
// Disciplina: Fundamentos da Programação Web - UNINTER
// ================================================


// ------------------------------------------------
// 1. MENU RESPONSIVO (HAMBÚRGUER)
// Mostra/esconde o menu em dispositivos móveis
// ------------------------------------------------

var menuToggle = document.getElementById('menuToggle');
var navLinks   = document.getElementById('navLinks');

// Ao clicar no ícone ☰, adiciona ou remove a classe 'aberto' no menu
menuToggle.addEventListener('click', function () {
  navLinks.classList.toggle('aberto');
});

// Fecha o menu ao clicar em qualquer link (melhora experiência mobile)
var todosLinks = navLinks.querySelectorAll('a');
todosLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('aberto');
  });
});


// ------------------------------------------------
// 2. ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
// Adiciona ou remove a classe .tema-escuro no body
// As cores mudam pelas variáveis CSS definidas no style.css
// ------------------------------------------------

var temaBtn = document.getElementById('temaBtn');

temaBtn.addEventListener('click', function () {
  var temaEscuroAtivo = document.body.classList.contains('tema-escuro');

  if (temaEscuroAtivo) {
    // Remove tema escuro → volta ao claro
    document.body.classList.remove('tema-escuro');
    temaBtn.textContent = '🌙 Tema Escuro';
  } else {
    // Ativa o tema escuro
    document.body.classList.add('tema-escuro');
    temaBtn.textContent = '☀️ Tema Claro';
  }
});


// ------------------------------------------------
// 3. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// Verifica os campos antes de simular o envio
// ------------------------------------------------

var formContato     = document.getElementById('formContato');
var mensagemSucesso = document.getElementById('mensagemSucesso');

// Campos de entrada
var campoNome     = document.getElementById('nome');
var campoEmail    = document.getElementById('email');
var campoMensagem = document.getElementById('mensagem');

// Spans onde os erros serão exibidos
var erroNome     = document.getElementById('erroNome');
var erroEmail    = document.getElementById('erroEmail');
var erroMensagem = document.getElementById('erroMensagem');


// Função: verifica se o e-mail tem formato válido usando expressão regular
function emailValido(email) {
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Função: limpa o erro visual de um campo
function limparErro(campo, spanErro) {
  campo.classList.remove('invalido');
  spanErro.textContent = '';
}

// Função: exibe um erro visual em um campo
function mostrarErro(campo, spanErro, mensagem) {
  campo.classList.add('invalido');
  spanErro.textContent = mensagem;
}


// Evento de envio do formulário
formContato.addEventListener('submit', function (evento) {
  // Impede o recarregamento da página (comportamento padrão do form)
  evento.preventDefault();

  // Lê os valores dos campos (trim remove espaços desnecessários)
  var valorNome     = campoNome.value.trim();
  var valorEmail    = campoEmail.value.trim();
  var valorMensagem = campoMensagem.value.trim();

  // Flag de controle: começa como verdadeiro e muda se houver erro
  var valido = true;

  // --- Validação: Nome ---
  limparErro(campoNome, erroNome);
  if (valorNome === '') {
    mostrarErro(campoNome, erroNome, 'Por favor, informe seu nome.');
    valido = false;
  } else if (valorNome.length < 3) {
    mostrarErro(campoNome, erroNome, 'O nome deve ter pelo menos 3 caracteres.');
    valido = false;
  }

  // --- Validação: E-mail ---
  limparErro(campoEmail, erroEmail);
  if (valorEmail === '') {
    mostrarErro(campoEmail, erroEmail, 'Por favor, informe seu e-mail.');
    valido = false;
  } else if (!emailValido(valorEmail)) {
    mostrarErro(campoEmail, erroEmail, 'Informe um e-mail válido. Ex: usuario@dominio.com');
    valido = false;
  }

  // --- Validação: Mensagem ---
  limparErro(campoMensagem, erroMensagem);
  if (valorMensagem === '') {
    mostrarErro(campoMensagem, erroMensagem, 'Por favor, escreva sua mensagem.');
    valido = false;
  } else if (valorMensagem.length < 10) {
    mostrarErro(campoMensagem, erroMensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
    valido = false;
  }

  // --- Se todos os campos estiverem válidos: simula o envio ---
  if (valido) {
    // Limpa os campos do formulário
    campoNome.value     = '';
    campoEmail.value    = '';
    campoMensagem.value = '';

    // Exibe a mensagem de sucesso
    mensagemSucesso.style.display = 'block';

    // Rola suavemente até a mensagem de sucesso
    mensagemSucesso.scrollIntoView({ behavior: 'smooth' });

    // Oculta a mensagem automaticamente após 5 segundos
    setTimeout(function () {
      mensagemSucesso.style.display = 'none';
    }, 5000);
  }
});


// ------------------------------------------------
// 4. LIMPA ERROS AO DIGITAR
// Remove o destaque de erro enquanto o usuário corrige o campo
// ------------------------------------------------

campoNome.addEventListener('input', function () {
  limparErro(campoNome, erroNome);
});

campoEmail.addEventListener('input', function () {
  limparErro(campoEmail, erroEmail);
});

campoMensagem.addEventListener('input', function () {
  limparErro(campoMensagem, erroMensagem);
});
