# Prática — Fundamentos de Programação

Site de aprendizagem em português de Portugal, com materiais de revisão e um quizz de Fundamentos de Programação em Python. O conteúdo baseia-se nos seis enunciados TP06–TP11: ficheiros, dicionários, conjuntos e comprehensions, pesquisa e ordenação, recursão e programação funcional.

## Iniciar localmente

Não é necessária instalação de dependências. Com Python 3 instalado, abre uma PowerShell nesta pasta e executa:

```powershell
python -m http.server 8000
```

Depois visita [http://localhost:8000](http://localhost:8000). Para parar o servidor, usa `Ctrl+C`.

Também podes abrir `index.html` diretamente, embora um servidor local seja recomendado.

## O que inclui

- Seis módulos de estudo, com explicações, exemplos Python e perguntas de recuperação ativa.
- Videoaula narrada em português, em WebM, com 15 minutos, 39 ecrãs explicativos e exemplos de código para os seis temas, acompanhada por uma apresentação interativa.
- Banco estático de 206 perguntas distintas, com quatro opções e explicação da resposta.
- Cada tentativa seleciona 20 perguntas sem repetição; a ordem das perguntas e das opções é baralhada.
- Resultado em percentagem, revisão das respostas e histórico local no navegador.
- Interface responsiva e minimalista, sem backend nem bibliotecas JavaScript externas.

O progresso fica guardado em `localStorage` no dispositivo e navegador usados. Não é enviada informação para um servidor.

## Princípios de estudo usados

O site dá prioridade à prática de recuperação (tentar responder antes de rever), à distribuição das sessões ao longo do tempo, à alternância de temas e à explicação do raciocínio. Estas práticas são apoiadas pela literatura sobre técnicas de aprendizagem; não substituem um plano adaptado às necessidades de cada pessoa.

- Dunlosky, J. et al. (2013). *Improving Students’ Learning With Effective Learning Techniques*. [Psychological Science in the Public Interest, 14(1), 4–58](https://doi.org/10.1111/j.1539-6053.2013.01001.x).
- Roediger, H. L. & Karpicke, J. D. (2006). *Test-Enhanced Learning*. [Psychological Science, 17(3), 249–255](https://doi.org/10.1111/j.1467-9280.2006.01693.x).
- The Learning Scientists: [prática de recuperação](https://www.learningscientists.org/blog/2016/6/23-1), [prática espaçada](https://www.learningscientists.org/blog/2016/7/21-1) e [intercalação](https://www.learningscientists.org/blog/2016/8/11-1).

## Publicação

O site é estático e pode ser servido por GitHub Pages, Netlify ou qualquer alojamento de ficheiros estáticos. Para GitHub Pages, cria um repositório, envia estes ficheiros e ativa **Settings → Pages → Deploy from a branch**, selecionando a branch principal e a pasta raiz. Não é necessário gerar uma build.
