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
const views = ["home", "study", "practice", "quiz", "video", "method"];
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
    topic: "ficheiros", title: "Fecho automático",
    prompt: "Qual é a vantagem de usar with open(...) as f?",
    options: ["O ficheiro fecha ao sair do bloco", "O ficheiro nunca gera exceções", "O conteúdo é sempre carregado todo para memória", "O ficheiro fica aberto após o programa terminar"],
    answer: "O ficheiro fecha ao sair do bloco",
    explanation: "O gestor de contexto fecha o ficheiro mesmo que ocorra uma exceção."
  },
  {
    topic: "ficheiros", title: "Modo predefinido",
    prompt: "Qual é o modo predefinido de open(caminho)?",
    options: ["r", "w", "a", "x"],
    answer: "r",
    explanation: "Sem modo explícito, open abre para leitura de texto."
  },
  {
    topic: "ficheiros", title: "Caminho inexistente",
    prompt: "Que exceção pode ocorrer ao abrir para leitura um caminho inexistente?",
    options: ["FileNotFoundError", "KeyError", "IndexError", "TypeError"],
    answer: "FileNotFoundError",
    explanation: "A abertura para leitura falha se o caminho não existir."
  },
  {
    topic: "ficheiros", title: "Ler uma linha",
    prompt: "Que método lê a próxima linha de um ficheiro?",
    options: ["readline()", "readlines(1)", "nextline()", "line()"],
    answer: "readline()",
    explanation: "readline devolve a próxima linha, incluindo a quebra de linha se existir."
  },
  {
    topic: "ficheiros", title: "Ler conteúdo restante",
    prompt: "O que devolve f.read() sem argumento?",
    options: ["O conteúdo restante", "A primeira linha apenas", "O número de linhas", "O nome do ficheiro"],
    answer: "O conteúdo restante",
    explanation: "read sem tamanho lê todo o conteúdo que resta no fluxo."
  },
  {
    topic: "ficheiros", title: "Criação exclusiva",
    prompt: "O que faz o modo x ao abrir um ficheiro?",
    options: ["Cria um ficheiro novo e falha se já existir", "Lê o ficheiro", "Acrescenta no fim", "Trunca o ficheiro existente"],
    answer: "Cria um ficheiro novo e falha se já existir",
    explanation: "O modo x evita substituir acidentalmente um ficheiro existente."
  },
  {
    topic: "ficheiros", title: "Leitura binária",
    prompt: "Que modo abre um ficheiro para leitura binária?",
    options: ["rb", "brt", "r+", "wb"],
    answer: "rb",
    explanation: "rb combina leitura com acesso aos dados como bytes."
  },
  {
    topic: "ficheiros", title: "Valor de write",
    prompt: "O que devolve f.write(texto)?",
    options: ["O número de caracteres escritos", "O próprio ficheiro", "O número total de linhas", "Sempre True"],
    answer: "O número de caracteres escritos",
    explanation: "write devolve a quantidade escrita, não o objeto de ficheiro."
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
    topic: "dicionarios", title: "Acesso a chave ausente",
    prompt: "O que acontece ao consultar d['x'] se 'x' não existir?",
    options: ["É levantada KeyError", "Devolve None", "A chave é criada com valor 0", "Devolve False"],
    answer: "É levantada KeyError",
    explanation: "A consulta direta exige que a chave exista no dicionário."
  },
  {
    topic: "dicionarios", title: "Percorrer pares",
    prompt: "Que método permite percorrer pares (chave, valor)?",
    options: ["items()", "keys()", "values()", "pairs()"],
    answer: "items()",
    explanation: "items devolve uma vista dos pares chave-valor."
  },
  {
    topic: "dicionarios", title: "Testar uma chave",
    prompt: "O que testa 'id' in d quando d é um dicionário?",
    options: ["Se 'id' é uma chave", "Se 'id' é um valor", "Se d está vazio", "Se a chave está ordenada"],
    answer: "Se 'id' é uma chave",
    explanation: "O operador in aplicado a um dicionário verifica as chaves."
  },
  {
    topic: "dicionarios", title: "Atualizar valores",
    prompt: "O que acontece se d.update(outro) incluir uma chave já existente?",
    options: ["O valor anterior dessa chave é substituído", "É criada uma segunda chave igual", "É levantada sempre KeyError", "O dicionário é esvaziado"],
    answer: "O valor anterior dessa chave é substituído",
    explanation: "As chaves são únicas e update atualiza o valor de chaves repetidas."
  },
  {
    topic: "dicionarios", title: "Número de associações",
    prompt: "O que devolve len(d)?",
    options: ["O número de pares chave-valor", "O número de caracteres nas chaves", "A soma dos valores", "O número de valores verdadeiros"],
    answer: "O número de pares chave-valor",
    explanation: "len conta as associações guardadas no dicionário."
  },
  {
    topic: "dicionarios", title: "Compreensão",
    prompt: "Qual expressão cria um dicionário de n para n ao quadrado?",
    options: ["{n: n*n for n in range(3)}", "[n: n*n for n in range(3)]", "{n*n for n in range(3)}", "dict(n*n for n in range(3))"],
    answer: "{n: n*n for n in range(3)}",
    explanation: "Uma compreensão de dicionário escreve primeiro chave: valor, seguido do for."
  },
  {
    topic: "dicionarios", title: "Chave mutável",
    prompt: "Por que uma lista não pode ser usada como chave de dicionário?",
    options: ["É mutável e não tem hash estável", "Só pode conter números", "Não suporta igualdade", "Não é iterável"],
    answer: "É mutável e não tem hash estável",
    explanation: "As chaves precisam de hash consistente para poderem ser localizadas."
  },
  {
    topic: "dicionarios", title: "Remover e obter",
    prompt: "Que método remove uma chave e devolve o respetivo valor?",
    options: ["pop()", "clear()", "get()", "update()"],
    answer: "pop()",
    explanation: "pop remove o par da chave indicada e devolve o valor associado."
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
    topic: "conjuntos", title: "Conjunto vazio",
    prompt: "Como se cria um conjunto mutável vazio em Python?",
    options: ["set()", "{}", "[]", "()"],
    answer: "set()",
    explanation: "{} cria um dicionário vazio; set() cria um conjunto vazio."
  },
  {
    topic: "conjuntos", title: "União",
    prompt: "Que operador calcula a união dos conjuntos A e B?",
    options: ["A | B", "A & B", "A - B", "A ^ B"],
    answer: "A | B",
    explanation: "A união contém os elementos presentes em pelo menos um dos conjuntos."
  },
  {
    topic: "conjuntos", title: "Remover sem erro",
    prompt: "Qual método não falha se o elemento não existir no conjunto?",
    options: ["discard()", "remove()", "delete()", "pop(x)"],
    answer: "discard()",
    explanation: "discard remove o elemento se estiver presente e não lança erro se estiver ausente."
  },
  {
    topic: "conjuntos", title: "Elementos repetidos",
    prompt: "O que resulta de set([1, 1, 2])?",
    options: ["{1, 2}", "{1, 1, 2}", "Uma exceção", "{2}"],
    answer: "{1, 2}",
    explanation: "Um conjunto mantém elementos únicos e elimina duplicados."
  },
  {
    topic: "conjuntos", title: "Elementos hashable",
    prompt: "Que valor pode ser inserido diretamente num set?",
    options: ["(1, 2)", "[1, 2]", "{1, 2}", "{'a': 1}"],
    answer: "(1, 2)",
    explanation: "Um tuplo de elementos hashable também é hashable; listas, sets e dicionários são mutáveis."
  },
  {
    topic: "conjuntos", title: "Subconjunto",
    prompt: "O que verifica A <= B?",
    options: ["Se A é subconjunto de B", "Se A é a união de B", "Se A e B são disjuntos", "Se A tem mais elementos do que B"],
    answer: "Se A é subconjunto de B",
    explanation: "A <= B é verdadeiro quando todos os elementos de A pertencem a B."
  },
  {
    topic: "conjuntos", title: "Diferença",
    prompt: "O que representa A - B?",
    options: ["Elementos que estão em A mas não em B", "Elementos comuns a A e B", "Todos os elementos de A e B", "Elementos que estão apenas em B"],
    answer: "Elementos que estão em A mas não em B",
    explanation: "A diferença remove de A os elementos que também pertencem a B."
  },
  {
    topic: "conjuntos", title: "Conjunto imutável",
    prompt: "Qual é a variante imutável de set?",
    options: ["frozenset", "fixedset", "tuple", "hashset"],
    answer: "frozenset",
    explanation: "frozenset é um conjunto imutável e pode ser usado como chave quando os elementos são hashable."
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
    topic: "pesquisa_ordenacao", title: "Nova lista ordenada",
    prompt: "O que devolve sorted(iteravel)?",
    options: ["Uma nova lista ordenada", "O iterável original ordenado no local", "Sempre None", "Um conjunto ordenado"],
    answer: "Uma nova lista ordenada",
    explanation: "sorted cria uma lista nova e mantém o iterável original inalterado."
  },
  {
    topic: "pesquisa_ordenacao", title: "Ordenar no local",
    prompt: "O que devolve lista.sort()?",
    options: ["None", "A lista ordenada", "Um iterador", "O primeiro elemento"],
    answer: "None",
    explanation: "sort altera a própria lista e devolve None."
  },
  {
    topic: "pesquisa_ordenacao", title: "Custo da pesquisa binária",
    prompt: "Qual é a complexidade temporal da pesquisa binária?",
    options: ["O(log n)", "O(n)", "O(n²)", "O(1) em todos os casos"],
    answer: "O(log n)",
    explanation: "Cada comparação descarta aproximadamente metade do intervalo restante."
  },
  {
    topic: "pesquisa_ordenacao", title: "Pesquisa sequencial",
    prompt: "Qual é o pior caso da pesquisa sequencial num conjunto de n elementos?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    answer: "O(n)",
    explanation: "No pior caso, a pesquisa verifica todos os n elementos."
  },
  {
    topic: "pesquisa_ordenacao", title: "Ordem inversa",
    prompt: "Que argumento ordena em ordem decrescente com sorted?",
    options: ["reverse=True", "descending=True", "order=-1", "key=reverse"],
    answer: "reverse=True",
    explanation: "O parâmetro reverse=True inverte a ordem da ordenação."
  },
  {
    topic: "pesquisa_ordenacao", title: "Limite esquerdo",
    prompt: "Onde insere bisect_left um valor repetido numa lista ordenada?",
    options: ["Antes dos valores iguais", "Depois de todos os valores iguais", "Sempre no fim", "Na posição do meio"],
    answer: "Antes dos valores iguais",
    explanation: "bisect_left devolve a posição mais à esquerda em que o valor pode ser inserido."
  },
  {
    topic: "pesquisa_ordenacao", title: "Ordenação estável",
    prompt: "O que garante a ordenação estável de Python?",
    options: ["Elementos com a mesma chave mantêm a ordem relativa", "A lista nunca muda", "Todos os elementos ficam únicos", "A comparação usa sempre o índice"],
    answer: "Elementos com a mesma chave mantêm a ordem relativa",
    explanation: "Uma ordenação estável preserva a ordem relativa dos elementos empatados."
  },
  {
    topic: "pesquisa_ordenacao", title: "Custo do merge sort",
    prompt: "Qual é o custo temporal típico do merge sort?",
    options: ["O(n log n)", "O(n²)", "O(log n)", "O(1)"],
    answer: "O(n log n)",
    explanation: "Merge sort divide os dados em níveis e combina n elementos em cada nível."
  },
  {
    topic: "recursao", title: "Fatorial: caso-base",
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
    topic: "recursao", title: "Progresso recursivo",
    prompt: "Numa função recursiva para n positivo, como aproximar a chamada do caso-base?",
    options: ["Diminuir n em cada chamada", "Manter n inalterado", "Aumentar n sem limite", "Alterar apenas o nome da variável"],
    answer: "Diminuir n em cada chamada",
    explanation: "O passo recursivo tem de reduzir o problema até alcançar o caso-base."
  },
  {
    topic: "recursao", title: "Valor do fatorial",
    prompt: "Qual é o valor de factorial(4)?",
    options: ["24", "16", "10", "4"],
    answer: "24",
    explanation: "factorial(4) calcula 4 × 3 × 2 × 1, que é 24."
  },
  {
    topic: "recursao", title: "Pilha de chamadas",
    prompt: "O que guarda a pilha durante chamadas recursivas?",
    options: ["O contexto de cada chamada pendente", "Apenas o resultado final", "Todos os ficheiros abertos", "A lista de módulos importados"],
    answer: "O contexto de cada chamada pendente",
    explanation: "Cada chamada mantém o seu contexto até as chamadas mais profundas devolverem o resultado."
  },
  {
    topic: "recursao", title: "Fibonacci recursivo",
    prompt: "Qual é um problema comum do Fibonacci recursivo sem memoização?",
    options: ["Recalcula os mesmos subproblemas muitas vezes", "Não pode devolver inteiros", "Ordena a sequência automaticamente", "Não tem chamadas recursivas"],
    answer: "Recalcula os mesmos subproblemas muitas vezes",
    explanation: "A memoização guarda resultados já calculados e evita chamadas repetidas."
  },
  {
    topic: "recursao", title: "Fatorial de zero",
    prompt: "Qual é o valor matemático de 0!?",
    options: ["1", "0", "Indefinido", "-1"],
    answer: "1",
    explanation: "O caso-base usual do fatorial define 0! como 1."
  },
  {
    topic: "recursao", title: "Recursão em listas",
    prompt: "Qual estratégia reduz uma lista recursivamente para somar os seus valores?",
    options: ["Somar a cabeça à soma recursiva da cauda", "Somar a lista a si própria", "Chamar a função sempre com a mesma lista", "Remover o caso-base"],
    answer: "Somar a cabeça à soma recursiva da cauda",
    explanation: "A cauda é um subproblema menor; a lista vazia pode servir de caso-base."
  },
  {
    topic: "recursao", title: "Chamadas de cauda",
    prompt: "O que faz Python, em geral, com chamadas recursivas de cauda?",
    options: ["Não as otimiza automaticamente", "Converte-as sempre em ciclos", "Executa-as em paralelo", "Remove os casos-base"],
    answer: "Não as otimiza automaticamente",
    explanation: "Python mantém os quadros de chamada, pelo que a profundidade continua limitada."
  },
  {
    topic: "recursao", title: "Entrada inválida",
    prompt: "O que deve fazer uma função factorial com um argumento negativo?",
    options: ["Sinalizar que o argumento é inválido", "Continuar a diminuir até zero", "Devolver sempre 1", "Converter o valor em texto"],
    answer: "Sinalizar que o argumento é inválido",
    explanation: "Fatoriais de inteiros negativos não estão definidos; validar evita uma recursão que não alcança o caso-base."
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
  },
  {
    topic: "funcional", title: "Redução",
    prompt: "De que módulo se importa reduce em Python?",
    options: ["functools", "itertools", "operator", "collections"],
    answer: "functools",
    explanation: "reduce é disponibilizada pelo módulo functools."
  },
  {
    topic: "funcional", title: "Consumo de map",
    prompt: "Como transformar o iterador devolvido por map numa lista?",
    options: ["list(map(...))", "map(...).to_list()", "tuple.map(...)", "iter(map(...))"],
    answer: "list(map(...))",
    explanation: "Em Python 3, map devolve um iterador; list consome-o e materializa os resultados."
  },
  {
    topic: "funcional", title: "Função lambda",
    prompt: "O que representa lambda n: n * n?",
    options: ["Uma função anónima", "Uma lista por compreensão", "Um iterador", "Uma exceção"],
    answer: "Uma função anónima",
    explanation: "lambda cria uma função pequena sem nome, neste caso que devolve o quadrado de n."
  },
  {
    topic: "funcional", title: "Soma de valores",
    prompt: "Qual é a forma mais direta de somar os valores de uma lista?",
    options: ["sum(valores)", "reduce(valores)", "map(sum, valores)", "filter(sum, valores)"],
    answer: "sum(valores)",
    explanation: "Para somar números, a função integrada sum é mais clara do que reduce."
  },
  {
    topic: "funcional", title: "Vários iteráveis",
    prompt: "Com que comprimento termina map(f, a, b) se a e b tiverem comprimentos diferentes?",
    options: ["Quando termina o iterável mais curto", "Quando termina o mais longo", "Depois de uma única iteração", "Gera sempre um erro"],
    answer: "Quando termina o iterável mais curto",
    explanation: "map com vários iteráveis para quando o mais curto se esgota."
  },
  {
    topic: "funcional", title: "Filter sem predicado",
    prompt: "O que faz filter(None, valores)?",
    options: ["Mantém os elementos verdadeiros", "Remove todos os elementos", "Transforma cada valor em None", "Ordena os valores"],
    answer: "Mantém os elementos verdadeiros",
    explanation: "Sem predicado explícito, filter usa a própria veracidade de cada elemento."
  },
  {
    topic: "funcional", title: "Iterador consumido",
    prompt: "O que acontece a um iterador de map depois de o percorreres por completo?",
    options: ["Fica esgotado", "Reinicia automaticamente", "Converte-se numa lista", "Repete o último valor"],
    answer: "Fica esgotado",
    explanation: "Os iteradores são consumidos à medida que são percorridos e não se reiniciam automaticamente."
  },
  {
    topic: "funcional", title: "Valor inicial de reduce",
    prompt: "Para que serve o argumento inicial de functools.reduce?",
    options: ["Define o acumulador inicial", "Ordena o iterável", "Filtra o primeiro elemento", "Converte o resultado em lista"],
    answer: "Define o acumulador inicial",
    explanation: "O valor inicial inicia o acumulador e também define um resultado possível para um iterável vazio."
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
        ${shuffled(exercise.options).map((option, optionIndex) => `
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
