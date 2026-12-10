# Certeza sincera: o que a literatura sugere e um desenho de estudo

Escrito em 10/12/2026 como base para um artigo científico a partir do app. Continua o [embasamento da pontuação por certeza](embasamento-da-pontuacao-por-certeza.md), que trata da regra de XP. Aqui a pergunta é outra: além dos pontos, o que leva o aluno a declarar a certeza que sente de verdade, e como medir isso no app.

## 1. O problema, dito com precisão

O app não vê a certeza real de ninguém, só a declarada. Então "o aluno mentiu" não é observável. O que é observável é a **calibração**: se quem marca "Tenho certeza" acerta muito e quem marca "Palpite" acerta pouco. Relato sincero e calibração boa não são a mesma coisa, porque alguém pode ser sincero e mal calibrado (acha mesmo que sabe e não sabe). O artigo precisa separar as duas fontes de erro:

- **Viés estratégico**: a pessoa declara diferente do que sente por causa do incentivo (medo do −4, vontade de ganhar XP, cola).
- **Viés metacognitivo**: a pessoa declara o que sente, mas o que sente está errado (excesso ou falta de confiança).

As intervenções abaixo atacam uma ou outra. O desenho do estudo (seção 3) só consegue separar as duas se tiver uma condição sem incentivo por certeza, em que o viés estratégico some e sobra o metacognitivo.

## 2. O que a literatura sugere, além do XP

### 2.1 Retorno de calibração (o que tem mais evidência)

- Lichtenstein e Fischhoff (1980) treinaram pessoas com retorno individual de calibração depois de cada bateria de questões: o excesso de confiança caiu, mas o ganho dependeu do tipo de tarefa.
- Hacker et al. (2000), em sala de aula: os alunos de melhor desempenho previam bem a própria nota e melhoravam ao longo do semestre; os de pior desempenho superestimavam muito e quase não melhoravam.
- Miller e Geraci (2011): incentivo com retorno vago não mudou nada; com retorno concreto, a previsão dos alunos de baixo desempenho melhorou. A nota não mudou, só o monitoramento.
- Gutierrez e Schraw (2015), 107 alunos sorteados: treino de estratégia e incentivo melhoraram a calibração, e o efeito foi maior com os dois juntos.
- Dunlosky e Rawson (2012) mostram por que isso importa: quem superestima o que sabe para de estudar antes da hora e lembra menos depois.

**Para o app:** a frase de calibração que entrou no PR 42 é exatamente esse tipo de retorno concreto. A literatura prevê efeito maior em quem tem desempenho baixo, e é isso que o estudo deve testar.

### 2.2 Baixo risco e uso formativo

Relatos são mais sinceros quando nada de ruim acontece com a resposta. A revisão de Krumpal (2013) sobre viés de desejabilidade social aponta anonimato e ausência de consequência como os fatores mais fortes. Na avaliação, Black e Wiliam (1998) sustentam que a avaliação formativa, sem nota, é a que favorece a aprendizagem, e os estudos de pontuação por certeza (ver o documento anterior) mostram que os alunos aceitam o método na revisão e rejeitam na prova. **Para o app:** deixar claro na tela e no termo que o XP e a certeza não viram nota nem chegam a professor ou cliente com o nome da pessoa. O relatório para a Beast Maragames já é agregado, sem dado de pessoa.

### 2.3 Compromisso de sinceridade

Jacquemet et al. (2013): quem assinou um juramento de dizer a verdade antes de um leilão deu lances mais sinceros. É uma intervenção barata (uma tela com "Prometo marcar a certeza que sinto"). Cautela: a versão "assinar no começo" de Shu et al. (2012) foi retratada e não replicou (Kristal et al., 2020). Se entrar, deve ser como condição exploratória, nunca como premissa.

### 2.4 Mecanismos de soro da verdade

O soro da verdade bayesiano (Prelec, 2004) paga pela resposta que é "mais comum do que o grupo previa". Weaver e Prelec (2013) mostraram que ele reduz o exagero: pessoas pagas por ele disseram reconhecer menos itens inexistentes, sem perder os reais. É o mecanismo indicado quando não há gabarito. No app ele faria sentido para a **autoavaliação por módulo** (nota de 1 a 5, sem conferência), pedindo também "que nota você acha que a maioria se dá?". Para as questões, que têm gabarito, a pontuação por certeza já basta.

### 2.5 Desenho da tela

Do documento anterior: não mostrar as viradas em percentual (Danz et al., 2022), usar rótulos neutros quando possível (Gardner-Medwin, 2006) e lembrar que a penalidade alta pesa mais para quem é avesso a risco (Coffman; Klinowski, 2020).

## 3. Desenho do estudo

### 3.1 Perguntas de pesquisa

- **P1.** A pontuação por certeza (XP por certeza) muda a calibração em relação a pedir a certeza sem pontos?
- **P2.** O retorno de calibração (a frase do Progresso) melhora a calibração ao longo das lições, e mais em quem tem desempenho baixo?
- **P3.** A penalidade do erro com certeza produz subconfiança, maior em quem é mais avesso a risco?

### 3.2 Hipóteses (para pré-registrar antes dos dados)

- **H1.** Com XP por certeza, a taxa de erro com certeza (ponto cego) é menor e o acerto em "Palpite" é maior do que sem pontos: o incentivo empurra para baixo a certeza declarada.
- **H2.** Com o retorno de calibração, o viés de calibração diminui da primeira para a última lição; o efeito é maior no terço de menor acerto no diagnóstico.
- **H3.** Na condição com XP por certeza, quem se declara mais avesso a risco marca menos "Tenho certeza" com o mesmo acerto.

### 3.3 Condições

Desenho fatorial 2 × 2, entre pessoas:

| | Sem retorno de calibração | Com retorno de calibração |
|---|---|---|
| **Certeza sem pontos** (XP só pelo acerto) | A | B |
| **Pontuação por certeza** (1/2/3 e 0/−1/−4) | C | D |

Na condição sem pontos, o XP precisa continuar existindo para não mudar a experiência de jogo: por exemplo, +2 por acerto e 0 por erro, em qualquer nível. A comparação de −4 com −3 (o 0/−1/−3 do documento anterior) fica para um segundo estudo: com quatro braços, cada um já precisa de bastante gente.

**Sorteio:** igual ao da forma A ou B do diagnóstico, que já é sorteada e balanceada por um contador no `firestore.rules`. A condição é gravada uma vez no consentimento e nunca muda.

### 3.4 O que medir

O app já grava em `answers`: confiança, acerto, fase, tempo de resposta e ordem das alternativas. Isso basta para:

- **Viés de calibração**: confiança média convertida em probabilidade (Palpite 0,375; Dúvida 0,625; Certeza 0,875, o meio de cada faixa) menos o acerto médio. Positivo é excesso de confiança. Com o escore de Brier como medida geral (Brier, 1950).
- **Resolução**: se a certeza separa acertos de erros, medida por gama de Goodman-Kruskal ou área sob a curva tipo 2 (Schraw, 2009; Fleming; Lau, 2014). É a medida que não depende de converter níveis em probabilidade.
- **Ponto cego e acerto no Palpite**: taxa de erro com "Tenho certeza" e acerto em "Palpite" acima do acaso (25%), os dois sinais diretos de relato distorcido.
- **Ganho e retenção**: os que o relatório já calcula (Hake, revisão de 7 dias).

Precisa entrar no app:

1. **`condicao`** no perfil (`users/{uid}`), sorteada e imutável, como `formaPre`.
2. **`regraDoXp`** em cada `attempt`, para nunca misturar respostas de regras diferentes. *Feito em 10/12/2026*: cada tentativa nova grava `regraDoXp` (`REGRA_DO_XP`, em `src/lib/xp.ts`), e a exportação traz a coluna `regra_do_xp` em cada evento.
3. **Saídas do app durante a questão** em cada resposta (contagem pelo `AppState`), um indício de busca da resposta fora do app. Não prova cola, mas permite analisar com e sem as respostas suspeitas.
4. **Aversão a risco**: uma pergunta de 0 a 10 ("Em geral, você é uma pessoa que gosta de arriscar ou que evita riscos?"), validada por Dohmen et al. (2011), no "Sobre você e os jogos", opcional.
5. **Pergunta de sinceridade** ao fim de cada lição, opcional: "Nesta lição, a certeza que você marcou foi a que você sentia?" (sim, quase sempre, nem sempre). É autorrelato e tem os limites de todo autorrelato, mas dá um segundo olhar sobre o viés estratégico.

### 3.4.1 O que já entrou no app em 10/12/2026

- **Domínio durável** (`src/lib/duravel.ts`): a questão só conta como aprendida com acerto com certeza na revisão de 7 dias; a lição, com ao menos 2 de 3. É a variável de desfecho mais próxima da dor original ("o aluno aprendeu ou só acertou na hora?"). Na exportação: `firmes_na_verificacao_revisada`, `firmes_na_revisao` e `aprendida` por lição; `firmes_na_revisao` e `licoes_aprendidas` por pessoa.
- **Bônus e medalha por calibração semanal** (`src/lib/calibracao.ts`): +10 XP por semana calibrada (pelo menos 10 respostas, viés absoluto até 0,15) e a medalha "Certeza sincera" com 3 semanas. Na exportação, por pessoa: `semanas_avaliadas`, `semanas_calibradas`, `bonus_de_calibracao` e `vies_medio_semanal`.

O bônus é ele próprio um incentivo à calibração, que se soma à pontuação por certeza. No desenho 2 × 2 acima, ele pertence à condição "pontuação por certeza" (C e D) e deve ficar desligado em A e B; se o estudo quiser medir o efeito do bônus sozinho, ele vira um terceiro fator. Como o viés semanal usa os valores de 37,5%, 62,5% e 87,5%, ele é uma medida aproximada; a análise do artigo deve usar também a resolução (gama ou AUC tipo 2), que não depende dessa conversão.

### 3.5 Amostra

O app já tem o simulador com réplicas (`npm run relatorio -- --simulado N --replicas`), que mostra o que uma turma de N pessoas consegue ver. O passo antes do pré-registro é rodar o simulador com o efeito esperado de cada hipótese, para decidir N. Como ordem de grandeza: efeitos médios (d ≈ 0,5) entre dois grupos pedem cerca de 64 pessoas por grupo para 80% de poder com α = 0,05, ou seja, cerca de 128 para P1 e 256 para o 2 × 2 completo. Se não der para chegar perto disso, o recomendado é rodar só P1 (dois braços, C contra A) e tratar P2 e P3 como exploratórias.

### 3.6 Ética

- Pesquisa com pessoas no Brasil passa por um Comitê de Ética em Pesquisa pela Plataforma Brasil. Para pesquisa em educação e ciências humanas vale a Resolução CNS 510/2016, que tem regras próprias de consentimento e de risco mínimo.
- O projeto precisa de vínculo com uma instituição e, em geral, de um pesquisador responsável com titulação. Como o app saiu da disciplina, o caminho mais simples é um professor da UNDB como orientador e o CEP da UNDB.
- O termo atual foi escrito para o uso do app na disciplina. Para o estudo, ele precisa dizer que há sorteio de condição, o que muda entre elas e que a pessoa pode sair a qualquer momento. Os dados coletados antes da aprovação do CEP não devem entrar no artigo; muitas revistas e eventos pedem o número do parecer.
- LGPD: o que já existe (dados separados, relatório sem dado de pessoa, exclusão a pedido) atende; o termo novo deve repetir isso.

### 3.7 Pré-registro e transparência

Registrar hipóteses, medidas e análise no OSF antes de abrir a coleta. O `docs/plano-de-analise.md` do repositório antigo já segue essa lógica e pode servir de base. O código do app e do relatório já é aberto; os dados podem ser publicados agregados ou anonimizados.

## 4. Onde publicar

- **SBIE** (Simpósio Brasileiro de Informática na Educação), dentro do CBIE da SBC: o encaixe mais direto, com trilha de artigos completos e curtos.
- **RBIE** (Revista Brasileira de Informática na Educação): versão em revista, com mais espaço para o desenho experimental.
- **SBGames**, trilha de Educação: encaixa pelo conteúdo de game design e pela gamificação.
- **WIE** (Workshop de Informática na Escola): voltado para escola básica; encaixa menos, porque o público do app é adulto.
- **RENOTE** (Revista Novas Tecnologias na Educação, UFRGS): alternativa em revista.

Datas e regras mudam todo ano; conferir a chamada vigente na página de cada evento antes de planejar a coleta. Um caminho realista é publicar primeiro o app e o desenho como artigo curto ou relato (com a simulação como validação do instrumento) e depois o resultado do experimento.

## Referências

As do documento anterior valem aqui. As novas, conferidas em 10/12/2026 em páginas do editor ou de repositórios:

- BLACK, P.; WILIAM, D. Assessment and classroom learning. *Assessment in Education: Principles, Policy & Practice*, v. 5, n. 1, p. 7-74, 1998. doi:10.1080/0969595980050102
- DOHMEN, T. et al. Individual risk attitudes: measurement, determinants, and behavioral consequences. *Journal of the European Economic Association*, v. 9, n. 3, p. 522-550, 2011. doi:10.1111/j.1542-4774.2011.01015.x
- DUNLOSKY, J.; RAWSON, K. A. Overconfidence produces underachievement: inaccurate self evaluations undermine students' learning and retention. *Learning and Instruction*, v. 22, n. 4, p. 271-280, 2012. doi:10.1016/j.learninstruc.2011.08.003
- FLEMING, S. M.; LAU, H. C. How to measure metacognition. *Frontiers in Human Neuroscience*, v. 8, 443, 2014. doi:10.3389/fnhum.2014.00443
- GUTIERREZ, A. P.; SCHRAW, G. Effects of strategy training and incentives on students' performance, confidence, and calibration. *The Journal of Experimental Education*, v. 83, n. 3, p. 386-404, 2015. doi:10.1080/00220973.2014.907230
- HACKER, D. J. et al. Test prediction and performance in a classroom context. *Journal of Educational Psychology*, v. 92, n. 1, p. 160-170, 2000. doi:10.1037/0022-0663.92.1.160
- JACQUEMET, N. et al. Preference elicitation under oath. *Journal of Environmental Economics and Management*, v. 65, n. 1, p. 110-132, 2013. doi:10.1016/j.jeem.2012.05.004
- KRUMPAL, I. Determinants of social desirability bias in sensitive surveys: a literature review. *Quality & Quantity*, v. 47, n. 4, p. 2025-2047, 2013. doi:10.1007/s11135-011-9640-9
- LICHTENSTEIN, S.; FISCHHOFF, B. Training for calibration. *Organizational Behavior and Human Performance*, v. 26, n. 2, p. 149-171, 1980. doi:10.1016/0030-5073(80)90052-5
- MILLER, T. M.; GERACI, L. Training metacognition in the classroom: the influence of incentives and feedback on exam predictions. *Metacognition and Learning*, v. 6, n. 3, p. 303-314, 2011. doi:10.1007/s11409-011-9083-7
- SCHRAW, G. A conceptual analysis of five measures of metacognitive monitoring. *Metacognition and Learning*, v. 4, n. 1, p. 33-45, 2009. doi:10.1007/s11409-008-9031-3
- WEAVER, R.; PRELEC, D. Creating truth-telling incentives with the Bayesian truth serum. *Journal of Marketing Research*, v. 50, n. 3, p. 289-302, 2013. doi:10.1509/jmr.09.0039
- BRASIL. Conselho Nacional de Saúde. Resolução nº 510, de 7 de abril de 2016. Normas aplicáveis a pesquisas em Ciências Humanas e Sociais.
