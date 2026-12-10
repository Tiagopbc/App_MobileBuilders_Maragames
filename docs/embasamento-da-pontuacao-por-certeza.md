# Embasamento da pontuação por certeza

Revisão de literatura feita em 10/12/2026 sobre a regra que dá XP a quem declara a própria certeza com honestidade e tira XP de quem declara certeza sem ter. O objetivo é responder se o método tende a funcionar, com fontes verificáveis, e o que ajustar.

## 1. O que o app faz hoje

Cada resposta vem com a alternativa e um nível de confiança: Palpite (1), Tenho dúvida (2) ou Tenho certeza (3). O XP sai de `src/lib/xp.ts`:

| Confiança | Acertou | Errou |
|---|---|---|
| Palpite | +1 | 0 |
| Tenho dúvida | +2 | −1 |
| Tenho certeza | +3 | −4 |

O acerto vale o mesmo que no esquema de Gardner-Medwin; o erro (0, −1, −4) é adaptação do grupo para 4 alternativas, porque o original (0, −2, −6) foi validado em provas de verdadeiro ou falso. Até agora a única base citada era Gardner-Medwin (1995, 2003, 2006).

Uma correção de enquadramento: o app não detecta mentira. Como cada questão tem resposta certa, o app só precisa fazer com que declarar a certeza real seja a escolha que mais rende em média. Isso tem nome na literatura: regra de pontuação própria (*proper scoring rule*).

## 2. A matemática fecha

Com chance real de acerto *p*, o XP esperado de cada nível é:

- Palpite: *p*
- Tenho dúvida: 3*p* − 1
- Tenho certeza: 7*p* − 4

Palpite é o melhor abaixo de 50%, Tenho dúvida entre 50% e 75%, Tenho certeza acima de 75%. As viradas conferem com o comentário de `src/lib/xp.ts`. Exagerar a certeza ou escondê-la sempre custa XP em média, então o esquema é uma regra própria em versão discreta, de três faixas. Isso é o que a teoria de regras de pontuação exige (Brier, 1950; Savage, 1971; Gneiting; Raftery, 2007), e as faixas de 25% a 100% divididas em três partes iguais são uma escolha razoável para 4 alternativas.

O ponto fraco não é a conta. É a suposição por trás dela: a de que a pessoa maximiza o valor esperado.

## 3. O que a literatura diz

### 3.1 Regras de pontuação funcionam no papel e vazam na prática

- **Aversão a risco distorce a resposta.** Uma regra própria só é própria para quem é neutro ao risco. Quem tem medo de perder declara menos certeza do que tem. Offerman et al. (2009) mostram o efeito e propõem uma correção por pessoa.
- **Explicar os números pode piorar.** Danz, Vesterlund e Wilson (2022) mostraram que, quando os participantes viam os detalhes quantitativos do incentivo, as respostas falsas subiram de 21,7% para 41,5%, puxadas para o meio da escala. Ver a tabela de pontos convida a "se proteger".
- **O incentivo acrescenta pouco à introspecção.** Na comparação de Trautmann e van de Kuilen (2015), os métodos incentivados previram melhor o comportamento da própria pessoa, mas perguntar sem incentivo empatou com eles em precisão. A honestidade sobre a certeza depende menos do XP do que parece.

### 3.2 Pontuação por certeza em sala de aula (CBM)

- Smrkolj, Bančov e Smrkolj (2022), 89 alunos de medicina: 78% acharam justo e 94% útil; a nota com certeza não diferiu da nota simples na média, mas mudou a ordem dos alunos, e só cerca de 60% ganharam bônus pela calibração. Os alunos pediram uso em revisão, não em prova.
- Schoendorfer e Emmett (2012), coorte de 400 alunos: a adesão às questões com certeza foi bem menor do que às questões comuns (8% a 15% contra 40% a 46%), 67% disseram que leva mais tempo e 86% preferiram usar na revisão.

Leitura honesta: há aceitação e sinal de utilidade formativa, mas a evidência é de estudos pequenos, sem grupo de controle aleatório, e nenhum mede ganho de aprendizagem causado pelo método. O próprio Gardner-Medwin descreve experiência de uso, não ensaio controlado.

### 3.3 Erro com certeza ensina mais

O efeito de hipercorreção (Butterfield; Metcalfe, 2001; revisão em Metcalfe, 2017): erros cometidos com alta certeza, quando corrigidos com feedback, são corrigidos e lembrados melhor do que erros com baixa certeza. É a melhor base para o app pedir a certeza: ela marca o "Ponto cego", que é justamente o erro com mais potencial de aprendizagem se o feedback vier. Isso apoia o feedback da prática e a revisão, mais do que o XP em si.

### 3.4 Penalidade no erro e equidade

Coffman e Klinowski (2020), com o vestibular nacional do Chile: quando a penalidade por erro foi retirada, a diferença entre mulheres e homens em questões deixadas em branco caiu 70% e a diferença de nota caiu cerca de 9%. Baldiga (2014) mostra, em laboratório, que mulheres arriscam menos quando o erro custa ponto. No app não há opção de pular, mas o equivalente é marcar "Palpite" demais. O −4 pode produzir subconfiança sistemática em parte do público, e isso contamina a calibração que o relatório mede.

### 3.5 Desonestidade: o que se aplica e o que não

- Fischbacher e Föllmi-Heusi (2013), Abeler, Nosenzo e Raymond (2019) e a meta-análise de Gerlach, Teodorescu e Hertwig (2019, 565 estudos e 44.050 participantes): muita gente não mente nem quando ninguém vê, quem mente costuma mentir pouco, e a mentira cresce quando o ganho é maior e não há como verificar. Esses estudos tratam de relatos que não podem ser conferidos, como um dado lançado em segredo.
- No app, a resposta é conferida, então a certeza declarada não é esse tipo de relato. Onde esses achados se aplicam: à autoavaliação por módulo (nota de 1 a 5, sem conferência) e à cola, porque o app não é supervisionado e nada impede pesquisar a resposta antes de marcar "Tenho certeza". O fato de o XP valer pouco fora do app é, aqui, uma proteção.
- Ariely e Mazar: Mazar, Amir e Ariely (2008) é muito citado, mas a replicação registrada de 25 laboratórios não reproduziu o efeito dos Dez Mandamentos (Verschuere et al., 2018), e Shu et al. (2012), do mesmo grupo, foi retratado pela PNAS em 2021 por dados fabricados num dos estudos, depois de outra falha de replicação (Kristal et al., 2020). Não recomendo usá-los como base. Se aparecerem, devem vir com essas ressalvas.

### 3.6 Peer prediction e Bayesian truth serum

O soro da verdade bayesiano (Prelec, 2004) e a predição por pares (Miller; Resnick; Zeckhauser, 2005) servem para quando não há resposta certa: pontuam a pessoa pela comparação com o grupo. O app tem gabarito, então não precisa deles. A única aplicação possível seria a autoavaliação por módulo, e mesmo ali é mais simples conferir a nota contra o diagnóstico.

### 3.7 Gamificação

A meta-análise de Sailer e Homner (2020) acha efeitos positivos da gamificação (g = 0,49 no cognitivo, 0,36 no motivacional e 0,25 no comportamental), mas que variam conforme o desenho. Hanus e Fox (2015), num estudo de um semestre, acharam queda de motivação intrínseca e de nota no grupo com pontos, emblemas e ranking. Deci, Koestner e Ryan (1999) mostram que recompensas esperadas e condicionadas ao desempenho podem minar a motivação intrínseca. XP negativo é exatamente o tipo de mecânica que pode desmotivar quem já está inseguro.

## 4. Veredito

O método tende a funcionar como **ferramenta formativa de metacognição**, não como detector de honestidade nem como incentivo forte. O que está bem embasado: a regra é matematicamente correta (própria nas três faixas), pedir a certeza ajuda a achar erros firmes, que são os que mais aprendem com feedback, e alunos acham o método justo e útil em revisão. O que não está embasado: que o XP em si faça as pessoas declararem a certeza com mais honestidade do que fariam sem ele, e que a pontuação por certeza aumente a aprendizagem por si. A evidência de sala de aula é pequena e sem controle.

Os riscos concretos, em ordem de importância:

1. **Subconfiança por medo do −4**, maior em quem é mais avesso a risco, o que enviesa a calibração que o relatório mede e pode criar diferença entre grupos (sexo, por exemplo) que vem do incentivo e não do conhecimento.
2. **Cola sem supervisão**, que com o incentivo de "Tenho certeza" vira o caminho mais rentável.
3. **Desmotivação com saldo negativo** em quem erra muito no começo.
4. **O piso em 0 no total acumulado** (`xpDasLicoes`) torna o erro com certeza mais barato para quem está perto de zero, o que incentiva arriscar. O efeito é pequeno e só aparece no começo.

Conferido e descartado: refazer uma questão depois de ver o gabarito. O bloco só pergunta o que ainda não tem resposta naquela fase (`pendentes`, em `src/hooks/use-bloco.ts`), e reabrir um bloco concluído mostra o resultado. Não há como trocar um erro com certeza por um acerto com certeza na mesma questão.

## 5. Ajustes recomendados

1. **Apresentar o método como formativo.** O XP serve para a pessoa aprender a se calibrar; a nota de domínio continua sem peso de confiança, como já é. Isso está alinhado com os estudos de CBM, em que os alunos aceitam o método na revisão e rejeitam na prova.
2. **Mostrar a calibração, não só o XP.** O Progresso e a página do tópico já mostravam o acerto em cada nível. Desde 10/12 mostram também uma frase sobre o que esse acerto diz (`leituraDaCalibracao`, em `src/lib/progresso.ts`): certeza alta demais, quando "Tenho certeza" acerta menos de 75%; acerta mais do que marca, quando "Palpite" acerta 50% ou mais ou "Tenho dúvida" acerta 75% ou mais; ou certeza que combina com o acerto. Só com 5 respostas ou mais no nível.
3. **Não mostrar as viradas em percentual**, seguindo Danz et al. (2022). Já é assim: as Regras do jogo mostram os pontos de cada nível e explicam em uma frase ("O palpite nunca tira ponto. Errar com certeza custa mais, por isso a certeza compensa quando você realmente sabe."), sem os 50% e 75%. A frase nova da calibração também não mostra percentual.
4. **Piso em 0 no total: mantido, como limitação.** Decidido em 10/12. O total à vista nunca fica negativo, para não desmotivar quem está começando (Hanus; Fox, 2015). O custo é que, com saldo perto de zero, o erro com certeza pesa menos no total do que deveria. O resultado de cada bloco e de cada lição continua mostrando o saldo real, sem piso, e a regra própria vale inteira ali.
5. **Medir a subconfiança por grupo** no plano de análise: comparar a calibração por sexo e por faixa etária, porque a literatura prevê diferença causada pela penalidade.
6. **Se houver condições de testar,** comparar o −4 com um erro mais leve ou com a versão sem XP por certeza. O erro mais leve precisa manter as três faixas: com −2 na certeza, "Tenho dúvida" nunca é a melhor escolha (Palpite abaixo de 50%, Certeza acima), e o teste mediria o sumiço do nível do meio, não a penalidade. Um candidato que preserva as três é 0, −1 e −3, com viradas em 50% e 67%. É o único jeito de saber se o incentivo muda alguma coisa no seu público.
7. **Na bibliografia,** citar as fontes da regra (Gardner-Medwin; Gneiting; Raftery), as de efeito colateral (Offerman et al.; Danz et al.; Coffman; Klinowski) e as de aprendizagem (Butterfield; Metcalfe), e deixar Ariely e Mazar de fora ou com as ressalvas.

O que, além dos pontos, leva o aluno a declarar a certeza com sinceridade, e o desenho de um estudo para o artigo, estão em [estudo-da-certeza-sincera.md](estudo-da-certeza-sincera.md).

## Referências

Todas conferidas em 10/12/2026 em páginas do editor, PubMed Central, RePEc ou repositórios institucionais.

- ABELER, J.; NOSENZO, D.; RAYMOND, C. Preferences for truth-telling. *Econometrica*, v. 87, n. 4, p. 1115-1153, 2019. doi:10.3982/ECTA14673
- BALDIGA, K. Gender differences in willingness to guess. *Management Science*, v. 60, n. 2, p. 434-448, 2014. doi:10.1287/mnsc.2013.1776
- BRIER, G. W. Verification of forecasts expressed in terms of probability. *Monthly Weather Review*, v. 78, n. 1, p. 1-3, 1950.
- BUTTERFIELD, B.; METCALFE, J. Errors committed with high confidence are hypercorrected. *Journal of Experimental Psychology: Learning, Memory, and Cognition*, v. 27, n. 6, p. 1491-1494, 2001. doi:10.1037/0278-7393.27.6.1491
- COFFMAN, K. B.; KLINOWSKI, D. The impact of penalties for wrong answers on the gender gap in test scores. *PNAS*, v. 117, n. 16, p. 8794-8803, 2020. doi:10.1073/pnas.1920945117
- DANZ, D.; VESTERLUND, L.; WILSON, A. J. Belief elicitation and behavioral incentive compatibility. *American Economic Review*, v. 112, n. 9, p. 2851-2883, 2022. doi:10.1257/aer.20201248
- DECI, E. L.; KOESTNER, R.; RYAN, R. M. A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin*, v. 125, n. 6, p. 627-668, 1999. doi:10.1037/0033-2909.125.6.627
- FISCHBACHER, U.; FÖLLMI-HEUSI, F. Lies in disguise: an experimental study on cheating. *Journal of the European Economic Association*, v. 11, n. 3, p. 525-547, 2013. doi:10.1111/jeea.12014
- GARDNER-MEDWIN, A. R. Confidence assessment in the teaching of basic science. *Association for Learning Technology Journal*, v. 3, n. 1, p. 80-85, 1995. doi:10.3402/rlt.v3i1.9597
- GARDNER-MEDWIN, A. R.; GAHAN, M. Formative and summative confidence-based assessment. In: INTERNATIONAL COMPUTER-ASSISTED ASSESSMENT CONFERENCE, 7., 2003, Loughborough. p. 147-155.
- GARDNER-MEDWIN, A. R. Confidence-based marking: towards deeper learning and better exams. In: BRYAN, C.; CLEGG, K. (org.). *Innovative assessment in higher education*. London: Routledge, 2006. p. 141-149.
- GERLACH, P.; TEODORESCU, K.; HERTWIG, R. The truth about lies: a meta-analysis on dishonest behavior. *Psychological Bulletin*, v. 145, n. 1, p. 1-44, 2019. doi:10.1037/bul0000174
- GNEITING, T.; RAFTERY, A. E. Strictly proper scoring rules, prediction, and estimation. *Journal of the American Statistical Association*, v. 102, n. 477, p. 359-378, 2007. doi:10.1198/016214506000001437
- HANUS, M. D.; FOX, J. Assessing the effects of gamification in the classroom: a longitudinal study on intrinsic motivation, social comparison, satisfaction, effort, and academic performance. *Computers & Education*, v. 80, p. 152-161, 2015. doi:10.1016/j.compedu.2014.08.019
- KRISTAL, A. S. et al. Signing at the beginning versus at the end does not decrease dishonesty. *PNAS*, v. 117, n. 13, p. 7103-7107, 2020. doi:10.1073/pnas.1911695117
- MAZAR, N.; AMIR, O.; ARIELY, D. The dishonesty of honest people: a theory of self-concept maintenance. *Journal of Marketing Research*, v. 45, n. 6, p. 633-644, 2008. doi:10.1509/jmkr.45.6.633
- METCALFE, J. Learning from errors. *Annual Review of Psychology*, v. 68, p. 465-489, 2017. doi:10.1146/annurev-psych-010416-044022
- MILLER, N.; RESNICK, P.; ZECKHAUSER, R. Eliciting informative feedback: the peer-prediction method. *Management Science*, v. 51, n. 9, p. 1359-1373, 2005. doi:10.1287/mnsc.1050.0379
- OFFERMAN, T. et al. A truth serum for non-Bayesians: correcting proper scoring rules for risk attitudes. *Review of Economic Studies*, v. 76, n. 4, p. 1461-1489, 2009. doi:10.1111/j.1467-937X.2009.00557.x
- PRELEC, D. A Bayesian truth serum for subjective data. *Science*, v. 306, n. 5695, p. 462-466, 2004. doi:10.1126/science.1102081
- SAILER, M.; HOMNER, L. The gamification of learning: a meta-analysis. *Educational Psychology Review*, v. 32, p. 77-112, 2020. doi:10.1007/s10648-019-09498-w
- SAVAGE, L. J. Elicitation of personal probabilities and expectations. *Journal of the American Statistical Association*, v. 66, n. 336, p. 783-801, 1971. doi:10.1080/01621459.1971.10482346
- SCHOENDORFER, N.; EMMETT, D. Use of certainty-based marking in a second-year medical student cohort: a pilot study. *Advances in Medical Education and Practice*, v. 3, p. 139-143, 2012. doi:10.2147/AMEP.S35972
- SHU, L. L. et al. Signing at the beginning makes ethics salient and decreases dishonest self-reports in comparison to signing at the end. *PNAS*, v. 109, n. 38, p. 15197-15200, 2012. doi:10.1073/pnas.1209746109. **Retratado em 2021.**
- SMRKOLJ, Š.; BANČOV, E.; SMRKOLJ, V. The reliability and medical students' appreciation of certainty-based marking. *International Journal of Environmental Research and Public Health*, v. 19, n. 3, 1706, 2022. doi:10.3390/ijerph19031706
- TRAUTMANN, S. T.; VAN DE KUILEN, G. Belief elicitation: a horse race among truth serums. *The Economic Journal*, v. 125, n. 589, p. 2116-2135, 2015. doi:10.1111/ecoj.12160
- VERSCHUERE, B. et al. Registered replication report on Mazar, Amir, and Ariely (2008). *Advances in Methods and Practices in Psychological Science*, v. 1, n. 3, p. 299-317, 2018. doi:10.1177/2515245918781032
