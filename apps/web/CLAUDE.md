# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

DT Money: a single-page personal finance app (Rocketseat course project) for recording income/outcome transactions, with a summary (income, outcome, total), search, type filter, sorting, and edit/delete. UI text is in Brazilian Portuguese; currency and dates are formatted as `pt-BR` / BRL (`src/utils/formatter.ts`).

## Stack

- React 18 + TypeScript 4, bundled with Vite 3
- styled-components 5 for styling, with a typed theme
- Radix UI (`react-dialog`, `react-radio-group`) for the modal and the income/outcome toggle
- react-hook-form + zod (`@hookform/resolvers/zod`) for forms
- `use-context-selector` for global state
- phosphor-react for icons
- axios for HTTP and TanStack Query (v5) for server state
- json-server is a leftover dev dependency and is not used

## Commands

Both `yarn.lock` and `package-lock.json` are committed. The README uses `yarn`.

- `yarn dev`: start the Vite dev server
- `yarn build`: type-check with `tsc`, then `vite build`
- `yarn preview`: serve the production build
- `yarn lint` / `yarn lint:fix`: ESLint on `src` (`.ts`/`.tsx`)
- The API must be running (`apps/api`, port 3333) for the app to show data. `dev:server` (json-server) is legacy.

There is no test framework set up.

`.eslintrc.json` extends `@rocketseat/eslint-config/react`, but that package is not in `package.json`. You must install it before `yarn lint` will work.

## Architecture

**Data comes from the API (`apps/api`, Fastify + Prisma).** `src/services/api.ts` is the axios instance (`VITE_API_URL`, default `http://localhost:3333`). `src/services/transactions.ts` and `src/services/goals.ts` hold the request functions and the shared types (`Transaction`, `TransactionFilters`, ...). Server state is managed by TanStack Query (`QueryClientProvider` in `App.tsx`, client in `src/lib/queryClient.ts`) and exposed through hooks in `src/hooks/`:
- Queries: `useTransactions` (follows the active filters), `useAllTransactions` (unfiltered, feeds `useMonthlyMetrics`), `useSummary`, `usePaymentStatus` (payment overview), `useGoals`.
- Mutations: `useCreateTransaction`, `useUpdateTransaction`, `useDeleteTransaction` (`useTransactionMutations.ts`), `useSetGoal`, `useRemoveGoal`. Transaction mutations invalidate the whole `["transactions"]` key, so list, summary and payment status refetch together.
- Search, type filter and sorting are applied by the API (`/transactions?q&type&sort`), and the summary follows them. Payment status (`paymentStatus`, `remaining`) comes on each outcome from the API, computed over all transactions. Spec: `docs/specs/2026-11-23-status-pagamento-saidas.md`.
- Transaction ids are UUID strings.

**Contexts hold UI state only.** `TransactionsContext` keeps `query`, `typeFilter` and `sortOrder`; `GoalsContext` keeps `selectedMonth`. Consumers read single fields with `useContextSelector(Ctx, ctx => ctx.x)`, not `useContext`, so keep doing that. `useTransactionFilters` turns the context values into the `TransactionFilters` the services expect.

**UI layout:** `App.tsx` wraps everything in `QueryClientProvider` → `ThemeProvider` → `GlobalStyles` → `TransactionsContextProvider` → the single page `pages/Transactions`. Shared components live in `src/components/` and page-only components in `src/pages/Transactions/components/`. The Transactions page controls `NewTransactionModal`, a Radix Dialog used for both create and edit: it opens in edit mode when it receives a `transaction` prop.

## Conventions

- Each component folder has `index.tsx` plus `styles.ts`. Styles are imported as a namespace with a one-letter alias (`import * as S from './styles'`, also `T`, `N`, etc.).
- Use theme tokens through `props.theme['gray-800']`, etc. (`src/styles/themes/default.ts`). `src/@types/styled.d.ts` adds the theme's types to styled-components' `DefaultTheme`.
- Components are named exports (`export function X`).
- Form schemas are defined with zod next to the component, and the form type comes from `zod.infer`.
