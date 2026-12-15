# Fluxo — Contexto do Projeto

> **Nome provisório.** "Fluxo" foi usado só como título do protótipo; o nome real ainda não foi decidido.
> Este documento reúne tudo que foi discutido até agora sobre a ideia. Itens marcados como **[Decidido]** vieram do dono do projeto; itens marcados como **[Sugestão]** são propostas que ainda não foram validadas.

---

## 0. Como usar este documento (instruções para o Claude Code)

- Leia este arquivo antes de qualquer tarefa. O arquivo `finance-calendar-app.html` é o **protótipo visual de referência**: ele define layout, cores e comportamento esperados da tela principal.
- O dono do projeto trabalha **sozinho** e está em nível iniciante/intermediário de programação. Prefira explicações **claras, passo a passo e com pouco jargão**, e explique o *porquê* das decisões, não só o código.
- Faça mudanças pequenas e testáveis. Antes de adicionar uma dependência nova, explique por que ela é necessária.
- O código do app em Expo foi escrito em conversa anterior e **ainda não foi executado nem testado**. Trate-o como ponto de partida, não como base garantida.

---

## 1. Resumo em uma frase

Um app de controle financeiro pessoal cuja **tela principal é um calendário**: cada dia mostra o que vence, o que entra e onde houve mais gastos, e tocar num dia abre o detalhe de todos os lançamentos daquele dia.

---

## 2. Origem da ideia

A ideia partiu do próprio dono do projeto: um app de finanças com interface em formato de calendário, mais voltado ao uso pessoal. Ele não encontrou nenhum app de finanças que faça isso de forma **intuitiva, visual e funcional** e considera a ideia um diferencial claro.

Pela conversa, o projeto **não é trabalho de curso**. É uma ideia de negócio que ele quer:

1. Transformar em escopo bem definido;
2. Usar como peça de **currículo/portfólio**;
3. Eventualmente **oficializar** como produto para gerar renda.

---

## 3. Problema / dor a ser resolvida

> Esta seção descreve a dor **como hipótese**. O dono do projeto expressou a ideia pelo lado da solução; a dor abaixo foi deduzida da conversa e precisa ser validada com usuários reais.

**Hipóteses de dor:**

- Em apps de banco e de finanças, o **extrato** (o que já aconteceu) e o **calendário de contas** (o que vai acontecer) costumam ser telas separadas. O usuário precisa montar o quadro mental sozinho.
- Listas de lançamentos em ordem cronológica não deixam **padrões de tempo** visíveis: quais dias do mês pesam mais, quando as faturas se concentram, quando o dinheiro entra.
- Saber "quanto tenho agora" é fácil; saber **"como vai ficar meu mês"** exige esforço.
- Apps de controle financeiro tendem a ser tabulares e burocráticos, o que desmotiva o hábito de registrar e consultar.

**Pergunta a validar:** as pessoas realmente sentem essa dor a ponto de trocar (ou somar) um app novo ao que já usam?

---

## 4. Proposta de valor

Dar ao usuário uma **visão do mês no tempo**, em uma única tela:

- **O que já passou:** onde o dinheiro foi, dia a dia.
- **O que vem aí:** vencimentos de faturas e recebimentos previstos.
- **Onde estou agora:** saldo atual sempre visível no topo.

Em vez de "uma lista para ler", o app oferece "um mapa do mês para escanear com os olhos".

---

## 5. Conceito da interface (spec da tela principal) — [Decidido]

### 5.1 Estrutura da tela

1. **Topo: card de saldo atual.** Mostra o saldo e um resumo de entradas e saídas do mês. Ao tocar, abre o **extrato no formato clássico** de apps de banco (lista cronológica agrupada por dia).
2. **Centro: calendário do mês.** É o elemento principal da tela.
3. **Abaixo: painel de detalhe do dia selecionado.**

### 5.2 Flags do calendário

| Flag | Significado | Cor no protótipo |
|---|---|---|
| Destaque no dia atual | Hoje | azul/violeta (`#6E8BFF`) |
| Vencimento | Dia de vencimento de próximas faturas/contas | âmbar (`#F5B94E`) |
| Recebimento | Dia em que vai entrar dinheiro | verde (`#35D0A5`) |
| Gasto alto | Dias com mais gastos na conta | vermelho (`#FF6B7A`) |

Um mesmo dia pode ter **mais de uma flag** (por exemplo, fatura vencendo e gasto alto). No protótipo isso é resolvido com pontinhos pequenos lado a lado na parte de baixo da célula.

### 5.3 Detalhe do dia

Ao tocar num dia, aparece uma lista com **todos os lançamentos daquele dia, ordenados do menor para o maior valor**, aprofundando em:

- nome/descrição do lançamento;
- **horário**;
- **forma de pagamento** (crédito, débito, transferência, débito automático etc.);
- valor (entradas em verde, saídas em cor neutra);
- total do dia no cabeçalho.

### 5.4 Extrato clássico

Aberto pelo card de saldo. Lista cronológica (mais recente primeiro), agrupada por data, com nome, horário, forma de pagamento e valor. No protótipo é uma "sheet" que sobe de baixo.

---

## 6. Ideias de diferencial e evolução — [Sugestão]

- **Saldo projetado:** como o app já sabe o que vai vencer e o que vai entrar, pode mostrar uma curva de saldo para os próximos dias, não só o saldo de hoje. Pode ser o maior diferencial do produto.
- **Empilhar flags sem poluir:** manter indicadores pequenos (pontos) e deixar o detalhe para o toque no dia.
- **Importação de extrato** (CSV/OFX) e, no futuro, **Open Finance**, para evitar lançamento 100% manual, que cansa rápido e derruba o uso.
- **Recorrências:** lançamentos que se repetem (aluguel, assinaturas, salário) cadastrados uma vez e projetados no calendário.
- **Navegação entre meses** e visão de meses futuros.

---

## 7. Público e objetivo

- **Público:** pessoas físicas que querem controlar finanças pessoais de forma visual (a ideia original fala em um app "mais voltado pro pessoal"). Segmentos mais específicos ainda não foram definidos.
- **Objetivo do projeto:** (1) construir um produto real e funcional, (2) servir de portfólio/currículo, (3) possivelmente virar produto oficial com geração de renda.
- **Modelo de negócio:** não definido. Ainda é preciso decidir se será gratuito, freemium ou pago.

---

## 8. Decisões já tomadas — [Decidido]

- Aplicativo **mobile** feito com **Expo (React Native)**.
- Stack **100% JavaScript/TypeScript** (escolhida entre três opções comparadas: JS/TS completo, híbrido com backend em C#, e local-first com SQLite).
- Projeto desenvolvido **sozinho**, no início.
- Dono pretende começar pelo template do Expo e evoluir a partir do protótipo visual.

**Motivos discutidos para JS/TS:** uma linguagem só no front e no back (importante para quem trabalha sozinho), menos infraestrutura para manter, alta empregabilidade de React/React Native + TypeScript, e caminho natural para uma versão web no futuro (por exemplo com Next.js).

---

## 9. Stack

| Camada | Escolha | Observação |
|---|---|---|
| App | Expo (React Native) + TypeScript | Template `blank-typescript` |
| Backend | Supabase | Postgres, autenticação, storage e regras de segurança por usuário (RLS). **[Sugestão]**: só entrar depois de validar o uso local |
| Banco local (fase inicial) | `expo-sqlite` ou AsyncStorage | **[Sugestão]** |
| Gráficos (futuro) | `react-native-svg` ou `victory-native` | Para a curva de saldo projetado |
| Sheet animada (futuro) | `@gorhom/bottom-sheet` + `react-native-reanimated` | Hoje o extrato usa `Modal` nativo |

---

## 10. Estado atual

### 10.1 Protótipo HTML — `finance-calendar-app.html`

Arquivo único, navegável, que demonstra a ideia: card de saldo, calendário com flags, painel do dia, extrato em sheet. Usa dados fictícios (março, "hoje" fixo no dia 15). É a **referência visual** do app.

### 10.2 Starter em Expo (não testado)

Estrutura escrita para ser colada em um projeto Expo novo:

```
App.tsx
src/
  theme/colors.ts          # tokens de cor
  data/mockData.ts         # tipos + dados fictícios + formatBRL
  components/
    BalanceCard.tsx
    MonthCalendar.tsx      # calendário customizado, com múltiplos pontos por dia
    DayDetailPanel.tsx     # lançamentos do dia, do menor ao maior valor
    ExtratoModal.tsx       # extrato em Modal nativo
```

Decisões de implementação:

- Calendário feito do zero (sem `react-native-calendars`) para controlar os pontos de flag.
- Extrato em `Modal` nativo para não depender de reanimated/gestures na primeira versão.
- Tudo com dados mockados; o mês exibido é o atual e ainda não é navegável.

**Pontos conhecidos a revisar:**

- `SafeAreaView` importado de `react-native` pode estar defasado nas versões atuais; avaliar `react-native-safe-area-context`.
- O mock define flags e lançamentos por dia do mês, sem mês/ano; ao introduzir persistência, usar datas completas.
- Valores monetários no mock são `number` com casas decimais; para dados reais, preferir **inteiros em centavos**.

---

## 11. Design tokens (do protótipo)

```
bg         #0D1117   fundo
panel      #151B26   células/painéis
panel2     #1C2432   card de saldo, dia selecionado
border     #26303F
text       #E7ECF3
textDim    #8C9BAF
textFaint  #5A6577
income     #35D0A5   recebimentos
expense    #FF6B7A   gastos
due        #F5B94E   vencimentos
highlight  #6E8BFF   hoje / seleção
```

Tema escuro. Tipografia do protótipo: Space Grotesk (títulos e números) e Inter (texto). Moeda: **R$**, formato `pt-BR`.

---

## 12. Modelo de dados preliminar — [Sugestão]

Ponto de partida para discussão, não definitivo:

- **accounts**: `id`, `name`, `type` (conta corrente, cartão, dinheiro), `initial_balance_cents`
- **transactions**:
  - `id`, `account_id`, `description`
  - `amount_cents` (positivo = entrada, negativo = saída)
  - `date`, `time`
  - `payment_method`
  - `category`
  - `kind`: `expense` | `income` | `bill` (conta/fatura a vencer)
  - `status`: `pending` | `paid`
  - `recurrence` (nenhuma, mensal etc.)
- **Flags do calendário são derivadas**, não armazenadas: vencimento = `kind = bill` e `status = pending`; recebimento = `kind = income` futuro; gasto alto = soma de saídas do dia acima de um limite.

---

## 13. Roadmap sugerido — [Sugestão]

1. Rodar o starter no Expo Go e confirmar que a tela principal reproduz o protótipo.
2. **Navegação entre meses** (botões ‹ ›).
3. **Persistência local** (`expo-sqlite` ou AsyncStorage) substituindo o `mockData.ts`.
4. **Tela de novo lançamento** (valor, categoria, data, hora, forma de pagamento, recorrência).
5. **Saldo projetado** com base em vencimentos e recebimentos cadastrados.
6. Definir o critério de **"gasto alto"** e aplicar às flags.
7. Importação de extrato (CSV/OFX).
8. Só então: conta na nuvem (Supabase), sincronização e autenticação.

**Princípio:** validar o uso real consigo mesmo/poucas pessoas antes de investir em infraestrutura de nuvem.

---

## 14. Riscos e pontos de atenção

- **LGPD e dados sensíveis:** são dados financeiros pessoais. Pensar desde o MVP em criptografia, política de privacidade clara e coleta mínima de dados.
- **Plano gratuito do Supabase tem limites** (projetos inativos podem ser pausados). Aceitável para prototipar, mas relevante antes de lançar.
- **Hábito de registro:** se o lançamento for 100% manual, o uso tende a cair. Importação de extrato pode ser decisiva.
- **Concorrência:** apps de finanças já existentes são muitos. O diferencial precisa ser percebido logo na primeira tela (o calendário).
- **Escopo:** projeto solo, então manter o MVP enxuto.

---

## 15. Perguntas em aberto

- Qual será o **nome** do produto?
- Como definir **"gasto alto"**: valor fixo, percentual do saldo ou comparação com a média dos dias do mês?
- Lançamentos serão **manuais**, **importados**, ou os dois no MVP?
- O app terá **conta/login** desde o início ou será local-first?
- Haverá suporte a **múltiplas contas e cartões** no MVP? Como tratar faturas de cartão (data de fechamento vs. vencimento)?
- **Modelo de negócio:** gratuito, freemium ou pago?
- Quem é o **primeiro usuário-alvo** a validar a ideia?
- Plataforma inicial: **Android, iOS ou ambos**?
