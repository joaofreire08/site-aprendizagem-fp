const lessons = [
  {
    id: "ficheiros", number: "01", title: "Ficheiros, I/O e exceções",
    description: "Ler e escrever dados, gerir caminhos e tratar falhas esperadas.",
    lead: "Os ficheiros permitem que um programa mantenha dados para além da execução atual. Escolhe o modo de abertura de acordo com o que queres fazer e trata explicitamente as falhas previsíveis.",
    blocks: [
      ["Abrir e fechar com segurança", "Usa <code>open(caminho, modo, encoding='utf-8')</code> para obter um fluxo. Prefere <code>with open(...) as ficheiro</code>: quando o bloco termina, o ficheiro fecha automaticamente, mesmo que ocorra uma exceção."],
      ["Modos de abertura", "O modo <code>r</code> lê, <code>w</code> escreve desde o início e trunca o conteúdo anterior, <code>a</code> acrescenta no fim, e <code>x</code> cria um ficheiro novo sem substituir um existente. Acrescenta <code>b</code> para trabalhar com bytes, como em <code>rb</code>."],
      ["Ler e escrever", "Usa <code>read()</code> para ler o conteúdo restante, <code>readline()</code> para uma linha e <code>for linha in ficheiro</code> para percorrer um fluxo sem carregar todas as linhas para memória. <code>write()</code> escreve texto ou bytes compatíveis com o modo."],
      ["Exceções e argumentos", "Envolve operações falíveis num <code>try</code> e trata exceções específicas, como <code>FileNotFoundError</code>. <code>sys.argv</code> contém argumentos da linha de comandos como strings. Usa <code>assert</code> para verificar pressupostos internos, não para validar dados externos essenciais."],
      ["Exemplo", "A abertura, a leitura e o fecho ficam associados ao mesmo bloco.", "with open('notas.txt', 'r', encoding='utf-8') as ficheiro:\n    for linha in ficheiro:\n        print(linha.rstrip())"]
    ],
    check: "Se o objetivo é acrescentar um registo sem apagar os anteriores, que modo escolhes? E por que razão é útil abrir o ficheiro com with?"
  },
  {
    id: "dicionarios", number: "02", title: "Dicionários",
    description: "Representar associações entre chaves e valores.",
    lead: "Um dicionário é uma coleção mutável de associações chave-valor. É especialmente útil quando os dados são identificados por nomes ou códigos, em vez de posições.",
    blocks: [
      ["Aceder e atualizar", "Usa <code>d[chave]</code> para consultar ou atribuir um valor. Uma chave inexistente provoca <code>KeyError</code> na consulta direta. <code>d.get(chave, predefinido)</code> permite tratar a ausência sem exceção."],
      ["Percorrer associações", "Iterar sobre o dicionário percorre as chaves. Usa <code>keys()</code>, <code>values()</code> e <code>items()</code> para obter vistas das chaves, valores ou pares. <code>update()</code> incorpora associações e substitui valores de chaves repetidas."],
      ["Chaves e hashabilidade", "Uma chave precisa de ser hashable: o seu hash deve ser consistente enquanto estiver no dicionário. Inteiros e strings são exemplos; listas e conjuntos mutáveis não podem ser chaves. Tuplos são válidos se todos os seus elementos forem hashable."],
      ["Comprehensions", "A forma <code>{chave: valor for elemento in iterável if condição}</code> constrói um dicionário. A condição é opcional e filtra quais os elementos que originam pares."],
      ["Exemplo", "Conta quantas vezes aparece cada palavra, atualizando a contagem existente.", "contagens = {}\nfor palavra in palavras:\n    contagens[palavra] = contagens.get(palavra, 0) + 1"]
    ],
    check: "Por que não podes usar uma lista como chave? Quando preferirias get() a uma consulta com parênteses retos?"
  },
  {
    id: "conjuntos", number: "03", title: "Conjuntos e comprehensions",
    description: "Trabalhar com elementos únicos e operações de conjuntos.",
    lead: "Um set representa uma coleção de elementos distintos, sem posições indexadas. É prático para remover duplicados, testar pertença e aplicar operações matemáticas entre coleções.",
    blocks: [
      ["Operações essenciais", "<code>A | B</code> é a união, <code>A &amp; B</code> a interseção, <code>A - B</code> a diferença e <code>A ^ B</code> a diferença simétrica. Métodos como <code>union()</code> e <code>intersection()</code> devolvem conjuntos; variantes <code>_update</code> alteram o conjunto."],
      ["Adicionar e remover", "<code>add(x)</code> acrescenta um elemento. <code>remove(x)</code> falha se não existir; <code>discard(x)</code> não falha nessa situação. Os elementos têm de ser hashable. <code>frozenset</code> é a variante imutável."],
      ["Comprehensions", "Uma compreensão de conjunto, como <code>{x*x for x in valores if x &gt; 0}</code>, transforma e filtra elementos. Os resultados repetidos aparecem apenas uma vez."],
      ["Exemplo", "A interseção encontra os alunos inscritos em ambas as atividades.", "python = {'Ana', 'Rui', 'Inês'}\nrobótica = {'Rui', 'João'}\nambas = python & robótica  # {'Rui'}"]
    ],
    check: "Se A={1,2} e B={2,3}, qual a diferença entre A | B e A ^ B? O que têm em comum?"
  },
  {
    id: "pesquisa_ordenacao", number: "04", title: "Pesquisa e ordenação",
    description: "Escolher algoritmos e ordenar dados com funções-chave.",
    lead: "A estratégia de pesquisa depende das propriedades dos dados. A pesquisa binária é eficiente, mas só é correta quando o intervalo pesquisado está ordenado.",
    blocks: [
      ["Pesquisa sequencial e binária", "A pesquisa sequencial verifica elementos até encontrar o alvo ou esgotar os dados: custo O(n). A pesquisa binária compara o elemento do meio e descarta metade do intervalo a cada passo: custo O(log n), desde que os dados estejam ordenados."],
      ["Ordenar em Python", "<code>sorted(iterável)</code> devolve uma nova lista; <code>lista.sort()</code> altera a lista e devolve <code>None</code>. Usa <code>reverse=True</code> para ordem inversa e <code>key</code> para definir a chave de comparação."],
      ["Chaves e pesquisa de limites", "Uma função como <code>key=len</code> ou <code>key=lambda par: par[1]</code> escolhe o valor a comparar. O módulo <code>bisect</code> encontra posições de inserção em sequências ordenadas; <code>bisect_left</code> devolve o limite esquerdo."],
      ["Algoritmos e custo", "Bubble, insertion e selection sort têm, em geral, pior caso quadrático. Merge sort tem custo O(n log n). Quicksort tem custo médio O(n log n), mas pode chegar a O(n²) com partições muito desequilibradas."],
      ["Exemplo", "Ordena por comprimento; em caso de empate, mantém o critério de ordenação estável de Python.", "palavras = ['figo', 'uva', 'laranja']\nordenadas = sorted(palavras, key=len)"]
    ],
    check: "Que pré-condição permite à pesquisa binária descartar metade dos elementos? Qual é a diferença entre sorted() e sort()?"
  },
  {
    id: "recursao", number: "05", title: "Recursão",
    description: "Resolver problemas reduzindo-os a versões menores de si mesmos.",
    lead: "Uma função recursiva chama-se a si própria para resolver subproblemas menores. Uma definição segura tem sempre um caso-base alcançável e um passo que progride em direção a esse caso.",
    blocks: [
      ["Caso-base e passo recursivo", "O caso-base responde sem fazer outra chamada. O passo recursivo transforma a entrada num problema mais pequeno. Se faltar uma base alcançável ou não houver progresso, as chamadas acumulam-se até surgir <code>RecursionError</code>."],
      ["Pilha de chamadas", "Cada chamada guarda o seu contexto na pilha. Quando o caso mais profundo termina, os resultados regressam pelos chamadores. O trabalho antes da chamada acontece na descida; o trabalho depois dela acontece no desenrolar."],
      ["Custo e memoização", "Uma recursão ingénua pode recalcular os mesmos subproblemas, como no Fibonacci recursivo, originando custo exponencial. Memoização guarda resultados calculados e evita repetições. Python não otimiza geralmente chamadas recursivas de cauda."],
      ["Dividir e conquistar", "Quicksort particiona em torno de um pivô e ordena recursivamente as partes. Torres de Hanói reduz n discos ao problema de n-1; o número mínimo de movimentos é 2ⁿ−1."],
      ["Exemplo", "O argumento diminui em cada chamada até atingir zero.", "def factorial(n):\n    if n < 0:\n        raise ValueError('n tem de ser não negativo')\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)"]
    ],
    check: "Na função factorial, qual é o caso-base e como é que o passo recursivo garante progresso?"
  },
  {
    id: "funcional", number: "06", title: "Map, filter e reduce",
    description: "Transformar, selecionar e combinar elementos de iteráveis.",
    lead: "Estas ferramentas recebem funções e iteráveis. Em Python 3, map e filter produzem iteradores preguiçosos: os valores são calculados quando forem consumidos.",
    blocks: [
      ["Transformar com map", "<code>map(função, iterável)</code> aplica uma função a cada elemento. Por exemplo, <code>map(str, valores)</code> transforma cada valor numa string. Usa <code>list(...)</code> se precisares de materializar os resultados."],
      ["Selecionar com filter", "<code>filter(predicado, iterável)</code> mantém os elementos para os quais o predicado é verdadeiro. Com <code>None</code> como predicado, mantém os elementos verdadeiros em contexto booleano."],
      ["Reduzir com reduce", "<code>functools.reduce(função, iterável, inicial)</code> combina os elementos, mantendo um acumulador. Sem valor inicial, o primeiro elemento inicia a redução; um iterável vazio sem inicializador provoca <code>TypeError</code>. Prefere <code>sum()</code> para somar."],
      ["Compor operações", "Podes encadear filter e map, mas a ordem importa. Uma compreensão de lista pode expressar a mesma transformação ou seleção de forma mais legível; escolhe a forma que torna a intenção clara."],
      ["Exemplo", "Seleciona primeiro os números pares, transforma-os em quadrados e consome o iterador.", "pares = filter(lambda n: n % 2 == 0, numeros)\nquadrados = map(lambda n: n * n, pares)\nresultado = list(quadrados)"]
    ],
    check: "Explica a diferença entre map e filter. O que acontece a um iterador de map depois de o percorreres?"
  }
];

const $ = (selector) => document.querySelector(selector);
const views = ["home", "study", "practice", "quiz", "method"];
const bank = window.QUESTION_BANK;
let currentQuiz = [];
let currentIndex = 0;
let selectedAnswer = null;
let answers = [];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function setView(name) {
  views.forEach((view) => {
    $(`#${view}-view`).classList.toggle("hidden", view !== name);
    document.querySelector(`[data-view="${view}"]`).classList.toggle("active", view === name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLessons() {
  $("#topic-list").innerHTML = lessons.map((lesson) => `
    <button class="topic-card" data-topic="${lesson.id}">
      <span class="topic-index">${lesson.number}</span>
      <div><h2>${lesson.title}</h2><p>${lesson.description}</p></div>
      <span class="topic-arrow">↗</span>
    </button>`).join("");
}

const practiceExercises = [
  {
    topic: "ficheiros", title: "Contagem de linhas",
    prompt: "Que código conta as linhas de um ficheiro aberto como f?",
    options: ["for linha in f:", "f.readline().count()", "len(f)", "f.readlines[0]"],
    answer: "for linha in f:",
    explanation: "O objeto de ficheiro é iterável: cada iteração devolve uma linha."
  },
  {
    topic: "ficheiros", title: "Escrita segura",
    prompt: "Qual modo acrescenta texto sem apagar o conteúdo anterior?",
    options: ["a", "w", "r", "x"],
    answer: "a",
    explanation: "O modo append escreve no fim do ficheiro e preserva os dados existentes."
  },
  {
    topic: "dicionarios", title: "Tabela de frequências",
    prompt: "Que expressão obtém a contagem atual de palavra, usando 0 se estiver ausente?",
    options: ["contagens.get(palavra, 0)", "contagens[palavra]", "contagens.pop(palavra)", "palavra in contagens"],
    answer: "contagens.get(palavra, 0)",
    explanation: "get aceita uma chave e um valor predefinido para o caso em que a chave não existe."
  },
  {
    topic: "dicionarios", title: "Consulta opcional",
    prompt: "Qual pode ser usada como chave de um dicionário?",
    options: ["('Ana', 20)", "[1, 2]", "{'Ana'}", "{'nome': 'Ana'}"],
    answer: "('Ana', 20)",
    explanation: "O tuplo é hashable se todos os elementos também forem hashable."
  },
  {
    topic: "conjuntos", title: "Alunos comuns",
    prompt: "Se python={'Ana','Rui'} e robotica={'Rui','João'}, que expressão devolve {'Rui'}?",
    options: ["python & robotica", "python | robotica", "python - robotica", "python ^ robotica"],
    answer: "python & robotica",
    explanation: "O operador & calcula a interseção, isto é, os elementos presentes nos dois conjuntos."
  },
  {
    topic: "conjuntos", title: "Diferença simétrica",
    prompt: "Para A={1,2,3} e B={3,4}, o que é A ^ B?",
    options: ["{1, 2, 4}", "{3}", "{1, 2, 3, 4}", "set()"],
    answer: "{1, 2, 4}",
    explanation: "A diferença simétrica mantém elementos presentes em apenas um dos conjuntos."
  },
  {
    topic: "pesquisa_ordenacao", title: "Ordenação por chave",
    prompt: "Que chamada ordena nomes pelo comprimento?",
    options: ["sorted(nomes, key=len)", "sorted(nomes, reverse=len)", "nomes.sort(length=True)", "sorted(nomes, key=reverse)"],
    answer: "sorted(nomes, key=len)",
    explanation: "key=len faz a comparação usando o comprimento de cada nome."
  },
  {
    topic: "pesquisa_ordenacao", title: "Pesquisa binária",
    prompt: "Que pré-condição é necessária para pesquisar por binária?",
    options: ["Os dados têm de estar ordenados", "Os dados têm de ser uma lista de strings", "A lista não pode estar vazia", "Cada elemento tem de ser único"],
    answer: "Os dados têm de estar ordenados",
    explanation: "A comparação do elemento do meio só permite descartar metade do intervalo em dados ordenados."
  },
  {
    topic: "recursao", title: "Soma até n",
    prompt: "Qual é o caso-base de factorial(n)?",
    options: ["n == 0", "n == 1", "n < 0", "n + 1"],
    answer: "n == 0",
    explanation: "A definição usada devolve 1 quando n chega a zero."
  },
  {
    topic: "recursao", title: "Caso-base",
    prompt: "O que acontece sem um caso-base alcançável?",
    options: ["Ocorrência de RecursionError", "A função converge automaticamente", "Python usa uma base a 0", "O resultado torna-se uma string"],
    answer: "Ocorrência de RecursionError",
    explanation: "As chamadas acumulam-se até atingir o limite da pilha de recursão."
  },
  {
    topic: "funcional", title: "Números pares ao quadrado",
    prompt: "Qual função transforma cada elemento de um iterável?",
    options: ["map()", "filter()", "reduce()", "sorted()"],
    answer: "map()",
    explanation: "map aplica uma função a cada elemento e produz um iterador."
  },
  {
    topic: "funcional", title: "Comprimento das palavras",
    prompt: "Qual função seleciona elementos segundo um predicado?",
    options: ["filter()", "map()", "len()", "next()"],
    answer: "filter()",
    explanation: "filter mantém apenas os elementos para os quais o predicado devolve verdadeiro."
  }
];

function openLesson(id) {
  const lesson = lessons.find((item) => item.id === id);
  if (!lesson) return;
  document.querySelectorAll(".topic-card").forEach((card) => card.classList.toggle("selected", card.dataset.topic === id));
  $("#topic-detail").innerHTML = `
    <p class="eyebrow">TEMA ${lesson.number}</p>
    <h2>${lesson.title}</h2>
    <p class="topic-lead">${lesson.lead}</p>
    ${lesson.blocks.map(([title, text, sample]) => `
      <div class="lesson-block"><h3>${title}</h3><p>${text}</p>
        ${sample ? `<code class="code-sample">${escapeHtml(sample)}</code>` : ""}
      </div>`).join("")}
    <div class="self-check"><strong>Experimenta recordar:</strong> ${lesson.check}</div>`;
  $("#topic-detail").classList.remove("hidden");
}

function renderPractice(topicId) {
  const exercises = practiceExercises.filter((exercise) => exercise.topic === topicId);
  $("#practice-count").textContent = `${exercises.length} perguntas`;
  $("#practice-list").innerHTML = exercises.map((exercise, index) => `
    <article class="practice-card" data-practice-card>
      <div class="practice-header">
        <span class="practice-number">${String(index + 1).padStart(2, "0")}</span>
        <h2>${exercise.title}</h2>
      </div>
      <p class="practice-prompt">${exercise.prompt}</p>
      <div class="practice-options">
        ${exercise.options.map((option, optionIndex) => `
          <button class="practice-option" type="button" data-answer="${escapeHtml(option)}" data-answer-index="${optionIndex}">
            <span>${String.fromCharCode(65 + optionIndex)}.</span> ${escapeHtml(option)}
          </button>`).join("")}
      </div>
      <p class="practice-feedback" role="status" hidden></p>
    </article>`).join("");
}

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  currentQuiz = shuffled(bank).slice(0, 20);
  currentIndex = 0;
  selectedAnswer = null;
  answers = [];
  $("#quiz-start").classList.add("hidden");
  renderQuestion();
}

function renderQuestion() {
  const question = currentQuiz[currentIndex];
  const options = shuffled(question.options);
  $("#quiz-area").classList.remove("hidden");
  $("#quiz-area").innerHTML = `
    <div class="quiz-progress"><span>PERGUNTA ${String(currentIndex + 1).padStart(2, "0")} / 20</span><span>${question.topicLabel}</span></div>
    <div class="quiz-progress-track"><span style="width:${(currentIndex / 20) * 100}%"></span></div>
    <article class="question-card">
      <p class="question-topic">${question.topicLabel}</p>
      <h2>${escapeHtml(question.question)}</h2>
      <div class="answer-list">${options.map((option, index) => `
        <button class="answer-option${selectedAnswer === option ? " selected" : ""}" data-answer="${escapeHtml(option)}" aria-pressed="${selectedAnswer === option}">
          <span class="option-letter">${String.fromCharCode(65 + index)}.</span> ${escapeHtml(option)}
        </button>`).join("")}</div>
      <div class="question-controls">
        <button class="text-button" id="quit-quiz">Sair do quizz</button>
        <button class="button button-dark" id="next-question" ${selectedAnswer === null ? "disabled" : ""}>
          ${currentIndex === 19 ? "Ver resultado" : "Seguinte"} <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>`;
  $("#quiz-area").querySelectorAll(".answer-option").forEach((button) => {
    button.addEventListener("click", () => {
      selectedAnswer = button.dataset.answer;
      renderQuestion();
    });
  });
  $("#next-question").addEventListener("click", () => {
    if (selectedAnswer === null) return;
    answers.push(selectedAnswer);
    if (currentIndex === 19) {
      finishQuiz();
      return;
    }
    currentIndex += 1;
    selectedAnswer = null;
    renderQuestion();
  });
  $("#quit-quiz").addEventListener("click", () => {
    $("#quiz-area").classList.add("hidden");
    $("#quiz-start").classList.remove("hidden");
  });
}

function getHistory() {
  try {
    const raw = localStorage.getItem("pratica-quiz-history");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.some((item) => !Number.isFinite(item.score))) {
      throw new Error("O histórico guardado tem um formato inválido.");
    }
    return parsed;
  } catch (error) {
    showNotice(`Não foi possível ler o progresso guardado: ${error.message}`);
    return [];
  }
}

function saveHistory(history) {
  try {
    localStorage.setItem("pratica-quiz-history", JSON.stringify(history));
    return true;
  } catch (error) {
    showNotice(`O resultado está disponível, mas não foi possível guardar o progresso: ${error.message}`);
    return false;
  }
}

function showNotice(message) {
  let notice = $("#app-notice");
  if (!notice) {
    notice = document.createElement("p");
    notice.id = "app-notice";
    notice.setAttribute("role", "status");
    notice.style.cssText = "position:fixed;right:18px;bottom:76px;z-index:10;max-width:360px;padding:12px 16px;background:#fffefa;border:1px solid #d5b9ab;border-radius:4px;color:#7a5141;font-size:12px;box-shadow:0 6px 24px #2222";
    document.body.append(notice);
  }
  notice.textContent = message;
}

function updateStats() {
  const history = getHistory();
  const scores = history.map((item) => item.score);
  $("#quiz-total").textContent = String(scores.length);
  $("#best-score").textContent = scores.length ? `${Math.max(...scores)}%` : "—";
  $("#average-score").textContent = scores.length ? `${Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)}%` : "—";
  $("#progress-fill").style.width = `${scores.length ? Math.max(...scores) : 0}%`;
}

function finishQuiz() {
  const correctCount = currentQuiz.reduce((count, question, index) => count + (answers[index] === question.answer ? 1 : 0), 0);
  const score = Math.round((correctCount / currentQuiz.length) * 100);
  const history = getHistory();
  history.push({ score, date: new Date().toISOString() });
  saveHistory(history);
  updateStats();
  let resultMessage = "Resultado concluído.";
  if (correctCount >= 18) resultMessage = "Resultado muito elevado.";
  else if (correctCount >= 14) resultMessage = "Resultado na faixa intermédia.";
  else if (correctCount >= 10) resultMessage = "Resultado com lacunas identificadas.";
  $("#quiz-area").innerHTML = `
    <div class="quiz-progress"><span>RESULTADO</span><span>20 PERGUNTAS</span></div>
    <section class="result-card">
      <p class="eyebrow">FIM DA TENTATIVA</p>
      <div class="result-score">${score}<small> / 100</small></div>
      <h2>${correctCount} certas em 20</h2><p>${resultMessage}</p>
      <div class="result-actions">
        <button class="button button-dark" id="retry-quiz">Novo quizz <span aria-hidden="true">→</span></button>
        <button class="text-button" id="back-to-topics">Rever matéria</button>
      </div>
      <p class="eyebrow">REVISÃO DAS RESPOSTAS</p>
      <div class="review-list">${currentQuiz.map((question, index) => {
        const correct = answers[index] === question.answer;
        return `<article class="review-item${correct ? "" : " incorrect"}">
          <h3>${String(index + 1).padStart(2, "0")}. ${escapeHtml(question.question)}</h3>
          <p>A tua resposta: ${escapeHtml(answers[index])}</p>
          ${correct ? "" : `<p>Resposta correta: ${escapeHtml(question.answer)}</p>`}
          <p class="explanation">${escapeHtml(question.explanation)}</p>
        </article>`;
      }).join("")}</div>
    </section>`;
  $("#retry-quiz").addEventListener("click", startQuiz);
  $("#back-to-topics").addEventListener("click", () => setView("study"));
  $("#quiz-area").scrollIntoView({ behavior: "smooth", block: "start" });
}

function validateBank() {
  const ids = new Set(bank.map((question) => question.id));
  const prompts = new Set(bank.map((question) => question.question));
  const valid = bank.length >= 200 && ids.size === bank.length && prompts.size === bank.length &&
    bank.every((question) => question.options.length === 4 &&
      new Set(question.options).size === 4 && question.options.includes(question.answer));
  $("#bank-count").textContent = `${bank.length} perguntas no banco`;
  $("#quiz-bank-size").textContent = `${bank.length} perguntas`;
  if (!valid) {
    $("#start-quiz").disabled = true;
    showNotice("O banco de perguntas não passou na validação. O quizz foi desativado.");
    console.error("Banco de perguntas inválido", { count: bank.length, ids: ids.size, prompts: prompts.size });
  }
}

document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.go)));
$("#topic-list").addEventListener("click", (event) => {
  const card = event.target.closest("[data-topic]");
  if (card) openLesson(card.dataset.topic);
});
$("#start-quiz").addEventListener("click", startQuiz);
const practiceSelect = $("#practice-topic");
practiceSelect.innerHTML = lessons.map((lesson) => `<option value="${lesson.id}">${lesson.number} · ${lesson.title}</option>`).join("");
practiceSelect.addEventListener("change", () => renderPractice(practiceSelect.value));
$("#practice-list").addEventListener("click", (event) => {
  const option = event.target.closest(".practice-option");
  if (!option) return;
  const card = option.closest("[data-practice-card]");
  const exerciseIndex = [...$("#practice-list").querySelectorAll("[data-practice-card]")].indexOf(card);
  if (exerciseIndex < 0) return;
  const visibleExercises = practiceExercises.filter((exercise) => exercise.topic === practiceSelect.value);
  const exercise = visibleExercises[exerciseIndex];
  if (!exercise || card.dataset.answered === "true") return;
  card.dataset.answered = "true";
  const correct = option.dataset.answer === exercise.answer;
  card.querySelectorAll(".practice-option").forEach((button) => {
    button.disabled = true;
    if (button.dataset.answer === exercise.answer) button.classList.add("correct");
  });
  if (!correct) option.classList.add("incorrect");
  const feedback = card.querySelector(".practice-feedback");
  feedback.hidden = false;
  feedback.textContent = `${correct ? "Resposta correta." : "Resposta incorreta."} ${exercise.explanation}`;
});
renderPractice(practiceSelect.value);
$("#today-label").textContent = new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
renderLessons();
validateBank();
updateStats();
