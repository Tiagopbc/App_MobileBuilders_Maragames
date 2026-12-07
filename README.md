# Beast Maragames

[![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://docs.expo.dev/versions/v58.0.0/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com)
[![Jest](https://img.shields.io/badge/testes-Jest-C21325?logo=jest&logoColor=white)](#scripts)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green)](LICENSE)

App mobile de estudo de criação de jogos com **confiança declarada**: a cada questão, a pessoa escolhe a resposta e diz o quanto tem certeza dela. O app cruza acerto e confiança para separar o que ela sabe de fato do que só acha que sabe, e usa isso para sugerir o que estudar e medir quanto cada lição ensina.

Feito por Tiago Cavalcanti com Expo (React Native), TypeScript e Firebase. Começou como projeto da disciplina de Programação Mobile da UNDB, para a Beast Maragames, com contribuições de Francisco André Santos e Jadson Câmara, e hoje segue como projeto pessoal.

<p align="center">
  <img src="docs/telas/02-boas-vindas.png" width="200" alt="Boas-vindas com a carta da pessoa jogadora">
  <img src="docs/telas/03-home.png" width="200" alt="Home com o cartão Para hoje, a sequência de dias e as revisões agendadas">
  <img src="docs/telas/05-questao.png" width="200" alt="Questão com a alternativa e o nível de confiança escolhidos">
  <img src="docs/telas/07-progresso.png" width="200" alt="Progresso com a matriz de acerto por confiança">
</p>

<details>
<summary>Mais telas</summary>
<p align="center">
  <img src="docs/telas/01-login.png" width="200" alt="Login">
  <img src="docs/telas/04-cartao.png" width="200" alt="Cartão de conceito da lição">
  <img src="docs/telas/06-feedback.png" width="200" alt="Resposta na prática: Firme, com o XP e a explicação">
  <img src="docs/telas/08-conquistas.png" width="200" alt="Conquistas">
  <img src="docs/telas/09-home-claro.png" width="200" alt="Home no tema claro">
</p>
</details>

<sub>Telas da versão web, com uma conta de demonstração no emulador do Firebase (dados fictícios).</sub>

## Destaques técnicos

- **Pontuação por certeza:** o XP segue a regra de Gardner-Medwin (acerto vale 1, 2 ou 3 pontos conforme a confiança), com o erro adaptado para 0, −1 e −4. Errar com certeza custa caro, e o app separa cada resposta em Firme, Frágil, Ponto cego e Lacuna.
- **Nada calculado é gravado:** cada resposta é um evento imutável no Firestore. Domínio, XP, sequência, etapa da lição e medalhas são funções puras em `src/lib`, calculadas a partir das respostas, o que deixa a regra fácil de testar e de mudar sem migrar dado.
- **Camada de dados isolada:** nenhuma tela importa Firebase. O acesso passa pela interface `ProgressRepository`, com uma implementação Firebase e outra em memória para os testes.
- **Segurança no servidor:** as regras do Firestore validam o perfil, a imutabilidade das respostas e a forma do diagnóstico, que um contador alterna entre A e B numa transação, e têm a própria suíte de testes no emulador.
- **Medição de aprendizagem:** cada lição tem diagnóstico, prática, verificação e revisão 7 dias depois, com formas A e B alternadas entre as pessoas. O relatório estima ganho, retenção e calibração com intervalos por reamostragem, e uma turma simulada confere se as contas detectam o que devem (e não inventam efeito onde não há).
- **Testes:** mais de 1.400 testes com Jest e Testing Library, cobrindo a lógica, as telas (nativo e web) e as regras do banco.

A arquitetura, o ciclo da lição e o que fica no banco estão em [docs/arquitetura.md](docs/arquitetura.md).

## O que o app tem

- **Conta:** login e cadastro com e-mail e senha, redefinição de senha e perfil completado no primeiro acesso.
- **Termo e autoavaliação:** antes da primeira lição, a pessoa aceita o termo de consentimento, que sorteia a forma (A ou B) do diagnóstico, e dá uma nota de 1 a 5 para o quanto já sabe de cada módulo com questões (hoje, só Fundamentos de Game Design).
- **Boas-vindas:** a primeira tela depois do login: a logo, a chamada "Solte a fera do game design" e a carta da pessoa jogadora, com o lobinho sobre dois anéis, o apelido, os dias seguidos, o XP e as medalhas. O botão Jogar leva à home. O Como jogar (lição, certeza, XP, resultado e sequência) abre por uma faixa de convite, "Primeira vez por aqui?", até a pessoa terminar a primeira lição; depois, por um botão ? fixo no topo. A escolha do tema claro ou escuro fica no Perfil.
- **Home:** o cartão "Para hoje", com o próximo passo sugerido e as etapas da lição; o XP, com o que o dia trouxe; a sequência de dias, com a semana; e as revisões agendadas, seladas até o dia em que abrem.
- **Lições:** o módulo Fundamentos de Game Design, com 5 lições. Cada lição segue o ciclo diagnóstico → cartão de conceito → prática → verificação → revisão 7 dias depois. Ao fim da verificação e da revisão, uma tela mostra o antes e o depois, a matriz de quadrantes, as medalhas novas e a próxima lição. Os outros 5 módulos aparecem como "em breve".
- **Progresso:** um veredito de abertura, as respostas na matriz 2×2 (Firme, Frágil, Ponto cego e Lacuna), o que revisar primeiro e o domínio por tópico.
- **Conquistas:** seis medalhas pessoais, sem ranking nem comparação, que a carta da pessoa jogadora abre.
- **Perfil:** dados do cadastro, "Sobre você", tema claro ou escuro, o termo aceito e a saída da conta.
- **Estados da interface:** esqueletos enquanto as telas carregam, aviso quando falta conexão e, se a resposta não grava, o botão "Confirmar de novo".

## Tecnologias

- [Expo](https://expo.dev) SDK 58 com [expo-router](https://docs.expo.dev/router/introduction/), React Native e TypeScript
- Firebase Authentication e Cloud Firestore
- Jest e Testing Library, com o emulador do Firestore para as regras

## Como rodar

### Pré-requisitos

- Node.js 22 (22.13 ou mais novo) ou 24 (24.3 ou mais novo), com npm
- Um projeto Firebase próprio, com:
  - **Authentication** com o provedor "E-mail/senha" ativado;
  - **Cloud Firestore** criado;
  - um **app web** registrado (é dele que sai a configuração do `.env`).
- Java 21 ou mais novo, só para os testes das regras do Firestore

### Passo a passo

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie `.env.example` para `.env` e preencha com a configuração do app web do seu projeto Firebase:

   ```bash
   cp .env.example .env
   ```

3. Entre na sua conta do Firebase pelo terminal (abre o navegador para o login):

   ```bash
   npx firebase login
   ```

4. Publique as regras do Firestore no seu projeto:

   ```bash
   npx firebase deploy --only firestore:rules --project <id-do-seu-projeto>
   ```

5. Grave o conteúdo das lições no banco (ver [Conteúdo](#conteúdo)).

6. Abra o app:

   ```bash
   npm start       # escolha web, Android ou iOS no menu do Expo
   npm run web     # direto no navegador
   ```

   No celular, abra o QR code com o Expo Go.

## Scripts

| Comando | O que faz |
|---|---|
| `npm start` | Sobe o servidor do Expo |
| `npm run web` / `android` / `ios` | Sobe o Expo já na plataforma escolhida |
| `npm test` | Testes da lógica do app (`src/lib`), das telas e dos componentes (nativo e web) |
| `npm run test:watch` | Os mesmos testes, rodando de novo a cada mudança |
| `npm run test:regras` | Testes das regras do Firestore no emulador (precisa de Java) |
| `npm run tipos` | Checagem de tipos do TypeScript |
| `npm run lint` | ESLint |
| `npm run seed:conteudo:check` | Valida o conteúdo de `content/` sem gravar nada |
| `npm run seed:conteudo` | Valida e grava o conteúdo no Firestore |
| `npm run relatorio -- --simulado 100` | Gera o relatório de uma turma de 100 alunos virtuais, sem ler o banco |
| `npm run exportar -- --simulado 100` | Grava a mesma turma em tabelas CSV e no banco fictício, sem ler o banco |

## Conteúdo

As lições e as questões ficam em `content/`, e o JSON é a fonte da verdade:

- `content/topicos.json`: os tópicos, a lição de cada um e os slides do cartão de conceito;
- `content/questoes.json`: as questões (forma A, forma B e prática);
- `content/em-breve.json`: os módulos que ainda não têm questões, só com os títulos das lições.

Para mudar uma questão, edite o JSON e rode o seed de novo. Os ids são fixos, então rodar duas vezes atualiza em vez de duplicar.

```bash
npm run seed:conteudo:check            # só valida, não precisa de credencial
npm run seed:conteudo                  # valida e grava
npm run seed:conteudo -- --prune       # grava e apaga questões que saíram do JSON
```

## Relatório e turma simulada

O relatório para a Beast Maragames é uma página só, com os números da turma em conjunto e nada que identifique alguém: ganho do diagnóstico para a verificação, retenção na revisão, calibração da confiança, quadrantes e perfis de resposta.

Para ver o relatório funcionando antes de haver uma turma usando o app, o `--simulado` sorteia alunos virtuais de perfis variados, que respondem às lições com as mesmas regras do app (`src/lib/simulacao.ts`). Nada disso lê ou grava o Firestore, e a página avisa no topo que os dados são simulados.

```bash
npm run relatorio -- --simulado 100 --semente 1250808581   # a mesma semente gera sempre a mesma turma
npm run relatorio -- --simulado 100 --cenario nulo         # um cenário só: base, nulo, confianca_cega, forma_b_dificil ou certeza_protege
npm run exportar -- --simulado 100 --semente 1250808581    # a mesma turma em tabelas CSV
```

Os cenários servem para conferir as contas. No **nulo** ninguém aprende nem esquece, e o relatório tem que mostrar ganho perto de zero; na **confiança cega** a certeza não depende de saber, e a calibração tem que cair a zero.

O relatório sai em `relatorio/simulado/` e as tabelas em `exportacao/`, duas pastas fora do git. Sem `--simulado`, os dois comandos leem o Firestore e pedem a chave de conta de serviço (ver [Conteúdo](#conteúdo)).

Gravar no Firestore pede a chave de conta de serviço do projeto em `serviceAccountKey.json`, na raiz. Para gerá-la, abra o console do Firebase em **Configurações do projeto → Contas de serviço → Gerar nova chave privada** e salve o arquivo baixado com esse nome. A chave dá acesso total ao banco: ela está no `.gitignore`, nunca deve entrar no repositório e não deve ser enviada a ninguém.

## Estrutura

```
src/
  app/          telas e rotas (expo-router); (app)/ é a parte logada
  components/   componentes das telas
  hooks/        busca de dados para as telas
  lib/          regras do app em funções puras (lição, XP, quadrantes, sequência...)
  data/         contrato de acesso ao banco e a implementação com Firebase
  constants/    textos, tema e termo
  types/        tipos do domínio (perfil, questão, resposta...)
  test/         apoio aos testes (repositório em memória)
  __tests__/    testes das telas; os de cada pasta ficam no __tests__/ dela
assets/         ícone, splash, logo e mascote
content/        lições e questões em JSON
regras/         testes das regras do Firestore
scripts/        seed do conteúdo, exportação e relatório
firestore.rules regras de segurança do banco
docs/           documentação
```

## Histórico

O app foi entregue em partes ao longo da disciplina, de outubro a novembro de 2026. O que entrou em cada entrega está no fim de [docs/arquitetura.md](docs/arquitetura.md#entregas).

## Licença

[MIT](LICENSE)
