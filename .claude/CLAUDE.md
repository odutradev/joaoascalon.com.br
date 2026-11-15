# Frontend standards guide

This guide defines this frontend's architecture, component, state and code rules. Following it is **mandatory**.

**Directive:** before creating or refactoring pages, components, hooks or stores, read this guide and follow exactly the structure and standards described here. Before creating a component or hook, look for an existing equivalent in the project.

**Reply language:** always talk to the user in Brazilian Portuguese (pt-BR): answers, explanations, questions, plans and summaries. This guide is written in English only because AI models follow English instructions more reliably. Code, identifiers and commit messages follow the rules below.

## 1. Stack

| Item | Choice |
| :--- | :--- |
| Framework | React + Vite |
| Language | TypeScript (100% typed) |
| Base components | Material UI |
| Styling | Styled Components |
| Global state | Zustand |
| Requests | Axios |
| Forms | Zod |
| E2E tests | No E2E |

## 2. Architecture: Folders by type

The root of `src` splits code by role: API actions, components, hooks, pages, routes, stores, styles and utilities.

**Rules:**

- API calls live in `src/actions/<domain>`. Components and pages never call the HTTP client directly.
- Reusable components live in `src/components`, one per folder.
- Custom hooks live in `src/hooks`, one per folder, always prefixed with `use`.
- Each page lives in `src/pages/<page>` and declares its layout metadata (title, permissions).
- Global state lives in `src/stores/<store>`. Local state stays in the component.
- Helpers, types and validations live in `src/utils/functions`, `src/utils/types` and `src/utils/validations`.

**Folder structure:**

```text
.
└── src/
    ├── actions/
    │   └── user/
    │       └── index.ts  # chamadas à API
    ├── assets/
    │   ├── config/
    │   │   └── index.ts
    │   └── data/
    │       └── index.ts  # dados estáticos
    ├── components/
    │   └── userCard/
    │       ├── subcomponents/
    │       │   └── userAvatar/
    │       │       └── index.tsx  # subcomponente do componente
    │       ├── index.tsx  # componente
    │       ├── skeleton.tsx  # skeleton
    │       ├── styles.ts  # estilos
    │       └── types.ts  # props
    ├── hooks/
    │   └── useAction/
    │       └── index.ts  # hook
    ├── pages/
    │   └── users/
    │       ├── hook/
    │       │   ├── index.ts  # orquestrador da página
    │       │   └── types.ts
    │       ├── sections/
    │       │   └── summary/
    │       │       └── index.tsx  # seção
    │       ├── subcomponents/
    │       │   └── userFilters/
    │       │       └── index.tsx  # subcomponente local
    │       ├── tabs/
    │       │   └── details/
    │       │       └── index.tsx  # aba
    │       ├── index.tsx  # página
    │       ├── skeleton.tsx  # skeleton
    │       └── table.tsx  # tabela
    ├── routes/
    │   └── index.tsx  # rotas e proteção
    ├── stores/
    │   ├── system/
    │   │   └── index.ts  # tema e permissões
    │   └── user/
    │       └── index.ts  # estado global
    ├── styles/
    │   └── theme.ts
    └── utils/
        ├── functions/
        │   └── index.ts
        ├── types/
        │   └── user/
        │       └── index.ts  # tipos
        ├── validations/
        │   └── user/
        │       └── index.ts
        └── api.ts  # instância HTTP
```

**Global and local scope:**

- **Global:** components and hooks used by more than one page live in `src/components` and `src/hooks`.
- **Local:** what only one page uses lives inside its folder, in `subcomponents/`, with one folder per subcomponent.
- A global component can have its own `subcomponents/`, used only by it.
- Never import something local from another page. Once it is used in more than one place, move it to the global folder.

**Pages:**

- Each page has a `hook/` folder with `index.ts` and `types.ts`. The hook (`useUsersPage`) orchestrates the page: state, API calls, derived values and handlers.
- The page index and its local subcomponents consume that hook instead of drilling state through props. State shared between them lives in a page store or context read by the hook, so all of them see the same value.
- When a page grows, split it as needed into folders such as `tabs/` and `sections/` (or `steps/`, `modals/`), one folder per part, with the same structure as a component. Don't create these folders before you need them.
- The loading state lives in `skeleton.tsx`, next to the index, not inside the component.
- Columns, formatting and table setup live in `table.tsx`, next to the index.

```tsx
const UsersPage = () => {
  const { isLoading } = useUsersPage()
  if (isLoading) return <UsersSkeleton />
  return <UserFilters />
}

const UserFilters = () => {
  const { filters, handleSearch } = useUsersPage()
  return <SearchInput value={filters.search} onChange={handleSearch} />
}
```

## 3. Naming

- **Identifier language:** English. User-facing copy stays in Portuguese.

| Element | Standard | Example |
| :--- | :--- | :--- |
| Components | PascalCase | `<UserCard />` |
| Functions and hooks | camelCase | `updateUser(), useUserStore()` |
| Variables and props | camelCase | `userId, foundUser` |
| Types and interfaces | PascalCase | `interface UserCardProps {}` |
| Constants and static data | camelCase | `const baseUrl = import.meta.env.VITE_BASEURL` |
| Component folders and files | camelCase | `userCard/` |
| Utility files | camelCase | `userService/index.ts` |
| Folders | camelCase | `validations/` |
| Hooks | prefix `use` + camelCase | `useUserStore` |
| Event handlers | handle prefix | `handleSave` |
| Callback props | prefix `on` | `onSaved` |
| Type prefix | No prefix | `UserCardProps` |
| Booleans | With a verb (is, has, should) | `isActive` |
| Utility organization | Folder + index.ts | `userService/index.ts` |
| Environment variables | SCREAMING_SNAKE with the bundler prefix | `VITE_BASEURL` |

## 4. Components

- **Declaration:** Arrow with typed props. Arrow function with the type on the props.
- **Structure:** Folder with index, styles and types. One component per folder with `index.tsx`, `styles.ts` and `types.ts`.
- **Exports:** Mixed. Default for the file's main component, hook or store and named for types and API functions. One component per file.
- **Props:** always typed in the component's types file.
- **Base components:** Material UI. MUI's base components and theme system.
- **Styles:** Styled Components. Styles in `styles.ts` with access to the theme.

```text
userCard/
├── index.tsx
├── styles.ts
└── types.ts
```

## 5. State

- **Local:** `useState` for state only the component uses.
- **Global:** Zustand. Small stores, with persistence via middleware.

```typescript
const { user, setUser } = useUserStore()
```

## 6. Data and API

- **API layer:** actions/ folder. API calls grouped by domain in `src/actions/<domain>`. Components and pages never call the HTTP client directly.
- **Requests:** Axios. Instance configured with baseURL and interceptors.
- **Async actions:** useAction hook. A single hook runs the action with pending, success and error toasts and a callback at the end.

```typescript
useAction({
  action: async () => await updateUser(data),
  toastMessages: { pending: 'Salvando...', success: 'Salvo', error: 'Erro ao salvar' },
  callback: () => navigate('/users')
})
```

## 7. Forms

**Zod**. Schemas with inferred types. Submission uses the async action pattern above.

```typescript
const userSchema = z.object({ name: z.string().min(1) })
```

## 8. Code style

- **Imports:** Alias per folder. One alias for each root folder of the project.
- **Import organization:** Free. No ordering rule; left to the formatter.
- **Semicolons:** Semicolons.
- **Quotes:** Double quotes. JSX attributes always use double quotes.
- **Comments:** Free. Comments when they help explain why.

## 9. Required principles

### Strict typing

`any` is forbidden. Types come from schemas and interfaces.

✅ Do:
```typescript
type User = z.infer<typeof userSchema>
```

❌ Don't:
```typescript
const user: any = req.body
```

### Protected private routes

Private routes without a token redirect to sign in.

✅ Do:
```typescript
return privateRoute && !token ? <Navigate to="/signin" /> : element
```

### Permissions per page

Each page declares the permissions it requires, checked by the system store.

✅ Do:
```typescript
const metadata: Partial<LayoutProps> = { requiredPermissions: ['manage_users'] }
```

❌ Don't:
```typescript
if (user.role === 'admin') { ... }
```

### Lazy-loaded routes

Pages load on demand, with code splitting per route.

✅ Do:
```typescript
const UsersPage = lazy(() => import('@pages/users'))
```

### Mobile-first

Styles start from mobile and grow with breakpoints.

✅ Do:
```typescript
padding: 1rem;
@media (min-width: 768px) { padding: 2rem; }
```

❌ Don't:
```typescript
@media (max-width: 768px) { padding: 1rem; }
```

### Accessibility (WCAG)

Semantic elements, labels on icon buttons and visible focus.

✅ Do:
```typescript
<IconButton aria-label="Excluir usuário">
```

❌ Don't:
```typescript
<div onClick={remove}>
```

### Theme colors and spacing

No hard-coded colors or spacing: use the theme.

✅ Do:
```typescript
color: ${({ theme }) => theme.palette.primary.main};
```

❌ Don't:
```typescript
color: #1976d2;
```

### Persisted stores

State that must survive a reload uses the persistence middleware.

✅ Do:
```typescript
create<UserStore>()(persist((set) => ({ ... }), { name: 'user' }))
```

## 10. Tests

- Unit tests are not required.
- E2E tests are not required.
- Before opening a PR, run the linter and the E2E suite in headless mode.

## 11. Commits and Git

- **Format:** Conventional Commits. `<type>: <short description>`, with type one of `feat`, `fix`, `docs`, `style`, `refactor`, `test` and `chore`. Imperative verb, no trailing period.
- **Language:** Commit messages in English.
- **Granularity:** By logical part. When done, group the changes into cohesive parts (config, types, feature, tests, docs) and make one commit for each.
- **Scope:** No scope. Only the type before the colon.
- **Message:** Subject only. One short line, up to 72 characters.
- **When to commit:** When the task is done. Commit without waiting to be asked, as soon as each part is ready and typecheck, lint and tests pass.
- **AI co-authorship:** No AI co-authorship. Never add `Co-Authored-By` or any mention of AI to messages.
- **When finished:** after the last commit, list every commit made in the task, one per line, as `{hash} {message}`, using the short hash.
- Never commit environment files (`.env`), secrets, builds or `node_modules`.
- **Branches:** type/description. Change type prefix and a kebab-case description.

Example history for a feature:

```text
1a2b3c4  feat: add user types and actions
240eb3d  feat: add user card and profile page
2df22b6  test: add user profile e2e tests
37d5a2f  docs: document user profile
```

```text
feat/user-profile
fix/login-redirect
docs/readme
```

## 12. Docker and deploy

### Docker

- The app has a multi-stage `Dockerfile` in its own folder: a `builder` stage (`npm ci` and build) and a `runner` stage with only what is needed to run.
- Base image for Node stages: `node:22-alpine`. Do not change the version unless asked.

- Frontend: Vite variables come in as `ARG` and become `ENV` before the build (`VITE_API_URL`), because Vite inlines them into the build. Never read secrets in the frontend.
- The frontend runner is `nginx:alpine` serving `dist` with the app's `nginx.conf`.
- Every container listens on port 80. The external port is set in compose or in the deploy.
- Every folder with a `Dockerfile` has a `.dockerignore` that ignores `node_modules`, `dist`, `.git`, `.env`, `.env.*` and docs. Never copy `.env` into the image: configuration comes from environment variables.

### Nginx

- nginx serves the frontend static build with SPA fallback: `try_files $uri $uri/ /index.html`.

- `gzip` on for text, JS, CSS, JSON and SVG.
- Security headers on every response: `X-Frame-Options`, `X-Content-Type-Options` and `Referrer-Policy`.
- Cache: `/assets/` for 1 year and `immutable`; `index.html` never cached so updates are instant.
- The `/healthz` endpoint returns 200 for the healthcheck.

### Reference files

#### `Dockerfile`

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine AS runner
RUN rm -rf /etc/nginx/conf.d/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### `.dockerignore`

```text
node_modules
dist
.git
.gitignore
.env
.env.*
*.local
npm-debug.log*
CLAUDE.md
README.md
```

#### `nginx.conf`

```nginx
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/javascript application/javascript application/json image/svg+xml;

    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        access_log off;
    }

    location = /index.html {
        add_header Cache-Control "no-store, no-cache, must-revalidate";
        expires 0;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /healthz {
        access_log off;
        return 200 "healthy\n";
    }
}
```

## 13. Publishing

This project publishes with [project-publisher](https://www.npmjs.com/package/project-publisher). npx. Runs without installing anything in the project.

| Flag | Step | What it does |
| :--- | :--- | :--- |
| `--bump-package` | Bump version | Increments the package.json patch (1.0.9 becomes 1.1.0). |
| `--build` | Build | Runs the package.json build script. |
| `--push` | Push to git | Runs git add, commit "chore: bump version to X" and pushes the branch. |

Steps run in flag order. Default command:

```bash
npx project-publisher --bump-package --build --push
```

**Before publishing:**

- Commit all of the task's work following the commit rules. The `--push` flag runs `git add .` and creates the commit `chore: bump version to X`: any pending change would end up in that commit.
- The working tree must be clean, except for what publishing itself changes.
- The push goes to the `master` branch.
- The bump only raises the patch. To change minor or major, edit the version in `package.json` by hand before running.

### Required question at the end of every task

When you finish **every** task that changed files, after committing as described in the commits section and with typecheck, lint and build passing, your last action is to ask whether to publish. Use the interactive question tool (`AskUserQuestion`), which shows a box with buttons:

- **Question:** "Do you want to bump the version and publish?"
- **Header:** "Publish"
- **Options:**
  - **Yes, publish**: bump version, build, push to git → runs `npx project-publisher --bump-package --build --push`
  - **Version and push only**: bump version, push to git → runs `npx project-publisher --bump-package --push`
  - **Not now**: Nothing is published.

If the tool is not available, ask the same question in text as the last line of your reply, listing the options.

- Only run the command for the chosen option. On "Not now", run nothing and do not ask again in the same task.
- Do not ask when the task changed no files (questions, reads or explanations only).
- Do not ask if the build, tests or typecheck failed: fix them first or say that publishing is blocked.

## 14. Reference example

Use these files as a template. They follow every rule above.

### `src/components/userCard/index.tsx`

```tsx
import { Button, Typography } from "@mui/material";
import { Container } from "./styles";
import type { UserCardProps } from "./types";
import useAction from "@hooks/useAction";
import { updateUser } from "@actions/user";

const UserCard = ({ userId, name, onSaved }: UserCardProps) => {
  const handleSave = () =>
    useAction({
      action: async () => await updateUser(userId, { name }),
      toastMessages: {
        pending: "Salvando...",
        success: "Salvo com sucesso",
        error: "Erro ao salvar"
      },
      callback: onSaved
    });

  return (
    <Container>
      <Typography variant="h6">{name}</Typography>
      <Button variant="contained" onClick={handleSave}>Salvar</Button>
    </Container>
  );
};

export default UserCard;
```

### `src/components/userCard/styles.ts`

```typescript
import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
`
```

### `src/components/userCard/types.ts`

```typescript
export interface UserCardProps {
  userId: string;
  name: string;
  onSaved?: () => void;
}
```

### `src/actions/user/index.ts`

```typescript
import type { User } from "@utils/types/user";
import api from "@utils/api";

export const updateUser = async (userId: string, data: Partial<User>) => {
  const response = await api.patch<User>(`/users/${userId}`, data);
  return response.data;
};
```

### `src/stores/user/index.ts`

```typescript
import type { User } from "@utils/types/user";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserStore {
  user: User | null;
  setUser: (user: User | null) => void;
}

const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user })
    }),
    { name: "user" }
  )
);

export default useUserStore;
```

## 15. Checklist before delivering

- [ ] Names follow the naming table and are in English.
- [ ] Files are in the right folder for the architecture.
- [ ] Local code stays inside its page or component, and shared code lives in the global folders.
- [ ] Components follow "Folder with index, styles and types" and "Arrow with typed props".
- [ ] Props and state are typed, with no `any`.
- [ ] API calls go through "actions/ folder" and use "useAction hook".
- [ ] Styles use Styled Components with theme tokens.
- [ ] Imports follow "Alias per folder".
- [ ] Principle "Strict typing" applied.
- [ ] Principle "Protected private routes" applied.
- [ ] Principle "Permissions per page" applied.
- [ ] Principle "Lazy-loaded routes" applied.
- [ ] Principle "Mobile-first" applied.
- [ ] Principle "Accessibility (WCAG)" applied.
- [ ] Principle "Theme colors and spacing" applied.
- [ ] Principle "Persisted stores" applied.
- [ ] Publish question asked as the last action, if the task changed files.
