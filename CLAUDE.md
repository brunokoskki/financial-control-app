# Fluxo (nome provisório)

- App mobile de controle financeiro pessoal em Expo (React Native + TypeScript).
- A tela principal é um **calendário do mês**: cada dia mostra flags (vencimento, recebimento, gasto alto) e tocar num dia abre os lançamentos.
- Card de saldo no topo; tocar nele abre o extrato clássico.
- Dono do projeto trabalha sozinho, nível iniciante/intermediário: explique o *porquê*, com pouco jargão, em mudanças pequenas e testáveis.
- **Leia `docs/PROJECT_CONTEXT.md`** (ideia, decisões, roadmap, perguntas em aberto). `docs/finance-calendar-app.html` é o protótipo visual de referência. Só itens **[Decidido]** são definitivos.

## Estrutura

```
App.tsx                  carrega fontes, SafeAreaProvider, monta HomeScreen
src/types/               tipos (Transaction, DayFlags...)
src/theme/               colors.ts (tokens do protótipo), fonts.ts
src/data/                mockTransactions.ts + useTransactions.ts (ÚNICO ponto de acesso aos dados)
src/logic/               funções puras: dates, money, calendar, flags, transactions
src/components/          componentes de interface (sem regra de negócio)
src/screens/HomeScreen   guarda o estado e junta tudo
```

## Convenções

- Dinheiro = **inteiro em centavos** (negativo = saída). Só `formatBRL` (`src/logic/money.ts`) transforma em texto.
- Datas = texto `"AAAA-MM-DD"`, horas = `"HH:mm"`. Mês em `{ year, month }` com month 0–11 (como no JavaScript).
- **Flags do calendário são derivadas** dos lançamentos (`src/logic/flags.ts`), nunca escritas à mão. O limite de "gasto alto" é `HIGH_SPEND_THRESHOLD_CENTS`; o critério ainda está em aberto.
- Compra no crédito **não altera o saldo**; só a fatura (`kind: 'bill'`) paga altera. Decisão provisória.
- Lógica fica em `src/logic` (funções puras); componentes só recebem dados por props. Trocar o mock por banco = mudar apenas `useTransactions.ts`.
- `react-native-safe-area-context` (não o `SafeAreaView` do react-native). Calendário feito à mão; extrato em `Modal` nativo.
- Instale pacotes com `npx expo install <pacote>` (escolhe a versão compatível com o SDK).
- Fora do escopo por enquanto: backend/Supabase, login, banco local, novo lançamento, saldo projetado, importação.
- `AGENTS.md` veio do template do Expo (regras gerais de Expo); vale lê-lo.

## Como rodar

```bash
npm install
npx expo start        # escaneie o QR code com o app Expo Go
npx tsc --noEmit      # checagem de tipos
npx expo-doctor       # diagnóstico do projeto
```
