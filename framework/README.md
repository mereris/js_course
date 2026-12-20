# React + TypeScript + Vite

## Запуск:
```bash
cd framework
nvm use      # или fnm use
corepack enable
yarn install
yarn dev  #открываем в браузере http://localhost:5173
```
## Структура

- `src/components/` - компоненты (Header, Footer, Snowfall, Field, LoginForm, LoginCard, MessageBox, SocialButton, SocialButtons)
- `src/store/authStore.ts` - состояние (стейт-менеджер Zustand для удобного хранения и представления данных)
- `src/auth.ts`, `src/storage.ts` - логика валидации и хранения
- `tests/` - тесты логики и компонентов

## Ответы на вопросы:

**❓ Обоснование выбора библиотеки для тестирования**

Выбран ранее используемый vitest, а также @testing-library который позволяет проверять интерфейс, имитировать настоящие действия внутри формы.