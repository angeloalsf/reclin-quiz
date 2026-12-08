// Banco de perguntas do simulado da banca — RECLin-PT.
// Formato: { cat, q, opcoes: [CORRETA, errada, errada, errada], exp }
// A primeira opção é sempre a correta; a ordem é embaralhada na tela.
// Trechos entre `crases` aparecem como código.

const CATEGORIAS = {
  problema: "Problema e objetivos",
  dados: "Dados e preparação",
  modelo: "Modelo e estratégias",
  protocolo: "Protocolo e avaliação",
  resultados: "Resultados",
  limitacoes: "Limitações e trabalhos futuros",
};

const PERGUNTAS = [
  // ───────────── Problema e objetivos ─────────────
  {
    cat: "problema",
    q: "Qual é a pergunta de pesquisa do trabalho?",
    opcoes: [
      "Como desenvolver o RECLin-PT para a extração de relações clínicas em português no SemClinBr, com ênfase na identificação de relações de negação?",
      "Como reconhecer automaticamente entidades clínicas em notas em português usando modelos de linguagem de grande porte?",
      "Qual encoder pré-treinado em português obtém a maior acurácia na classificação de notas clínicas por especialidade?",
      "Como detectar a presença de negação em frases clínicas, independentemente do conceito negado?",
    ],
    exp: "A pergunta é sobre desenvolver o RECLin-PT (extração de relações) no SemClinBr com ênfase em `negation_of`. O NER automático e a detecção de negação isolada não são o objeto do trabalho.",
  },
  {
    cat: "problema",
    q: "Por que não basta fazer reconhecimento de entidades (NER) para tratar a negação clínica?",
    opcoes: [
      "Porque o NER identifica \"sem\" e \"febre\" como entidades, mas não diz que é a febre que está sendo negada; ligar a negação ao conceito é papel da extração de relações.",
      "Porque o NER não funciona em português, e por isso a extração de relações o substitui.",
      "Porque o NER só reconhece doenças, e as expressões de negação não são entidades no SemClinBr.",
      "Porque o NER exige dados anotados e a extração de relações não exige.",
    ],
    exp: "No exemplo \"paciente sem febre\", as duas menções isoladas não informam qual conceito está sob o escopo da negação. Em um documento com várias negações, cada uma ligada a um conceito diferente, é a RE que faz essa articulação.",
  },
  {
    cat: "problema",
    q: "O RECLin-PT realiza o reconhecimento automático das entidades?",
    opcoes: [
      "Não. Ele opera sobre as entidades já anotadas no SemClinBr; integrar um NER automático é trabalho futuro.",
      "Sim, usa o ClinptHyb para reconhecer as entidades antes de classificar as relações.",
      "Sim, o mesmo encoder faz NER e RE em um único modelo conjunto.",
      "Parcialmente: reconhece apenas as expressões de negação e usa as demais entidades anotadas.",
    ],
    exp: "A tarefa foi formulada como classificação de pares de entidades já anotadas. Por isso os resultados descrevem a RE em condições ideais de entrada e não são comparáveis a sistemas ponta a ponta.",
  },
  {
    cat: "problema",
    q: "Em quais rótulos cada par de entidades é classificado?",
    opcoes: [
      "`negation_of`, `associated_with` e `no_relation`.",
      "`negation_of`, `affirmation_of` e `uncertain`.",
      "`negated` e `not_negated`.",
      "Nos cinco subtipos de associação da UMLS mais `negation_of`.",
    ],
    exp: "São três rótulos. `no_relation` não vem da anotação: é atribuído aos pares candidatos que não constam nas relações anotadas.",
  },
  {
    cat: "problema",
    q: "Por que a ênfase do trabalho está na relação `negation_of`?",
    opcoes: [
      "Porque tratar como presente um achado que o texto nega pode inverter a interpretação de um prontuário.",
      "Porque é a classe mais frequente do corpus, o que facilita o treinamento.",
      "Porque é a única relação anotada de forma consistente no SemClinBr.",
      "Porque a classe `associated_with` não pode ser aprendida por modelos BERT.",
    ],
    exp: "A negação tem alto impacto clínico. Ela é, na verdade, a classe minoritária entre as relações (14,02%).",
  },
  {
    cat: "problema",
    q: "Como o trabalho caracteriza o próprio estudo?",
    opcoes: [
      "Exploratório: decisões tomadas no DEV com uma única semente, comparações tratadas como descritivas e o TEST usado uma vez, só para estimar o desempenho da configuração final.",
      "Confirmatório: as três questões são hipóteses testadas no conjunto de teste com correção para comparações múltiplas.",
      "Um estudo clínico de validação do modelo em ambiente hospitalar.",
      "Uma replicação exata de um trabalho anterior em inglês.",
    ],
    exp: "Nenhuma das questões Q1–Q3 é tratada como hipótese confirmatória. As respostas são indícios que orientam a configuração do modelo.",
  },
  {
    cat: "problema",
    q: "O que a questão Q3 investiga?",
    opcoes: [
      "Se o pré-treinamento do encoder em textos clínicos oferece vantagem, nesta tarefa, sobre o pré-treinamento em domínio geral.",
      "Se separar em dois estágios a decisão de existência e de tipo da relação melhora `negation_of`.",
      "Se ler explicitamente as representações das duas entidades melhora a extração.",
      "Se modelos de grande porte superam os modelos de porte base.",
    ],
    exp: "Q1 é a estratégia de decisão (Two-Stage), Q2 é a representação do par (Pair-Aware) e Q3 é o encoder (clínico × geral). Modelos de grande porte ficaram fora do escopo.",
  },
  {
    cat: "problema",
    q: "Por que examinar o encoder em vez de simplesmente assumir que um modelo clínico é melhor?",
    opcoes: [
      "Porque o ganho do domínio não é automático (em inglês, Lin et al. 2020 viram o BERT sem adaptação ir melhor na negação) e nenhum trabalho revisado isola esse efeito na RE em português.",
      "Porque os modelos clínicos em português não são públicos.",
      "Porque o BERTimbau foi treinado com o próprio SemClinBr.",
      "Porque a banca exigiu a comparação com três modelos.",
    ],
    exp: "A comparação clínico × geral no SemClinBr havia sido feita para NER (Almeida 2026), mas não para a etapa de relações. Essa é a lacuna que a Q3 examina.",
  },
  {
    cat: "problema",
    q: "Com quais trabalhos do campus o TCC dialoga diretamente?",
    opcoes: [
      "Torres (2024) e Ramos (2025), sobre reconhecimento de entidades clínicas, que apontavam a extração de relações como continuidade.",
      "Nenhum; é o primeiro trabalho do grupo em PLN clínico.",
      "Trabalhos de detecção de fraude em dados do DATASUS.",
      "Trabalhos de tradução automática de prontuários.",
    ],
    exp: "O TCC dá continuidade às pesquisas em NER clínico de Torres (2024) e Ramos (ClinptHyb, 2025).",
  },

  // ───────────── Dados e preparação ─────────────
  {
    cat: "dados",
    q: "Qual é o corpus usado e quantos documentos ele tem?",
    opcoes: [
      "O SemClinBr, com 1 000 documentos clínicos de múltiplas instituições e especialidades.",
      "O MIMIC-III traduzido para o português, com 50 000 notas.",
      "Notas do SIH-SUS do DATASUS, com 10 000 internações.",
      "O SemClinBr, com 100 documentos anotados por especialistas.",
    ],
    exp: "O SemClinBr é o primeiro corpus clínico anotado semanticamente para o português. A partição usa 800 documentos no treino, 100 no DEV e 100 no TEST.",
  },
  {
    cat: "dados",
    q: "Qual a proporção de relações `negation_of` entre as relações anotadas?",
    opcoes: [
      "Cerca de 14%: 1 606 de 11 458 relações.",
      "Cerca de 50%, o corpus é balanceado entre as duas relações.",
      "Cerca de 86%: a maioria das relações é de negação.",
      "Menos de 1%.",
    ],
    exp: "Das 11 458 relações dos XML, 9 852 são `associated_with` e 1 606 (14,02%) são `negation_of`. O artigo do SemClinBr relata 11 263; parte da diferença são registros repetidos nos arquivos.",
  },
  {
    cat: "dados",
    q: "Como os dados foram particionados, e por quê?",
    opcoes: [
      "80/10/10 por documento, estratificado pela presença de `negation_of`, com semente 42, para evitar vazamento entre partições.",
      "80/10/10 por relação, sorteando cada par independentemente, para maximizar o número de exemplos.",
      "Validação cruzada em 10 dobras, sem conjunto de teste reservado.",
      "Por instituição de origem, para medir generalização entre hospitais.",
    ],
    exp: "Relações do mesmo documento compartilham vocabulário e trechos; dividi-las entre partições inflaria as métricas. A partição é única e foi congelada com SHA-256 no manifesto.",
  },
  {
    cat: "dados",
    q: "Qual era o problema de alinhamento dos deslocamentos (offsets) e como foi resolvido?",
    opcoes: [
      "Parte dos offsets foi calculada com quebras de linha de dois caracteres; a regra preserva os offsets e ajusta o texto, trocando cada quebra por dois espaços nesses documentos (421 de 1 000).",
      "Os offsets estavam em bytes UTF-8; foram convertidos para caracteres.",
      "Os offsets foram recalculados buscando no texto o trecho de cada anotação, como em Ramos (2025).",
      "As entidades desalinhadas foram descartadas do corpus.",
    ],
    exp: "Buscar o trecho no texto seria ambíguo quando ele se repete e erraria 2 223 entidades do treino. Nenhuma anotação foi descartada; só 26 anomalias da própria fonte foram mantidas e registradas.",
  },
  {
    cat: "dados",
    q: "O que é o `max_gap` e qual valor foi usado?",
    opcoes: [
      "A distância máxima, em caracteres, entre as duas entidades para o par virar candidato; 25 caracteres.",
      "O número máximo de tokens da janela de entrada; 25 tokens.",
      "O número máximo de épocas sem melhora antes da parada antecipada; 25.",
      "A distância máxima, em palavras, entre a negação e o conceito; 25 palavras.",
    ],
    exp: "Só pares a até 25 caracteres (distância zero quando se tocam ou se sobrepõem) são gerados como candidatos. A janela de texto do modelo é outra coisa: ±128 caracteres e até 128 tokens.",
  },
  {
    cat: "dados",
    q: "O que fundamenta a escolha `max_gap = 25`?",
    opcoes: [
      "A distribuição das distâncias: em `negation_of` a mediana é 1 caractere e só 1,87% passam de 25; `associated_with` tem cauda mais longa (mediana 4, 9,89% acima de 25).",
      "Foi o valor que maximizou o F1 de `negation_of` no conjunto de teste.",
      "Foi o valor que maximizou o macro-F1 no DEV após treinar com vários valores.",
      "É o padrão do BERT para relações intrassentenciais.",
    ],
    exp: "A decisão usou só anotações, não predições ou métricas de modelos. Janelas de 20, 25 e 30 deixariam fora 11,7%, 8,9% e 7,0% das relações (treino + DEV).",
  },
  {
    cat: "dados",
    q: "O `max_gap` foi definido usando informação do teste?",
    opcoes: [
      "Sim, com as distâncias das relações anotadas do corpus completo; mas só anotações, igual para todos os sistemas, e a conferência só com treino e DEV leva ao mesmo valor. A ameaça é limitada, não eliminada.",
      "Não, foi definido só com o treinamento desde o início.",
      "Sim, foi escolhido pelo F1 dos modelos no teste.",
      "Não houve definição: todos os pares do documento são candidatos.",
    ],
    exp: "O TCC reconhece isso como limitação dos dados. É uma pergunta típica de banca sobre vazamento; a resposta é admitir o fato e mostrar por que o impacto é limitado.",
  },
  {
    cat: "dados",
    q: "Como os exemplos de `no_relation` são obtidos, já que o SemClinBr só anota relações positivas?",
    opcoes: [
      "Todo par candidato (dentro do `max_gap`) que não está entre as relações anotadas recebe `no_relation`, supondo que a anotação é completa.",
      "Um anotador marcou manualmente pares sem relação.",
      "Pares aleatórios de documentos diferentes são usados como negativos.",
      "O próprio modelo gera os negativos durante o treinamento.",
    ],
    exp: "Essa suposição nem sempre vale: cerca de 37% das entidades `Negation` não participam de nenhuma `negation_of` anotada, então parte dos `no_relation` pode ser relação omitida.",
  },
  {
    cat: "dados",
    q: "Qual a diferença entre cobertura e revocação no trabalho?",
    opcoes: [
      "Cobertura é a fração das relações anotadas que viram candidatas; a revocação reportada é sobre os candidatos. A revocação sobre as relações anotadas é o produto das duas.",
      "São sinônimos; o texto usa os dois termos indistintamente.",
      "Cobertura é medida no TEST e revocação no DEV.",
      "Cobertura é a precisão do filtro léxico.",
    ],
    exp: "No DEV, 3 dos 153 pares `negation_of` ficam fora da janela (teto de revocação). No TEST, as 152 relações estão todas entre os candidatos.",
  },
  {
    cat: "dados",
    q: "Quão desbalanceados são os pares candidatos no DEV, e como isso foi tratado?",
    opcoes: [
      "95,21% são `no_relation` (18 151 de 19 064); tratado com perda ponderada pelo inverso da frequência e macro-F1 na seleção de época.",
      "50% de cada classe, pois os negativos foram subamostrados.",
      "Cerca de 70% `associated_with`; tratado com sobreamostragem (SMOTE).",
      "Não há desbalanceamento relevante entre os candidatos.",
    ],
    exp: "No DEV há 150 pares candidatos `negation_of` e 763 `associated_with`. O desbalanceamento vem da combinatória dos pares. A configuração final, porém, é treinada sem ponderação.",
  },
  {
    cat: "dados",
    q: "O que o trabalho encontrou sobre documentos quase duplicados?",
    opcoes: [
      "Três notas do teste são cópias de notas do treinamento; a partição foi mantida por custo, e sem elas o F1 de `negation_of` no TEST passa de 0,856 para 0,851.",
      "Nenhuma duplicata foi encontrada.",
      "Metade do teste era duplicada e foi substituída antes da avaliação.",
      "As duplicatas foram removidas, o que reduziu o corpus para 950 documentos.",
    ],
    exp: "O detector achou sete pares de documentos idênticos a menos de espaços. Em três, uma cópia está no treino e a outra no teste; somam 5 das 152 negações do teste.",
  },
  {
    cat: "dados",
    q: "Por que o tipo semântico das entidades (ex.: `Negation`) não entra na entrada do modelo?",
    opcoes: [
      "Porque o tipo `Negation` identifica a própria pista de negação: seria um atalho vindo da anotação, indisponível com NER automático.",
      "Porque o SemClinBr não anota tipos semânticos.",
      "Porque o BERT não aceita informação além do texto.",
      "Porque os tipos pioraram o F1 em um experimento no teste.",
    ],
    exp: "Os controles diagnósticos mostraram que o tipo entregaria quase toda a identificação da pista; a dificuldade real está em escolher o alvo da negação. Tipos previstos por um NER são uma entrada legítima para trabalhos futuros.",
  },
  {
    cat: "dados",
    q: "A semente 42 gerou uma partição típica?",
    opcoes: [
      "Para `negation_of`, sim (DEV no percentil 47 e TEST no 28 em 200 sementes); para `associated_with`, resultou em poucas relações no DEV e muitas no teste.",
      "Sim, em todas as classes ficou exatamente na mediana.",
      "Não foi verificado.",
      "Não; por isso a partição foi refeita com a semente 43.",
    ],
    exp: "O mesmo algoritmo foi rodado com 200 sementes, sem alterar a partição congelada, só para dimensionar o efeito da semente.",
  },

  // ───────────── Modelo e estratégias ─────────────
  {
    cat: "modelo",
    q: "Como um par de entidades é apresentado ao modelo?",
    opcoes: [
      "Como uma janela de ±128 caracteres do texto, com marcadores `[E1]…[/E1]` e `[E2]…[/E2]` registrados como tokens especiais.",
      "Como os dois vetores de palavra das entidades, sem contexto.",
      "Como a nota inteira, com as entidades em negrito.",
      "Como o par de tipos semânticos UMLS das entidades.",
    ],
    exp: "A matriz de embeddings é redimensionada para dar um vetor próprio a cada um dos quatro marcadores, aprendido no ajuste fino. A entrada tem até 128 tokens.",
  },
  {
    cat: "modelo",
    q: "Os marcadores de entidade carregam informação semântica?",
    opcoes: [
      "Não. São posicionais: indicam quais trechos formam o par e qual é o primeiro argumento, sem o tipo da entidade.",
      "Sim, há um marcador diferente para cada tipo UMLS.",
      "Sim, o marcador de `e1` indica se a entidade é uma negação.",
      "Não há marcadores; a posição é passada por um vetor numérico.",
    ],
    exp: "O modelo precisa inferir a natureza de cada entidade a partir do texto.",
  },
  {
    cat: "modelo",
    q: "Quando `e2` aparece antes de `e1` no texto, como a direção da relação é preservada?",
    opcoes: [
      "Pela identidade dos marcadores: a sequência começa por `[E2]`, mas cada entidade mantém o seu marcador.",
      "Os marcadores sempre seguem a ordem do texto, e a direção é perdida.",
      "O par é invertido e reclassificado na ordem do texto.",
      "Pares com `e2` antes de `e1` são descartados.",
    ],
    exp: "A direção importa: na `negation_of`, ela vai quase sempre da expressão de negação para o conceito negado.",
  },
  {
    cat: "modelo",
    q: "O que é a arquitetura Pair-Aware Linear?",
    opcoes: [
      "Uma cabeça que concatena os estados da última camada em `[CLS]`, `[E1]` e `[E2]`, aplica dropout e projeta nas três classes com uma camada linear (3d → 3).",
      "Dois encoders, um para cada entidade, combinados por atenção cruzada.",
      "Um classificador de sequência que usa só o `[CLS]` passado pelo pooler.",
      "Uma cabeça com uma camada oculta GELU sobre o `[CLS]`.",
    ],
    exp: "O `[CLS]` resume a janela e os marcadores representam cada argumento no contexto. A versão com camada oculta é a Pair-Aware MLP, variante exploratória.",
  },
  {
    cat: "modelo",
    q: "A Pair-Aware Linear é uma técnica nova?",
    opcoes: [
      "Não. É a variante entity start de Soares et al. (2019) com o `[CLS]` mantido, combinação que também aparece no R-BERT; a contribuição está na avaliação no SemClinBr.",
      "Sim, é uma arquitetura original proposta neste trabalho.",
      "Sim, é uma adaptação inédita do Two-Stage para o português.",
      "Não, é o BERT original sem nenhuma alteração na cabeça.",
    ],
    exp: "O nome designa a configuração avaliada. Assumir isso abertamente evita uma crítica fácil da banca sobre originalidade.",
  },
  {
    cat: "modelo",
    q: "Em que a Pair-Aware Linear difere do baseline?",
    opcoes: [
      "O baseline usa só o `[CLS]` passado pelo pooler (camada densa + tanh); a Pair-Aware lê também `[E1]` e `[E2]` e toma o `[CLS]` direto da última camada.",
      "O baseline usa outro encoder e outra partição.",
      "O baseline não usa marcadores de entidade na entrada.",
      "O baseline é treinado por 10 épocas e a Pair-Aware por 3.",
    ],
    exp: "Entrada, partição, candidatos, otimização e semente são os mesmos. Por haver duas diferenças na cabeça, uma ablação separou o efeito dos marcadores do efeito do pooler.",
  },
  {
    cat: "modelo",
    q: "O que a ablação dos marcadores e do pooler mostrou?",
    opcoes: [
      "Que a vantagem da Pair-Aware sobre o baseline vem da leitura dos marcadores.",
      "Que a vantagem vem só de retirar o pooler.",
      "Que os marcadores pioram o desempenho.",
      "Que não há diferença entre as cabeças.",
    ],
    exp: "É uma ablação exploratória com o BioBERTpt-all e uma semente, então o efeito não pode ser separado da variação do treinamento.",
  },
  {
    cat: "modelo",
    q: "Como funciona o Two-Stage?",
    opcoes: [
      "Estágio 1 decide se há relação; se a probabilidade ≥ τ, o estágio 2 decide entre `negation_of` e `associated_with`; os demais pares viram `no_relation`.",
      "Estágio 1 detecta as entidades e estágio 2 classifica as relações.",
      "Dois modelos idênticos votam e o empate vira `no_relation`.",
      "Estágio 1 treina no DEV e estágio 2 no treino.",
    ],
    exp: "Cada estágio tem ajuste fino próprio a partir dos pesos originais, com métrica de seleção própria. Por isso não há otimização conjunta.",
  },
  {
    cat: "modelo",
    q: "Por que o Two-Stage, estratégia em foco no plano inicial, não foi adotado?",
    opcoes: [
      "Não teve ganho suficiente para justificar dois classificadores e um limiar escolhido no DEV; com os BioBERTpt, τ = 0,95 ficou no extremo da grade e sacrificou `associated_with`.",
      "Porque não convergiu em nenhum encoder.",
      "Porque teve F1 de `negation_of` muito inferior ao baseline.",
      "Porque o código não ficou pronto a tempo.",
    ],
    exp: "Seu F1 de `negation_of` foi próximo ao da Pair-Aware, sem diferença detectada, mas é otimista porque τ foi escolhido no mesmo DEV. Um critério por macro-F1 teria escolhido τ = 0,90.",
  },
  {
    cat: "modelo",
    q: "Quais encoders foram comparados?",
    opcoes: [
      "BioBERTpt-all (referência), BioBERTpt-clin e BERTimbau-base.",
      "BERTimbau-large, GPT-4 e Llama.",
      "BioBERT (inglês), ClinicalBERT e mBERT.",
      "Somente o BioBERTpt-all.",
    ],
    exp: "Dois clínicos e um de domínio geral, todos de porte base. O BioBERTpt-clin isola o material de adaptação dentro do domínio clínico; o BERTimbau isola o domínio.",
  },
  {
    cat: "modelo",
    q: "Por que os BioBERTpt têm mais parâmetros (177,9 M) que o BERTimbau-base (108,9 M)?",
    opcoes: [
      "A arquitetura é a mesma (porte base); a diferença vem do vocabulário, cerca de quatro vezes maior nos BioBERTpt.",
      "Os BioBERTpt têm 24 camadas e o BERTimbau 12.",
      "Os BioBERTpt incluem uma cabeça de classificação pré-treinada.",
      "Porque os BioBERTpt são modelos large.",
    ],
    exp: "O BERTimbau tem cerca de 61% dos parâmetros, o que pode significar menor custo de inferência (não medido no trabalho).",
  },
  {
    cat: "modelo",
    q: "Qual a configuração de treinamento comum às estratégias?",
    opcoes: [
      "AdamW com taxa 2×10⁻⁵, weight decay 0,01, lote 64, 3 épocas sem parada antecipada, época escolhida pelo macro-F1 no DEV, semente 42.",
      "SGD com taxa 0,1, lote 8, 50 épocas com parada antecipada no TEST.",
      "Adam com taxa 1×10⁻³, lote 256, 1 época, sem seleção de época.",
      "AdamW com congelamento do encoder e treino só da cabeça.",
    ],
    exp: "Todos os pesos do encoder são atualizados. O estágio 2 do Two-Stage usa 10 épocas e critério próprio.",
  },
  {
    cat: "modelo",
    q: "Para que serve o baseline com limiar ajustado?",
    opcoes: [
      "Para separar o efeito da arquitetura do efeito de simplesmente ajustar um limiar no DEV, já que o Two-Stage também usa limiar.",
      "Para calibrar as probabilidades com temperature scaling.",
      "Para substituir o baseline no conjunto de teste.",
      "Para gerar os negativos do treinamento.",
    ],
    exp: "Não há novo treinamento: aplica-se um limiar t sobre Pr(`negation_of`) às probabilidades do baseline. O nome não implica calibração das probabilidades.",
  },
  {
    cat: "modelo",
    q: "O que o filtro léxico pode melhorar?",
    opcoes: [
      "Só a precisão de `negation_of`, nunca a revocação: ele apenas rebaixa para `no_relation` predições cujo `e1` não está no léxico.",
      "Só a revocação, pois adiciona negações que o modelo perdeu.",
      "Precisão e revocação ao mesmo tempo.",
      "O F1 de `associated_with`.",
    ],
    exp: "O léxico tem 8 formas, induzidas só do treino por validação cruzada, sem modelos nem DEV. A frequência mínima ficou no extremo da grade.",
  },
  {
    cat: "modelo",
    q: "O que a variante Pair-Aware MLP mostrou?",
    opcoes: [
      "Não trouxe ganho, o que favorece a cabeça linear, mais simples.",
      "Superou com folga a linear e virou a configuração final.",
      "Não convergiu.",
      "Foi avaliada no teste e descartada.",
    ],
    exp: "Foi desenvolvida depois do protocolo e treinada só com o BioBERTpt-all.",
  },

  // ───────────── Protocolo e avaliação ─────────────
  {
    cat: "protocolo",
    q: "Qual é a métrica primária do trabalho?",
    opcoes: [
      "O F1 de `negation_of`.",
      "A acurácia global.",
      "O macro-F1.",
      "O MCC multiclasse.",
    ],
    exp: "O macro-F1 resume as três classes e é o critério de seleção de época; o MCC é reportado como complemento.",
  },
  {
    cat: "protocolo",
    q: "Por que não usar acurácia para avaliar?",
    opcoes: [
      "Com cerca de 95% dos pares em `no_relation`, um modelo que nunca prevê relação teria acurácia alta; F1 por classe e macro-F1 não escondem as classes minoritárias.",
      "Porque a acurácia não pode ser calculada em problemas com três classes.",
      "Porque a acurácia exige um conjunto de teste maior.",
      "Porque a acurácia só vale para modelos lineares.",
    ],
    exp: "O macro-F1 dá o mesmo peso às três classes e penaliza quem negligencia as minoritárias.",
  },
  {
    cat: "protocolo",
    q: "Como o conjunto de teste foi protegido?",
    opcoes: [
      "Avaliado uma única vez, só para a configuração final congelada; o código recusa a avaliação sem registro de congelamento (hashes da configuração, das predições do DEV e dos pesos) e recusa uma segunda avaliação.",
      "Foi usado para escolher a época, mas não o limiar.",
      "Foi avaliado para cada estratégia e o melhor resultado foi reportado.",
      "Não houve conjunto de teste; só DEV.",
    ],
    exp: "A configuração final foi congelada em 24/11/2026 e avaliada uma vez. Nenhuma predição ou métrica do TEST foi usada para escolher algo.",
  },
  {
    cat: "protocolo",
    q: "Que testes estatísticos foram usados para comparar sistemas?",
    opcoes: [
      "McNemar (binomial exato) e bootstrap pareado, por candidato e por documento, sobre as predições salvas.",
      "Teste t de Student entre médias de várias sementes.",
      "ANOVA entre os três encoders.",
      "Nenhum; as comparações são só pelos valores pontuais.",
    ],
    exp: "O McNemar incide sobre o acerto global e é dominado pela classe majoritária; o bootstrap mede diretamente as diferenças em F1 de `negation_of`, F1 de `associated_with` e macro-F1.",
  },
  {
    cat: "protocolo",
    q: "Por que fazer o bootstrap também por documento?",
    opcoes: [
      "Porque pares do mesmo documento compartilham texto e anotador e não são independentes; reamostrar documentos inteiros dá intervalos mais honestos (mais largos).",
      "Porque o bootstrap por candidato não pode ser calculado com 19 mil pares.",
      "Porque o protocolo proibia o bootstrap por candidato.",
      "Para aumentar artificialmente a significância.",
    ],
    exp: "No DEV, são reamostrados os 98 documentos que têm pares candidatos. As conclusões se apoiam nas diferenças detectadas nos dois níveis.",
  },
  {
    cat: "protocolo",
    q: "O que significa uma diferença \"detectada\" no texto?",
    opcoes: [
      "Que o intervalo de confiança de 95% do bootstrap pareado exclui o zero.",
      "Que a diferença pontual é maior que 0,05.",
      "Que o p-valor do McNemar é menor que 0,5.",
      "Que a diferença apareceu também no teste.",
    ],
    exp: "Como há uma só semente, os intervalos medem só a incerteza sobre os exemplos, não a variação entre treinamentos.",
  },
  {
    cat: "protocolo",
    q: "Por que foi usada apenas uma semente de treinamento?",
    opcoes: [
      "Custo computacional: 16 treinamentos (mais o de cinco épocas), cerca de uma hora por época numa GPU T4 no Colab; mais sementes multiplicariam esse custo.",
      "Porque com a semente fixa o resultado é sempre o mesmo, independentemente da semente.",
      "Porque o protocolo proibia mais sementes.",
      "Porque outras sementes deram resultados piores e foram descartadas.",
    ],
    exp: "A consequência, assumida como limitação, é que o efeito da estratégia e do encoder não pode ser separado da variação do treinamento.",
  },
  {
    cat: "protocolo",
    q: "Por que os resultados do Two-Stage e do baseline com limiar ajustado no DEV são otimistas?",
    opcoes: [
      "Porque os seus limiares foram escolhidos no mesmo DEV em que são medidos.",
      "Porque foram treinados com mais dados.",
      "Porque usaram o teste na seleção.",
      "Porque usam um encoder maior.",
    ],
    exp: "O mesmo vale para a configuração final no DEV: seu limiar t também foi escolhido ali.",
  },
  {
    cat: "protocolo",
    q: "A escolha da Pair-Aware Linear como arquitetura do RECLin-PT foi confirmatória?",
    opcoes: [
      "Não. Ela foi registrada depois de conhecidos os resultados do DEV, então não constitui evidência confirmatória.",
      "Sim, estava pré-registrada no protocolo antes de qualquer treino.",
      "Sim, foi escolhida pelo desempenho no teste.",
      "Sim, foi sorteada entre as estratégias.",
    ],
    exp: "O protocolo inicial tinha o Two-Stage como foco. A configuração da Pair-Aware Linear foi fixada antes do seu treino, mas o papel de arquitetura adotada foi registrado depois dos resultados.",
  },
  {
    cat: "protocolo",
    q: "Como a época de treinamento é escolhida?",
    opcoes: [
      "Ao fim de cada época o modelo é avaliado no DEV, e os pesos da época de maior macro-F1 são restaurados (estratégias de três rótulos).",
      "Pela menor perda de treinamento.",
      "Pelo maior F1 no teste.",
      "Sempre a primeira época, para evitar overfitting.",
    ],
    exp: "Em todas as execuções de três rótulos, a última época permitida foi a selecionada, o que é uma limitação reconhecida.",
  },

  // ───────────── Resultados ─────────────
  {
    cat: "resultados",
    q: "Como a Pair-Aware Linear se saiu frente ao baseline no DEV?",
    opcoes: [
      "Teve F1 de `negation_of` e macro-F1 maiores nos três encoders; na classe-alvo, a diferença só foi detectada com o BioBERTpt-all. No macro-F1 e em `associated_with`, foi detectada nos três.",
      "Foi melhor em todas as métricas com diferença detectada em todos os encoders.",
      "Foi pior que o baseline em `negation_of`.",
      "Empatou exatamente em todas as métricas.",
    ],
    exp: "O padrão é compatível com a leitura explícita do par reduzir falsos positivos de `associated_with` sem perder revocação de `negation_of`.",
  },
  {
    cat: "resultados",
    q: "O pré-treinamento clínico trouxe vantagem na identificação da negação?",
    opcoes: [
      "Não foi confirmada: nenhuma das nove comparações entre encoders no F1 de `negation_of` detectou diferença, e o encoder com maior valor varia entre estratégias.",
      "Sim, o BioBERTpt-all foi significativamente melhor em todas as estratégias.",
      "Sim, o BioBERTpt-clin superou os demais em `negation_of`.",
      "Não; o BERTimbau foi significativamente melhor.",
    ],
    exp: "Diferenças detectadas entre encoders apareceram fora da classe-alvo, favorecendo o BioBERTpt-clin em `associated_with`.",
  },
  {
    cat: "resultados",
    q: "Que hipóteses o trabalho levanta para a ausência de vantagem do encoder clínico?",
    opcoes: [
      "Linguística: a negação é muito lexicalizada e local (mediana de 1 caractere). Estrutural: a delimitação e a direção dos pares são dadas igualmente a todos. Nenhuma foi testada.",
      "Que o BioBERTpt está corrompido.",
      "Que o BERTimbau viu o SemClinBr no pré-treinamento.",
      "Que o corpus tem poucas negações para treinar qualquer modelo.",
    ],
    exp: "Testá-las exigiria analisar os erros por tipo de gatilho e por distância, o que está nos trabalhos futuros.",
  },
  {
    cat: "resultados",
    q: "Por que o BioBERTpt-all foi mantido como encoder de referência?",
    opcoes: [
      "Porque estava fixado no protocolo, nenhuma diferença foi detectada na métrica primária, e a vantagem do BioBERTpt-clin está em `associated_with`, a classe de anotação mais ruidosa.",
      "Porque foi significativamente o melhor em `negation_of`.",
      "Porque é o menor modelo.",
      "Porque o BERTimbau não suporta marcadores de entidade.",
    ],
    exp: "Se nenhuma diferença é detectada, não há evidência para trocar o encoder pré-registrado.",
  },
  {
    cat: "resultados",
    q: "Qual foi o efeito de treinar a Pair-Aware Linear sem ponderação de classes?",
    opcoes: [
      "A precisão de `negation_of` subiu de 0,742 para 0,794, com perda de revocação e sem diferença detectada no F1.",
      "O F1 de `negation_of` subiu significativamente.",
      "A revocação subiu e a precisão caiu.",
      "O modelo passou a prever só `no_relation`.",
    ],
    exp: "A ponderação da perda e o limiar movem o modelo ao longo do mesmo compromisso precisão–revocação. Os 34 falsos positivos da execução sem pesos estão todos entre os 49 da ponderada.",
  },
  {
    cat: "resultados",
    q: "Qual é a configuração final do RECLin-PT?",
    opcoes: [
      "Pair-Aware Linear + BioBERTpt-all, semente 42, treinada sem ponderação de classes, com a regra Pr(`negation_of`) ≥ 0,80.",
      "Two-Stage + BioBERTpt-all com τ = 0,95.",
      "Pair-Aware Linear ponderada + BERTimbau-base com argmax.",
      "Baseline + filtro léxico.",
    ],
    exp: "O modelo entregue é formado pelos pesos treinados e pelo valor do limiar t; a regra não altera os pesos.",
  },
  {
    cat: "resultados",
    q: "Como funciona a regra de decisão da configuração final?",
    opcoes: [
      "Se Pr(`negation_of`) ≥ 0,80, o par é `negation_of`; caso contrário, recebe a mais provável entre `associated_with` e `no_relation`.",
      "O par é `negation_of` se essa for a classe mais provável (argmax), qualquer que seja a probabilidade.",
      "O par é `negation_of` se Pr(`negation_of`) ≥ 0,20.",
      "Um segundo modelo confirma toda predição de `negation_of`.",
    ],
    exp: "É a mesma regra do baseline com limiar ajustado, com outro critério para escolher t.",
  },
  {
    cat: "resultados",
    q: "Como o limiar t = 0,80 foi escolhido?",
    opcoes: [
      "Na grade de 0,05 a 0,95, o de maior precisão de `negation_of` no DEV entre os que recuperam pelo menos 80% das negações candidatas.",
      "Pelo maior F1 de `negation_of` no teste.",
      "Pelo maior macro-F1 no DEV, sem restrição.",
      "Foi fixado antes de qualquer experimento por convenção da literatura.",
    ],
    exp: "Empates são resolvidos pelo maior F1 de `negation_of`, maior macro-F1 e menor limiar. O piso de 80% foi definido pelo autor depois de ver a curva do DEV, e não é requisito clínico.",
  },
  {
    cat: "resultados",
    q: "O limiar t = 0,80 e o piso de revocação de 80% são a mesma coisa?",
    opcoes: [
      "Não. t é a probabilidade mínima para prever `negation_of`; o piso é a fração mínima das negações candidatas que deve ser recuperada. Só coincidiram no valor.",
      "Sim, são dois nomes para o mesmo parâmetro.",
      "Sim, o piso é calculado como 1 − t.",
      "Não; o piso vale 0,20 e o limiar 0,80.",
    ],
    exp: "Essa coincidência é uma das fragilidades que o próprio TCC aponta, ao lado de o critério ter sido definido após ver a curva do DEV.",
  },
  {
    cat: "resultados",
    q: "O que a regra P(`negation_of`) ≥ 0,80 mudou nos erros do DEV?",
    opcoes: [
      "Os falsos positivos caíram de 49 para 22, e os falsos negativos subiram de 9 para 30 (frente à configuração ponderada anterior).",
      "Zerou os falsos positivos sem afetar os falsos negativos.",
      "Os falsos negativos caíram de 30 para 9.",
      "Não mudou nada; só o F1 de `associated_with` mudou.",
    ],
    exp: "É uma troca deliberada de revocação por precisão. No DEV: precisão 0,845, revocação 0,800, F1 0,822.",
  },
  {
    cat: "resultados",
    q: "Por que priorizar a precisão em `negation_of`?",
    opcoes: [
      "Porque uma negação atribuída por engano apaga um achado presente, por exemplo numa busca de pacientes com um sintoma; o piso de revocação limita o custo no outro sentido.",
      "Porque a precisão é sempre mais importante que a revocação em qualquer tarefa.",
      "Porque a revocação não pode ser medida no SemClinBr.",
      "Porque a banca recomendou.",
    ],
    exp: "É a prioridade declarada do trabalho. Outro piso levaria a outro ponto de operação, sem que uma versão seja melhor que a outra no F1.",
  },
  {
    cat: "resultados",
    q: "Quais foram os resultados do modelo final no conjunto de teste?",
    opcoes: [
      "Precisão 0,871, revocação 0,842 e F1 0,856 em `negation_of`; macro-F1 0,779.",
      "Precisão 0,845, revocação 0,800 e F1 0,822 em `negation_of`; macro-F1 0,748.",
      "Precisão 0,742, revocação 0,940 e F1 0,829 em `negation_of`; macro-F1 0,741.",
      "Precisão 0,956, revocação 0,912 e F1 0,933 em `negation_of`; macro-F1 0,901.",
    ],
    exp: "No TEST: 128 VP, 19 FP, 24 FN. IC95% do F1 de `negation_of` (bootstrap por documento): [0,806; 0,899]. Os valores 0,845/0,800/0,822 são do DEV.",
  },
  {
    cat: "resultados",
    q: "O F1 no TEST (0,856) foi maior que no DEV (0,822). Isso indica algum problema?",
    opcoes: [
      "Não necessariamente: o IC95% do TEST é [0,806; 0,899], e com 100 documentos por conjunto essa diferença é compatível com variação amostral; o TEST não foi usado em nenhuma escolha e o ponto de operação se manteve acima do piso.",
      "Sim, prova que houve vazamento do teste para o treino.",
      "Sim, indica que o limiar foi ajustado no teste.",
      "Não, porque o teste é sempre mais fácil que o DEV por construção.",
    ],
    exp: "Um ponto relacionado e já reconhecido: três notas do teste são cópias do treino, mas sem elas o F1 só cai para 0,851.",
  },
  {
    cat: "resultados",
    q: "O que o desempenho no teste representa?",
    opcoes: [
      "O desempenho na tarefa experimental sobre o SemClinBr, com entidades previamente anotadas, e não uma validação para uso clínico.",
      "A validação do modelo para uso em hospitais.",
      "A superioridade da Pair-Aware sobre as demais estratégias no teste.",
      "O desempenho do sistema ponta a ponta com NER automático.",
    ],
    exp: "O teste estima o desempenho do RECLin-PT, mas não a sua vantagem sobre as outras estratégias, que só foram avaliadas no DEV.",
  },
  {
    cat: "resultados",
    q: "Treinar o modelo final por cinco épocas aumentou a precisão?",
    opcoes: [
      "Não; um orçamento maior de treinamento não deslocou o ponto de operação a favor da precisão.",
      "Sim, a precisão chegou a 0,95.",
      "Sim, e por isso a configuração final usa cinco épocas.",
      "Não foi testado.",
    ],
    exp: "Foi o único caso em que o efeito de mais épocas foi medido.",
  },
  {
    cat: "resultados",
    q: "Por que a Pair-Aware Linear foi adotada, se não se mostrou superior na classe-alvo?",
    opcoes: [
      "Porque alcança, sem limiar escolhido no DEV e com um único classificador, F1 de `negation_of` indistinguível das alternativas e o maior macro-F1 entre as estratégias sem limiar: o melhor compromisso no conjunto das métricas.",
      "Porque foi significativamente superior ao Two-Stage em `negation_of`.",
      "Porque foi a única que rodou em CPU.",
      "Porque teve o melhor resultado no teste entre todas as estratégias.",
    ],
    exp: "O TCC afirma que os resultados são compatíveis com a escolha, mas não a demonstram superior na classe-alvo.",
  },
  {
    cat: "resultados",
    q: "O que se sabe sobre o núcleo de falsos positivos de `negation_of`?",
    opcoes: [
      "34 FP persistem com e sem ponderação; em 23 deles o `e1` é uma expressão de negação num documento sem nenhuma `negation_of` anotada, o que pode refletir omissão da anotação.",
      "São todos causados por erro de tokenização.",
      "Desaparecem com o limiar 0,80.",
      "São todos pares de `associated_with` confundidos com negação.",
    ],
    exp: "Distinguir erro do modelo de omissão da anotação exige adjudicação cega por especialistas, não um novo treinamento.",
  },
  {
    cat: "resultados",
    q: "Por que `associated_with` é a classe mais difícil?",
    opcoes: [
      "Cerca de um quarto dos seus FP são pares com a direção inversa anotada, e a direção não tem fundamento explícito no esquema; além disso, ela tem mais relações fora da janela e concordância entre anotadores de ~0,57.",
      "Porque é a classe mais rara do corpus.",
      "Porque não aparece no conjunto de treino.",
      "Porque o modelo foi treinado só com negações.",
    ],
    exp: "Ignorando a direção, o F1 sobe entre 0,09 e 0,16, mas o máximo ainda é 0,608. Tratá-la como relação não direcional é trabalho futuro.",
  },

  // ───────────── Limitações e trabalhos futuros ─────────────
  {
    cat: "limitacoes",
    q: "Qual é a principal limitação de escopo do RECLin-PT?",
    opcoes: [
      "Trabalha com entidades já anotadas; os resultados valem para RE em condições ideais de entrada e não são comparáveis a sistemas que reconhecem as entidades automaticamente.",
      "Só funciona em inglês.",
      "Só classifica documentos inteiros, não pares.",
      "Exige GPU para a inferência.",
    ],
    exp: "O SemClinBr também representa um conjunto específico de instituições e estilos de redação.",
  },
  {
    cat: "limitacoes",
    q: "Que problemas da anotação de referência afetam o treino e a avaliação?",
    opcoes: [
      "38 `negation_of` do treino e 5 do DEV com direção invertida, e ~37% das entidades `Negation` sem nenhuma `negation_of` anotada, o que sugere relações omitidas.",
      "Nenhum; a anotação foi considerada perfeita.",
      "Todas as relações `associated_with` estão invertidas.",
      "As notas não têm texto, só anotações.",
    ],
    exp: "Como `no_relation` vem da ausência de anotação, o problema não se corrige com mais treino; só adjudicação estimaria seu tamanho.",
  },
  {
    cat: "limitacoes",
    q: "O que foi encontrado na concordância entre anotadores (notas anotadas duas vezes)?",
    opcoes: [
      "Nas seis notas duplicadas, concordância de ~0,57 em entidades e em `associated_with`, e total nas 7 relações `negation_of`.",
      "Concordância perfeita em todas as classes.",
      "Concordância nula em `negation_of`.",
      "Não há notas anotadas duas vezes.",
    ],
    exp: "Isso reforça que a negação é a relação mais consistente da anotação e `associated_with` a mais ruidosa.",
  },
  {
    cat: "limitacoes",
    q: "Por que a adjudicação dos falsos positivos não foi feita?",
    opcoes: [
      "Porque exige adjudicadores com formação clínica, que não estiveram disponíveis; o procedimento cego foi preparado, mas não executado.",
      "Porque os falsos positivos foram considerados irrelevantes.",
      "Porque o código não salva as predições.",
      "Porque o teste foi reavaliado no lugar.",
    ],
    exp: "O procedimento mistura FP com VP sorteados e FN, sem mostrar ao adjudicador predição nem rótulo. Está nos trabalhos futuros.",
  },
  {
    cat: "limitacoes",
    q: "Quais limitações de reprodutibilidade o trabalho reconhece?",
    opcoes: [
      "Execuções em versões sucessivas do código, nove treinos retomados de pesos salvos, aviso de não determinismo numa rotina de atenção da GPU e probabilidades gravadas com quatro casas.",
      "Nenhuma; tudo é bit a bit reprodutível.",
      "O código não foi versionado.",
      "As partições não foram registradas.",
    ],
    exp: "Nenhum desses pontos altera as métricas recalculadas a partir das predições. O modelo final foi reempacotado sob a versão atual e conferido pelas predições do DEV.",
  },
  {
    cat: "limitacoes",
    q: "O que fica de fora do escopo arquitetural?",
    opcoes: [
      "Modelos de maior porte, tipos semânticos na entrada, otimização conjunta dos estágios do Two-Stage e o ajuste fino restrito previsto no protocolo.",
      "O uso de marcadores de entidade.",
      "O uso de um encoder pré-treinado.",
      "A classe `negation_of`.",
    ],
    exp: "Os achados se limitam à formulação de três classes e à escala base.",
  },
  {
    cat: "limitacoes",
    q: "Qual destes é um trabalho futuro proposto?",
    opcoes: [
      "Integrar um NER automático (como os de Torres e Ramos) num fluxo completo e medir a propagação de erros.",
      "Avaliar novamente o conjunto de teste com outros limiares.",
      "Trocar o SemClinBr por um corpus em inglês.",
      "Remover a classe `no_relation`.",
    ],
    exp: "Também estão previstos: mais sementes e ablações nos três encoders, adjudicação cega, `associated_with` não direcional e análise de erros por gatilho e distância.",
  },
  {
    cat: "limitacoes",
    q: "Onde o modelo final foi disponibilizado?",
    opcoes: [
      "No Hugging Face Hub, com os pesos, o limiar de decisão, a ficha do modelo e os hashes de proveniência.",
      "Apenas no anexo impresso do TCC.",
      "Em uma API pública sem acesso aos pesos.",
      "Não foi disponibilizado.",
    ],
    exp: "O código está num repositório privado com acesso sob solicitação; o SemClinBr tem acesso restrito e deve ser pedido aos seus autores.",
  },
  {
    cat: "limitacoes",
    q: "Como a ferramenta de IA (Claude) foi usada no trabalho?",
    opcoes: [
      "Como apoio na implementação do código, na revisão do texto e na tradução do abstract; o código foi validado por testes, as métricas recalculadas das predições e as sugestões aprovadas individualmente.",
      "Para gerar os rótulos do corpus.",
      "Como o modelo de classificação de relações.",
      "Não foi usada.",
    ],
    exp: "A concepção, as decisões e a responsabilidade pelo conteúdo são do autor, como declarado na metodologia.",
  },
];
