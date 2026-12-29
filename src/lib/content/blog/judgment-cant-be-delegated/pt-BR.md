---
title: 'Critério não se delega: como desenvolvo software com agentes de IA'
description: 'Como mantenho e inicio projetos, quais padrões de código sigo e por que escolhi esta metodologia e não outra.'
topics: ['Claude Code', 'Agent Skills', 'Methodology', 'Software Lifecycle', 'Implementation']
date: 2026-12-25
---

## Introdução

O medo de que a IA acabe com a nossa profissão costuma esconder outra coisa: a resistência a mudar de hábito. A comunidade está dividida entre quem vê o fim de uma opção de carreira e quem tenta se acomodar ao novo ritmo. Eu escolhi me adaptar, e este texto conta como estou fazendo isso.

Durante um tempo me agarrei ao orgulho de "escrever código de verdade", até lembrar que programar nunca foi memorizar sintaxe. Passamos anos pulando entre [GitHub](https://github.com), [StackOverflow](https://stackoverflow.com) e [Sourcegraph](https://sourcegraph.com/search) para montar peças que não tínhamos na cabeça. Agora essa referência chega na hora.

O risco real está em soltar o volante. Os agentes são excelentes em dar razão a você; se o repo não tem padrões, paradigmas ou uma arquitetura clara, eles repetem a bagunça até torná-la incontrolável. Em projetos para clientes, delegar às cegas é um erro. Passamos do chat no navegador para o terminal e depois para o editor. Custei a tirar essa venda, mas o ofício só mudou de velocidade. Não é preciso correr atrás de cada lançamento semanal: escolha um caminho, suas ferramentas e um fluxo que você consiga sustentar.

## Metodologia de software

Entre palestras e podcasts, topei com [Matt Pocock](https://github.com/mattpocock) ([AI Hero](https://aihero.dev)). Antes de existirem as *skills*, ele já defendia uma ideia incômoda: os agentes não são bons por si sós; você os torna úteis com regras explícitas e registrando cada erro que cometem.

Testei alternativas como RPI ou esquemas de *software factory* centrados em determinismo estrito, mas ainda não quero subir até lá. O que me interessa é o *human in the loop*, continuar dentro do ciclo e definir meu próprio determinismo sem perder o controle. Sobre essa base adaptei SDD e o SDLC tradicional, me apoiando nas *skills* de [mattpocock/skills](https://github.com/mattpocock/skills).

### Esclarecimento da ideia (Grill me)

`grill-me` fez sucesso porque obrigar o agente a interrogar a sua ideia clareia muito o terreno. A falha está em entregar a entrevista a ele. Quem manda é você; o agente é uma segunda voz. Você decide até onde ampliar o escopo e onde cortar.

Sessões que chegam a 50 ou 60 perguntas cansam qualquer um, mas quase ninguém se pergunta qual era o corte real. No ciclo de software, esta etapa só define o que você quer construir. Confundi-la com planejamento é o primeiro tropeço.

### Planejamento e especificações

A especificação (*spec*) resume o problema, as histórias de usuário e a solução. Não é um plano técnico passo a passo: ela esclarece o destino, embora *Implementation Decisions* sirva para delimitar como será resolvido.

Minha adaptação de `to-spec` se chama `writing-specs` e muda duas coisas:

1. **Zero dependências de setup:** funciona sem configuração prévia em qualquer repo.
2. **Idioma e *tracker* sem adivinhação:** escreve o corpo no idioma da conversa, mantém os títulos em inglês e pergunta qual gerenciador de tarefas usar, porque o GitHub nem sempre é o destino.

### Fragmentação em tickets

Dividir a *spec* em partes pequenas permite digerir as decisões técnicas que o agente vai tomando pelo caminho.

Em `to-tickets` eliminei a exigência de rodar `/setup-matt-pocock-skills` e adicionei um passo 5 que procura pistas no repo, resume o que encontrou e pergunta antes de presumir. Não pretendo "superar" o design original do Matt —ele o pensou para a cabeça dele—, só ajustar o meu.

### Implementação

Para executar tickets, montei minha própria versão de `implement` a partir de `implement` e `implement-spec` de [mattpocock/skills](https://github.com/mattpocock/skills), somando peças do [Superpowers](https://github.com/obra/superpowers) (execução de planos), a skill `architect` de [Lauren Tan / pstack](https://github.com/cursor/plugins/blob/main/plugins/pstack/skills/architect/SKILL.md) (design arquitetural) e [ECC](https://github.com/affaan-m/ecc) —mais especificamente [prp-implement.md](https://github.com/affaan-m/ecc/blob/main/commands/prp-implement.md), baseado nos PRPs de Wirasm—.

As mudanças miram diretamente a revisão humana:

- **Busca e leitura:** procura o *tracker* em `AGENTS.md`, `CLAUDE.md`, `docs/agents/issue-tracker.md` ou `git remote` —e, se algo não bate, pergunta—. Trata os tickets como somente leitura.
- **Fronteira de trabalho:** em specs ou planos com sub-tickets, mostra primeiro os que não têm bloqueadores, propõe por onde começar e pergunta se deve executar um ou a cadeia completa.
- **Dúvidas em uma rodada:** lê o código e os padrões antes de tocar em qualquer coisa; só pergunta o que o repo não resolve e custa caro reverter (ambiguidades, duas arquiteturas com seus *trade-offs* ou *seams* de teste).
- **Branches sem commits automáticos:** se está em `main`, abre uma branch segundo a convenção (consultando se há alterações não commitadas). Nunca faz *commit* nem abre PR: deixa o *diff* pronto para revisão.
- **TDD delimitado:** testa comportamento pela interface pública nos *seams* combinados, sem testes presos à implementação nem enchimento por cobertura. Se não há comportamento a demonstrar, omite o teste.
- **Fechamento e relatório:** quando a suíte passa, roda `code-review` (ou um subagente limpo) contra a *spec*, espera a decisão sobre quais achados corrigir e entrega um relatório breve no meu idioma com branch, testes, decisões tomadas pelo caminho e pendências.

## Anti-slop

Tudo se resume a critério. Um agente não traz de fábrica um conceito sólido de arquitetura, padrões ou limites; se você continuar pedindo mal as coisas, ele vai continuar escrevendo mal.

> "Você tem razão. E é assim que deve ser. Neste mundo em avanço constante, busque o que você gosta e adapte às suas preferências."
> — Joan Sebastián Castro García, respondendo a um colega

Compartilhar esse critério importa ainda mais se você consegue expressar o que pensa.

Em sua conversa com Matt Pocock ([LIVE: Poteto (creator of pstack) on shipping 1,000's of PR's a month at SpaceX](http://www.youtube.com/watch?v=MN9dGgmLyso)), Lauren Tan (*poteto*) levou o debate da *software factory* para uma cozinha Michelin: o valor não está em picar mais rápido, e sim em afiar facas, organizar estações e projetar o ambiente.

> "Como chef, você não está cozinhando tudo sozinho; está organizando a cozinha, cuidando dos ingredientes e respondendo pelo resultado final."
> — Lauren Tan (*poteto*), em conversa com Matt Pocock

Imagine cozinheiros robôs que jogam cascas no chão ou deixam frigideiras sujas: isso não se corrige com um manual de 50 páginas. É preciso ter balanças, termômetros, provas de sabor e estações separadas. Fomos promovidos a chefs: deixamos a espátula e o corte de tomates para decidir o que entra no cardápio, testar como a clientela responde e ajustar o menu. Quem está começando ainda precisa entender o que acontece por baixo, praticar construindo e revisar com critério para não depender às cegas.

Além disso, a equipe do Go defende em [The Go Blog: LLM Era](https://go.dev/blog/llm-era): o valor continua no critério de engenharia e nos sistemas que sustentam o código, não no volume de texto gerado.

### Padrões de código

Meu padrão base define o que o agente e eu mantemos em mente ao escrever e revisar. Um arquivo deve ser lido como um conto com uma narrativa por trás, não como um quebra-cabeça de peças soltas. Na cozinha, são as estações separadas e os termômetros antes de empratar.

- **KISS e DRY:** priorizo a solução mais simples que funcione, evito otimizações prematuras e extraio repetição real —não abstrações especulativas nem *copy-paste* que vai divergindo—.
- **Organização:** responsabilidade única por arquivo e divisões quando o tamanho ou as misturas dificultam a leitura.
- **Ordem do arquivo:** público em cima, privado embaixo; métodos junto do seu tipo e sem intercalar funções com seus *helpers*.
  1. *Imports* agrupados e ordenados (padrão, terceiros, internos)
  2. Constantes
  3. Tipos e estruturas
  4. API pública
  5. *Helpers* internos
- **Comentários:** zero comentários de enchimento. O código deve se explicar por nomes, tipos e estrutura. Só mantenho uma linha se algo externo (biblioteca, plataforma ou protocolo) obriga esse comportamento, além de licenças ou diretivas de ferramenta.

_*NOTA*: É uma base; ela se estende conforme o projeto por meio do feedback que veremos mais adiante._

### Padrões de testes

Eu me apoio em [Kent C. Dodds — Write Tests](https://kentcdodds.com/blog/write-tests), mas aperto mais o critério prático. Hoje os *unit tests* me parecem em grande medida dispensáveis: os agentes detectam por conta própria boa parte das falhas locais, enquanto integração e E2E envolvem o humano ao validar *features*, *bugs* e *refactors*.

- **A comporta:** antes de escrever um teste, nomeio o *bug* plausível que ele pegaria e que tipos, *linting* ou os demais testes deixariam passar. Zero testes novos é um resultado válido se justificado em uma linha. A cobertura é um mapa, nunca uma meta.
- **Nível padrão:** integração contra a interface pública e colaboradores reais; *mocks* só para o incontrolável (APIs externas, pagamentos, e-mail, tempo ou aleatoriedade). Unitário só se houver lógica complexa isolada que seja inviável cobrir por integração.
- **Testes válidos vs. rejeitados:** nome orientado a comportamento, expectativa independente e resistente ao *refactor*. Rejeito testes tautológicos, acoplados à implementação, de mera presença, redundantes ou inflados por cobertura.

### Regras

As regras traduzem o critério em restrições concretas por linguagem para barrar padrões de má prática antes que o agente os repita. Mantenho esse catálogo em [joansgarcia/skills — rules](https://github.com/joansgarcia/skills/tree/main/rules).

### Feedback

O feedback real não consiste em dar bronca no agente nem em inflar o `AGENTS.md` com promessas que ninguém lê. Se um agente repete o mesmo tropeço ou leva vinte chamadas procurando um arquivo, a falha está no ambiente, não na boa vontade dele. Por isso me identifico tanto com a abordagem do `/retro` de [Matt Pocock](https://aihero.dev/skills-retro): ler o registro da sessão difícil, isolar o atrito concreto e propor mudanças sem mexer no código às cegas.

Só o disparo quando a sessão doeu de verdade —um *bug* que passou, buscas eternas, um descuido do revisor— e sempre sob aprovação humana, porque *auto-hooks* agressivos também quebram mudanças boas. No meu fluxo, a ordem das peças importa:

- **Classificação antes de escrever:** o que é mecânico vai para um teste, *lint*, tipo ou *hook* que falhe de verdade; o que é critério vai para as normas do revisor (`CODING_STANDARDS.md`), nunca para engordar o `CLAUDE.md` nem fingir memória.
- **Poda e evidência:** se uma regra não nasceu de um momento real da sessão, é descartada; se uma restrição já não contribui, é apagada.

## Code Review

Deixar de revisar à mão o código de um agente ainda não faz sentido. A base de [Matt Pocock](https://aihero.dev/skills-code-review) separa **Standards** e **Spec** em subagentes limpos para evitar o viés de confirmação, somando a base de *smells* de Fowler, o pedido de revisão do [Superpowers](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md) e a abordagem da [Anthropic](https://github.com/anthropics/knowledge-work-plugins/blob/main/engineering/skills/code-review/SKILL.md).

Minha adaptação acrescenta um terceiro eixo, **Bugs**, porque me interessa caçar falhas que quebrem a produção antes de aprovar um *merge*:

- **Escopo limitado ao diff:** fixa base, arquivos tocados e intervalos; o que já existia só entra se a mudança o torna alcançável, e o que o *linter* já impõe é omitido.
- **Três subagentes em paralelo:** **Standards** (regras do repo e *smells*), **Spec** (cumprimento e *scope creep* em relação à especificação) e **Bugs** (nulos, *races*, *off-by-one*, segurança, desempenho e tipos).
- **Decisão humana no final:** uma única lista agrupada por eixo e severidade, sem inventar achados, e eu escolho o que corrigir antes de mexer na árvore.

## Conclusão

Os agentes de IA não substituem o critério; eles o deixam exposto. Os fundamentos hoje pesam mais do que nunca porque o código é o ambiente em que o agente trabalha. Como ele não tem memória real, um repositório descuidado acelera a bagunça e o obriga a repetir os mesmos erros.

Também não existe uma fórmula rígida para ler ou delegar. Em explorações rápidas ou MVPs pode fazer sentido não ler cada linha, mas quando o sistema cresce e você perde o modelo mental, tentar sair na base de *prompts* coloca você em uma espiral difícil de sustentar. Por isso também não é preciso comprar o hype nem o curso de $200 da vez: use o que servir para você, monte seu próprio critério e construa algo que faça sentido para o seu contexto.
