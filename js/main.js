// Portfólio de Gabriel Villa Dias: JavaScript do site
// Carregado no fim do <body>, depois do JS do Bootstrap.
//
// Aqui tem: validação do formulário, mensagem de agradecimento,
// contador do textarea, botão de voltar ao topo e troca de tema.
// Antes de mexer em cada elemento eu confiro se ele existe, para
// não dar erro no Console se eu tirar algo do HTML.


// ---------- Formulário de contato ----------
const form = document.querySelector("#form-contato");

if (form) {
  const campoNome = form.querySelector("#nome");
  const campoEmail = form.querySelector("#email");
  const campoMensagem = form.querySelector("#mensagem");
  const caixaEnvio = document.querySelector("#mensagem-envio");

  // O assunto é opcional, então fica de fora
  const camposObrigatorios = [campoNome, campoEmail, campoMensagem];

  // Devolve o texto do erro, ou "" se estiver tudo certo.
  // O trim() é para não aceitar um campo só com espaços.
  function validarCampo(campo) {
    const valor = campo.value.trim();

    if (campo === campoNome && valor === "") {
      return "Digite o seu nome.";
    }

    if (campo === campoEmail) {
      if (valor === "") {
        return "Digite o seu e-mail.";
      }
      // com novalidate o navegador não mostra aviso nenhum,
      // mas o checkValidity() continua conferindo o type="email"
      if (!campo.checkValidity()) {
        return "Digite um e-mail válido, por exemplo nome@dominio.com.";
      }
    }

    if (campo === campoMensagem && valor === "") {
      return "Escreva a sua mensagem.";
    }

    return "";
  }

  // A div .invalid-feedback fica logo depois de cada campo no HTML.
  // O Bootstrap só mostra ela quando o campo tem a classe is-invalid.
  function mostrarErro(campo, texto) {
    const aviso = campo.parentElement.querySelector(".invalid-feedback");

    if (texto) {
      campo.classList.add("is-invalid");
      campo.setAttribute("aria-invalid", "true");
      aviso.textContent = texto;
    } else {
      campo.classList.remove("is-invalid");
      campo.removeAttribute("aria-invalid");
      aviso.textContent = "";
    }
  }

  // Se o campo já estava com erro, revalida enquanto digita para o aviso sumir
  camposObrigatorios.forEach((campo) => {
    campo.addEventListener("input", () => {
      if (campo.classList.contains("is-invalid")) {
        mostrarErro(campo, validarCampo(campo));
      }
    });
  });

  form.addEventListener("submit", (e) => {
    // não tem servidor, então cancelo o envio normal e resolvo aqui
    e.preventDefault();
    caixaEnvio.classList.add("d-none");

    let primeiroComErro = null;

    // valida todos de uma vez para os erros aparecerem juntos
    camposObrigatorios.forEach((campo) => {
      const erro = validarCampo(campo);
      mostrarErro(campo, erro);
      if (erro && !primeiroComErro) {
        primeiroComErro = campo;
      }
    });

    if (primeiroComErro) {
      primeiroComErro.focus();
      return;
    }

    const nome = campoNome.value.trim();
    caixaEnvio.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada.`;
    caixaEnvio.classList.remove("d-none");
    caixaEnvio.focus();

    form.reset();
    camposObrigatorios.forEach((campo) => mostrarErro(campo, ""));
    atualizarContador();
  });
}


// ---------- Contador de caracteres ----------
const textarea = document.querySelector("#mensagem");
const contador = document.querySelector("#contador-mensagem");

function atualizarContador() {
  // o limite vem do maxlength do HTML (500)
  contador.textContent = `${textarea.value.length}/${textarea.maxLength} caracteres`;
}

if (textarea && contador) {
  // "input" pega até colar com o mouse, o keyup não pega
  textarea.addEventListener("input", atualizarContador);
  atualizarContador();
}


// ---------- Voltar ao topo ----------
const botaoTopo = document.querySelector("#voltar-ao-topo");

if (botaoTopo) {
  window.addEventListener("scroll", () => {
    botaoTopo.classList.toggle("visivel", window.scrollY > 400);
  });

  botaoTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


// ---------- Tema escuro e claro ----------
const botaoTema = document.querySelector("#botao-tema");

if (botaoTema) {
  const raiz = document.documentElement;

  function aplicarTema(tema) {
    raiz.setAttribute("data-bs-theme", tema);
    const claro = tema === "light";
    botaoTema.textContent = claro ? "Tema escuro" : "Tema claro";
    botaoTema.setAttribute("aria-pressed", String(claro));
  }

  // O localStorage pode estar bloqueado (aba anônima, por exemplo), por isso o try
  let temaSalvo = null;
  try {
    temaSalvo = localStorage.getItem("tema-portfolio");
  } catch {
    temaSalvo = null;
  }

  // começa no escuro, a não ser que a pessoa tenha escolhido o claro antes
  aplicarTema(temaSalvo === "light" ? "light" : "dark");

  botaoTema.addEventListener("click", () => {
    const novoTema = raiz.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    aplicarTema(novoTema);

    try {
      localStorage.setItem("tema-portfolio", novoTema);
    } catch {
      // sem armazenamento, só não lembra da escolha
    }
  });
}
