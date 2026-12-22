# Relações de significância na teoria dos conjuntos e as duas homologias

> Nota de revisão (2026-12-22): o ADR-022 substitui o trio de base desta nota. O trio de origem na teoria dos conjuntos é similitude (concordância entre elementos de um mesmo conjunto), homologia (entre elementos de conjuntos distintos) e equivalência (entre conjuntos distintos). A equivalência como equipotência (§3.1) permanece uma proposta de formalização, não a definição do whitepaper. A proposta de similitude como semelhança de conjuntos ordenados (§3.2) deixa de ser a definição de similitude; a simetria (§3.3) continua como proposta, fora do trio de base. Por isso, a cadeia de §3.4 (isomorfismo total ⇒ similitude ⇒ equivalência) fica suspensa até a nova definição de similitude ser aprovada.

**Autor da teoria:** Guilherme Gonçalves Machado
**Situação:** nota de teoria registrada em 21/12/2026 (ADR-020). Nada aqui foi implementado nem validado. As fórmulas marcadas como **[Proposta]** aguardam a aprovação do autor antes de virar código.
**Base:** "π√f(A): Uma Álgebra Hexarrelacional de Significância para Algoritmos" (v1, fev. 2026, DOI 10.5281/zenodo.18776401); Teoria da Inflexão Cognitiva Analógica (TICA, v0.1, maio de 2026), Seções 7.2 a 7.4; `docs/teoria/algebra-hexarrelacional-v2-motor-analogias.md`; ADR-018 e ADR-019.

---

## 1. Por que esta nota existe

A v1 da Álgebra foi escrita em interação com modelos de linguagem, e parte da intenção do autor se perdeu no caminho. Duas perdas foram identificadas em 21/12/2026 e confirmadas pelo autor:

1. **Três das seis relações de significância têm origem na teoria dos conjuntos:** similitude, equivalência e simetria. Na v1 e no código, elas receberam definições de outra natureza (semelhança de superfície, substituibilidade em contexto, transformação por grupo e comparação de escala).
2. **A analogia homológica se bifurca** em homologia biológica, por descendência de um ancestral comum, e homologia semiótica, por identidade de estrutura. Só a segunda foi formalizada (ADR-018) e implementada.

O autor também definiu que o HexaSign tem **duas funções**, e não uma: avaliar a significância de um par de objetos, como propõe a v1, e criar analogias, como faz o motor. As duas usam as mesmas seis relações.

## 2. As duas funções sobre o mesmo motor

Em ambas, o objeto é um par de domínios descritos como estruturas relacionais tipadas (v2, Definição 1), e a ligação entre eles é um mapeamento injetivo m: E_S ⇀ E_T entre entidades.

- **Avaliação.** O mapeamento é dado. O objetivo é que o motor devolva o perfil das seis relações e o diagnóstico. Hoje isso ainda não existe: `inferir` (v1) devolve mapeamento e inferências, e `inferirV2` devolve homologia (π, σ, ι) e inferências; nenhuma das duas expõe o perfil das seis relações. Expor esse perfil na avaliação é trabalho a fazer. Avaliar um único artefato, no sentido da v1 ("como as partes deste artefato se relacionam"), corresponde a mapear partes do mesmo artefato umas nas outras.
- **Criação.** O mapeamento é procurado. O motor devolve as melhores analogias segundo a modalidade pedida (heurística, funcional ou homológica). A operação já existe como `mapear` e `buscar`.

A leitura escalar f(A) e Π(A) = f(A)^(1/π) da v1 continua opcional e posterior (tarefa 8), apenas como leitura sobre o perfil, nunca como objetivo de busca.

## 3. As três relações da teoria dos conjuntos

### 3.1 Equivalência (equipotência)

**Sentido na teoria dos conjuntos.** Dois conjuntos são equivalentes (equipotentes) quando existe uma bijeção entre eles, isto é, uma correspondência um a um que não deixa sobra em nenhum dos lados. Em conjuntos finitos, isso equivale a terem a mesma quantidade de elementos.

**Como está hoje.** ρ₃ v1 e v2 medem a sobreposição de papéis (predicado e posição) entre entidades mapeadas, uma leitura de "substituibilidade". É útil, mas é outra relação.

**[Proposta] Formulação.** Com m um mapeamento injetivo:

- forma binária: S ≈ T quando m é total e sobrejetivo, ou seja, |dom m| = |E_S| = |E_T|;
- forma graduada: ρ₃ᶜ(m) = |dom m| / max(|E_S|, |E_T|), em [0, 1], que vale 1 exatamente quando m é bijeção.

**Observação honesta.** Em conjuntos finitos e sem tipos, a equipotência é fraca: depende só da contagem. Ela ganha conteúdo quando aplicada por tipo de entidade (equipotência por categoria declarada) e como condição necessária das relações mais fortes (Seção 3.4). **[Decisão do autor]** usar a forma por categoria quando o domínio declarar categorias.

### 3.2 Similitude (semelhança de conjuntos ordenados)

**Sentido na teoria dos conjuntos.** Dois conjuntos ordenados (S, <_S) e (T, <_T) são semelhantes quando existe uma bijeção f que preserva a ordem nos dois sentidos: x <_S y se e somente se f(x) <_T f(y). Conjuntos semelhantes têm o mesmo tipo de ordem.

**Como está hoje.** ρ₁ v1 mede a concordância de atributos entre entidades mapeadas, que é semelhança de superfície. A preservação de ordem já existe no código, mas escondida: é o componente "monótono" de ρ₄ (tau-b de Kendall sobre um atributo numérico), que mede exatamente se o mapeamento preserva a ordem induzida por esse atributo.

**[Proposta] Formulação.** A ordem de um domínio vem de uma de duas fontes, ambas declaradas:

- um predicado binário marcado como ordem estrita (irreflexivo e transitivo), por exemplo `precede`, `maior-que`, `deriva-de`;
- um atributo numérico, que induz ordem pelas posições.

Duas medidas ficam separadas, porque respondem a perguntas diferentes:

- **teste de semelhança (binário):** m é um isomorfismo de ordem, isto é, bijeção entre as entidades e preservação da ordem nos dois sentidos para todos os pares. Esse é o sentido estrito de Cantor;
- **escore de concordância (gradual):** ρ₁ᶜ(m) é a fração de pares de entidades mapeadas cuja comparação é preservada nos dois sentidos, contando empates como no tau-b.

O escore alto não implica o teste verdadeiro, porque o escore ignora entidades sem par e tolera pares discordantes. O perfil reporta as duas medidas por ordem declarada, além da média do escore entre as ordens avaliáveis. Sem ordem declarada, ambas são indefinidas.

A semelhança de superfície atual (ρ₁ v1) não desaparece: passa a ser leitura auxiliar da modalidade heurística da TICA (Seção 7.2), sob outro nome. **[Decisão do autor]** o nome dessa leitura auxiliar.

### 3.3 Simetria (relação simétrica)

**Sentido na teoria dos conjuntos.** Uma relação R é simétrica quando x R y implica y R x para todos os x e y.

**Como está hoje.** ρ₄ v1 e v2 combinam escala (razão constante entre atributos) e monotonia, sem relação com a propriedade de simetria. Os predicados do domínio já declaram se são simétricos (campo `simetrico`), mas isso só é usado na canonização.

**[Proposta] Formulação.** A simetria é medida sobre a própria analogia: a analogia de S para T é simétrica quando ela também vale de T para S. Com m⁻¹ o mapeamento inverso:

- π(S→T) é a preservação relacional na ida (já existe, ADR-018);
- π(T→S) é a preservação relacional na volta, calculada com m⁻¹ sobre as relações do alvo;
- ρ₄ᶜ(m) = min(π(S→T), π(T→S)) / max(π(S→T), π(T→S)), com ρ₄ᶜ = 1 quando as duas são iguais e indefinido quando ambas são zero.

A razão mede equilíbrio entre as direções, e não força da analogia: ida e volta com 10% de preservação dão ρ₄ᶜ = 1. Por isso o perfil mostra sempre os dois valores, π(S→T) e π(T→S), ao lado da razão, e nenhuma leitura usa a razão sozinha.

O código já calcula ida e volta em `detectarIsomorfismo` (`src/motor/relacoes/rho2-homologia.ts`), o que reduz o custo de implementação. O componente de escala atual sai de ρ₄ e fica disponível como leitura de proporção. **[Decisão do autor]** onde a proporção entra no perfil.

### 3.4 Ordem demonstrável entre as três

Na teoria dos conjuntos vale uma cadeia que pode ser demonstrada, ao contrário do Teorema 3.1 da v1:

isomorfismo total (homologia semiótica plena) ⇒ similitude (para toda ordem declarada) ⇒ equivalência.

A similitude é mais forte que a equivalência: toda semelhança é uma bijeção, mas nem toda bijeção preserva ordem. A v1 punha essa ordem invertida (ρ₃ ⇒ ρ₁), o que ajuda a explicar por que a cadeia não fechava. A simetria, por sua vez, não entra na cadeia: é uma propriedade da analogia, e não um grau dela.

## 4. As duas homologias

### 4.1 Homologia semiótica (por estrutura)

É a homologia já formalizada no ADR-018: preservação de relações (π), sustentação por inferências sistemáticas (σ) e ganho inferencial (ι = σ − π). Responde à pergunta "S e T têm a mesma estrutura?". Corresponde à analogia homológica da TICA (Seção 7.4).

### 4.2 Homologia biológica (por descendência)

Na biologia, duas estruturas são homólogas quando descendem de uma estrutura do mesmo ancestral comum, mesmo que hoje tenham formas e funções diferentes (o braço humano e a asa do morcego). Estruturas parecidas sem ancestral comum são análogas por convergência (a asa do morcego e a asa do inseto).

**[Proposta] Formulação.** Exige registrar a origem de cada domínio, o que o esquema atual não tem:

- no domínio, um campo opcional `ancestrais` com os identificadores dos domínios de que ele deriva;
- em cada entidade, um campo opcional `derivaDe` com o identificador da entidade de origem no domínio ancestral.

As derivações formam um grafo sem ciclos. Duas entidades x ∈ E_S e y ∈ E_T são homólogas por descendência quando as suas cadeias de origem se encontram numa mesma entidade ancestral. O grau é a fração de pares mapeados por m cujas cadeias se encontram, e o perfil informa também a profundidade do ancestral comum mais próximo.

Exemplos de uso: duas leis que derivam do mesmo artigo da Constituição; duas versões de um contrato com a mesma minuta de origem; dois programas que saíram do mesmo código original; duas traduções do mesmo texto.

### 4.3 Diagnóstico combinado

As duas homologias são eixos independentes, e o cruzamento é informativo:

Os campos de origem são opcionais. Origem desconhecida não é o mesmo que ausência de ancestral comum. Por isso, "sem ancestral comum" só vale quando os dois domínios registram as suas cadeias de origem até a raiz e essas cadeias não se encontram; essa é a evidência de origens independentes. Quando falta o registro de origem em qualquer dos lados, a leitura é "origem indeterminada".

| Mesma estrutura | Ancestral comum | Leitura |
|---|---|---|
| sim | sim | homologia plena: herdou e manteve a estrutura |
| sim | não, com origens independentes registradas | convergência: estrutura igual sem origem comum |
| sim | origem indeterminada | estrutura igual; origem não verificável |
| não | sim | divergência: origem comum, estrutura alterada |
| não | não, com origens independentes registradas | sem homologia |
| não | origem indeterminada | estrutura diferente; origem não verificável |

No direito, por exemplo, "divergência" sinaliza uma norma derivada que se afastou da norma de origem, e "convergência" sinaliza soluções iguais adotadas de forma independente.

## 5. Impacto e ordem de trabalho

- Nada do que está implementado muda por causa desta nota. A configuração v1, a trilha v2 e os resultados de H1 permanecem como estão (ADR-018, ADR-019).
- As formulações acima entram como **novas versões** de relação (por exemplo, `rho1-v3-semelhanca-de-ordem`), com configuração própria, e só depois da aprovação do autor.
- Antes de qualquer execução sobre casos de validação, um novo pré-registro (`validacao/criterios.v1.3.md`) precisa fixar critérios, casos e limiares, como exige `validacao/criterios.v1.2.md`.
- Ordem sugerida: (1) aprovação das fórmulas; (2) esquema com ordem declarada e campos de origem; (3) ρ₃ᶜ e ρ₄ᶜ, que reaproveitam código existente; (4) ρ₁ᶜ; (5) homologia por descendência e o diagnóstico combinado.

## Referências

- Cantor, G. Beiträge zur Begründung der transfiniten Mengenlehre. *Mathematische Annalen*, v. 46, p. 481-512, 1895; v. 49, p. 207-246, 1897.
- Gentner, D. Structure-mapping: a theoretical framework for analogy. *Cognitive Science*, v. 7, n. 2, p. 155-170, 1983.
- Owen, R. *On the Archetype and Homologies of the Vertebrate Skeleton*. London: John van Voorst, 1848.
- Machado, G. G. π√f(A): Uma Álgebra Hexarrelacional de Significância para Algoritmos. Zenodo, 2026. DOI 10.5281/zenodo.18776401.
- Machado, G. G. Teoria da Inflexão Cognitiva Analógica (TICA), v0.1. Zenodo, 2026.
