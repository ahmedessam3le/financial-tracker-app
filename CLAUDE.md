# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://localhost:5173 (may use 5174+ if port taken)
npm run build     # tsc type-check + vite production build
npm run lint      # eslint
npm run preview   # preview production build
```

There are no tests. TypeScript is the main correctness gate — always run `npx tsc --noEmit` after changes.

## Architecture

Single-page React 19 app. No routing. Stack: **React + TypeScript + Vite + Tailwind CSS v3 + Recharts**.

### State & persistence

Two React contexts wrap the entire app (`App.tsx`):

- **`ThemeContext`** (`src/context/ThemeContext.tsx`) — manages `'light' | 'dark'` theme, toggles the `dark` class on `<html>`, persists to `localStorage` under key `budget-theme`. An inline script in `index.html` pre-applies the class before React hydrates to prevent flash.

- **`BudgetContext`** (`src/context/BudgetContext.tsx`) — owns all financial state: `transactions[]`, `monthlyBudget`, plus two `useMemo` derived values (`summary` for totals/balance, `categoryBreakdown` for pie chart data, `currentMonthExpenses` for budget progress). Persists to `localStorage` under key `budget-tracker-v1` via `src/lib/storage.ts`. The `PersistedState` type in `src/types/transaction.ts` defines exactly what is saved.

### Theming

Tailwind is configured with `darkMode: 'class'`. Every component uses paired classes like `bg-white dark:bg-zinc-900`. The `SpendingChart` component is the only one that reads `useTheme()` directly because Recharts tooltip/legend use inline styles that can't use Tailwind classes.

### Key files

| Path | Purpose |
|---|---|
| `src/types/transaction.ts` | All TypeScript interfaces — start here when adding data fields |
| `src/constants/categories.ts` | Category lists and hex color map — single source of truth for both chart `Cell` fills and transaction row badges |
| `src/lib/format.ts` | `formatCurrency` (EGP via `Intl.NumberFormat`), `todayKey()`, `currentMonthKey()` |
| `src/lib/storage.ts` | `loadState` / `saveState` — backfills missing fields for old localStorage data |

### Adding a new persistent field

1. Add the field to `PersistedState` in `src/types/transaction.ts`
2. Add a backfill default in `loadState()` in `src/lib/storage.ts`
3. Add `useState` + `useEffect` persistence + context value exposure in `BudgetContext.tsx`
4. Add the field to `BudgetContextValue` in `src/types/transaction.ts`
