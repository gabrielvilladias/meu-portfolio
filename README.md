# Portfólio de Gabriel Villa Dias

Projeto final da disciplina Desenvolvimento Front-End I (TADS, IFES).

## Sobre

- **Tema:** portfólio pessoal de Gabriel Villa Dias, técnico pedagógico no Cefope (Centro de Formação dos Profissionais da Educação do Espírito Santo), com foco em dados, automações e desenvolvimento de sistemas para a educação.
- **Público:** recrutadores, colegas de profissão e pessoas que queiram conhecer o trabalho e entrar em contato.
- **Objetivo:** apresentar habilidades, projetos e trajetória em uma página única, com um formulário de contato.

## Planejamento

**Esboço:** ![Esboço do layout](docs/esboco.jpg)

**Paleta de cores (tema escuro, padrão):**

| Função | Cor |
| --- | --- |
| Destaque | `#5B9DFF` (azul) |
| Apoio | `#8D9AA8` (cinza azulado) |
| Fundo | `#12171D` (grafite) |
| Texto | `#D6DDE5` (cinza claro) |

Há também um tema claro (fundo `#EEF2F6`, texto `#1A212A`, destaque `#1A52A8`), acionado por botão no menu.

**Tipografia (Google Fonts):**

- Títulos: Fraunces
- Textos: IBM Plex Sans
- Rótulos, datas e tags: IBM Plex Mono

**Caminho visual:** Bootstrap 5 (via CDN), para aproveitar grid, navbar e formulário prontos e concentrar o esforço no CSS próprio e no JavaScript.

## Tecnologias

- HTML5 semântico
- CSS3 (`css/style.css`, com variáveis CSS e `@media`)
- JavaScript puro (`js/main.js`)
- Bootstrap 5.3.3 (CSS e JS via CDN)

## Funcionalidades JavaScript e onde testar

| Funcionalidade | Onde testar |
| --- | --- |
| Validação do formulário (vazio, só espaços, e-mail inválido) com mensagens na página | Seção **Contato**: clique em "Enviar mensagem" com campos vazios |
| Mensagem de agradecimento com o nome digitado e limpeza do formulário | Seção **Contato**: preencha tudo e envie |
| Contador de caracteres da mensagem | Seção **Contato**: digite no campo Mensagem |
| Alternância de tema claro/escuro (lembra a escolha) | Botão "Tema" no menu |
| Botão "voltar ao topo" | Role a página para baixo |

## Como abrir

Versão publicada (GitHub Pages): https://gabrielvilladias.github.io/meu-portfolio/

Para abrir a partir do arquivo compactado:

1. Descompacte o arquivo `.zip`.
2. Abra o arquivo `index.html` no navegador.

É preciso ter internet, pois Bootstrap e fontes são carregados por CDN.

## Créditos e apoio

- **Foto:** acervo pessoal do autor.
- **Fontes:** Fraunces, IBM Plex Sans e IBM Plex Mono, via Google Fonts.
- **Framework:** Bootstrap 5.3.3.
- **Logos das tecnologias (`img/tecnologias/`):** ícones do Simple Icons (licença CC0) e do Devicon (licença MIT, só o do SQL Server). O ícone de SQL é o "database" do Bootstrap Icons (licença MIT).
- **Referência visual:** inspirado no estilo de portfólios minimalistas com tema escuro, como o de Brittany Chiang. O código foi escrito do zero.
- **Uso de IA:** usei o Claude Code (Anthropic) como apoio para implementar, revisar o código e redigir este README. O conteúdo, o design e as decisões de estrutura foram definidos e codados por mim, foram realizados testes em todo o código.

## Links

- GitHub: https://github.com/gabrielvilladias
- Currículo Lattes: https://lattes.cnpq.br/3132222124166755
