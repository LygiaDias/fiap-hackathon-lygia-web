# SeniorEase — Web

Plataforma web (React + TypeScript) , criada para o Hackathon de Front-End Engineering
com o tema **Acessibilidade para Idosos em Plataformas Digitais**. O objetivo é dar autonomia, confiança
e clareza a usuários idosos ao organizar suas atividades acadêmicas e profissionais.

## Como rodar

```bash
npm install
npm run dev        # ambiente de desenvolvimento (http://localhost:5173)
npm run test       # testes unitários e de componente (Vitest + Testing Library)
npm run lint       # oxlint
npm run typecheck  # tsc -b
npm run build      # build de produção (tsc -b && vite build)
npm run preview    # serve o build de produção localmente
```

Todos os dados (preferências, tarefas, perfil) são salvos no `localStorage` do
navegador, por trás de uma camada de repositório — trocar por uma API real no futuro não exige
mudanças no domínio ou na UI.

> **Windows + PowerShell:** se `npm install` falhar com "a execução de scripts foi desabilitada
> neste sistema", é a política padrão do PowerShell bloqueando scripts `.ps1` (não é um problema do
> projeto). Rode `npm.cmd install` / `npm.cmd run dev`, ou libere scripts para o seu usuário uma única
> vez com `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## Arquitetura

Estrutura por módulo (fatias verticais), cada um seguindo Clean Architecture internamente:

```
src/
  modules/
    preferences/   → Painel de Personalização
      domain/      → entidades, interface de repositório, casos de uso (puros, sem UI)
      infra/       → implementação do repositório via localStorage
      presentation/→ Context + componentes + página
    tasks/         → Organizador de Atividades
    profile/       → Perfil do Usuário
  shared/
    ui/            → componentes acessíveis reutilizáveis (Button, Toggle, RadioGroup, Modal, Toast...)
    contexts/      → ConfirmationContext (confirmação global) e ToastContext (feedback + aria-live)
    accessibility/ → hooks de acessibilidade (prefers-reduced-motion)
    infra/storage/ → LocalStorageClient genérico
  app/             → composição de providers, rotas, layout e a Home
    pages/HomePage.tsx → tela inicial (saudação, atalhos, CTA)
    AppLayout.tsx      → injeta a saudação do perfil no header do AppShell
  styles/          → tokens.css (design tokens dinâmicos) e global.css
```

Os casos de uso (`domain/usecases`) são classes simples com `execute()`, recebendo a interface do
repositório por injeção de dependência no construtor — não dependem de React nem de `localStorage`
diretamente, o que os torna testáveis isoladamente (veja os arquivos `*.usecases.test.ts`).

## Requisitos do briefing → onde foram implementados

### 0. Início / navegação
[`HomePage.tsx`](src/app/pages/HomePage.tsx) recebe o usuário com uma saudação (usa o nome salvo no
perfil, quando existir), um resumo de tarefas pendentes/concluídas, uma chamada para ação principal
("Criar minha primeira tarefa" ou "Ver minhas tarefas") e atalhos em cards para os quatro módulos.
O cabeçalho ([`AppShell.tsx`](src/shared/ui/AppShell.tsx) + [`AppLayout.tsx`](src/app/AppLayout.tsx))
mostra essa mesma saudação em qualquer página, e todas as páginas internas têm um
[`BackButton`](src/shared/ui/BackButton.tsx) com destino fixo (não depende do histórico do navegador —
mais previsível para quem não está acostumado a navegar por abas/voltar do navegador).

### 1. Painel de Personalização da Experiência
[`PersonalizationPanel.tsx`](src/modules/preferences/presentation/components/PersonalizationPanel.tsx)

| Requisito | Implementação |
|---|---|
| Tamanho da fonte | `fontScale` altera `--font-scale-multiplier`, que escala o `font-size` do `<html>` — todo o app usa `rem`, então escala junto |
| Nível de contraste | `contrast` (normal/alto/máximo) troca a paleta inteira de cores via atributos `[data-contrast]` em `tokens.css` |
| Espaçamento entre elementos | `spacing` altera `--spacing-multiplier`, usado em todos os `--space-*` |
| Modo básico/avançado | `interfaceMode` esconde elementos marcados com `.advanced-only` quando básico |
| Feedback visual reforçado | `reinforcedFeedback` deixa os toasts maiores, com borda mais grossa e por mais tempo visíveis |
| Confirmação extra antes de ações críticas | `extraConfirmation` liga/desliga o `ConfirmationContext` para ações não destrutivas (ações destrutivas sempre confirmam) |

Todas as mudanças são instantâneas (sem botão "salvar") e persistidas a cada alteração.

No modo **Básico**, o painel esconde "Confirmação adicional", "Reduzir animações" e "Restaurar
padrões" (mantendo sempre visíveis fonte/contraste/espaçamento/modo e o feedback reforçado), e a
descrição da tarefa some da criação, do card e da execução — um aviso explica que mais opções
aparecem no modo **Avançado**. A troca não perde nenhum dado: só esconde os controles, os valores
continuam salvos.

### 2. Organizador de Atividades Simplificado
- Lista simples ([`TaskList.tsx`](src/modules/tasks/presentation/components/TaskList.tsx)) com progresso visível.
- Criação guiada em 4 passos ([`TaskForm.tsx`](src/modules/tasks/presentation/components/TaskForm.tsx)): título/descrição → passos → lembrete → revisão.
- Execução guiada, um passo por vez, com barra de progresso ([`TaskWizard.tsx`](src/modules/tasks/presentation/components/TaskWizard.tsx)).
- Lembretes em linguagem simples, com destaque visual quando atrasados.
- Feedback de conclusão via toast + anúncio para leitor de tela + confirmação antes de concluir.
- Histórico somente-leitura em [`TaskHistory.tsx`](src/modules/tasks/presentation/components/TaskHistory.tsx).

### 3. Perfil do Usuário + Configurações Persistentes
[`ProfileForm.tsx`](src/modules/profile/presentation/components/ProfileForm.tsx) armazena nome/e-mail
e reaproveita o mesmo `UserPreferences` (fonte única de verdade) para o toggle de lembretes/notificações.
Tudo carrega do `localStorage` antes mesmo do React montar — um script inline no `index.html` aplica os
atributos `data-*` no `<html>` a partir do que já está salvo, evitando o "flash" de conteúdo com o
tamanho/contraste errado.

### Acessibilidade (transversal, obrigatória)
- Landmarks semânticos (`header`/`nav`/`main`/`footer`) + link "pular para o conteúdo principal".
- Alvos de toque com no mínimo 48×48px em todos os controles interativos.
- Região `aria-live="polite"` global — todo feedback é anunciado para leitores de tela, independente do
  toggle de "feedback reforçado" (que é só visual).
- Contornos de foco reforçados, mais grossos nos níveis de contraste alto/máximo.
- `prefers-reduced-motion` do sistema operacional é respeitado até o toggle manual assumir; todas as
  transições passam por uma única variável (`--transition-duration`), zerada quando o modo reduzido está ativo.
- `ConfirmDialog` (baseado em `<dialog>` nativo, com foco automático no botão "Cancelar") sempre aparece
  antes de excluir uma tarefa ou restaurar as preferências — ações destrutivas nunca dependem do toggle
  de confirmação extra.
- Cor primária inspirada na identidade da FIAP (magenta), recalculada em cada nível de contraste para
  nunca cair para preto puro e continuar distinguível da cor de texto/bordas: `#c2185b` (normal, ~5,9:1),
  `#8c0947` (alto, ~9,3:1) e `#5c0530` (máximo, ~13,8:1) — todas acima do mínimo AA (4,5:1) exigido.

## Testes

- `src/modules/*/domain/usecases/*.test.ts` — casos de uso testados com repositórios em memória (fakes),
  sem depender de `localStorage` nem de React.
- `src/shared/ui/*.test.tsx` e `src/modules/preferences/.../PersonalizationPanel.test.tsx` — testes de
  componente com Testing Library, incluindo uma verificação com `axe-core` (`vitest-axe`) para violações
  óbvias de acessibilidade.

## CI

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) roda lint, typecheck, testes e build a cada push/PR
para `main`.
