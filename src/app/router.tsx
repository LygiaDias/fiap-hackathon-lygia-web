import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { AppLayout } from './AppLayout'
import { HomePage } from './pages/HomePage'
import { PersonalizationPage } from '@/modules/preferences/presentation/pages/PersonalizationPage'
import { TasksPage } from '@/modules/tasks/presentation/pages/TasksPage'
import { NewTaskPage } from '@/modules/tasks/presentation/pages/NewTaskPage'
import { TaskDetailPage } from '@/modules/tasks/presentation/pages/TaskDetailPage'
import { HistoryPage } from '@/modules/tasks/presentation/pages/HistoryPage'
import { ProfilePage } from '@/modules/profile/presentation/pages/ProfilePage'

function NotFoundPage() {
  return (
    <div className="card">
      <h1>Página não encontrada</h1>
      <p>O endereço que você tentou acessar não existe.</p>
      <Link to="/" className="btn btn--primary">
        Voltar para o início
      </Link>
    </div>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="personalizacao" element={<PersonalizationPage />} />
          <Route path="tarefas" element={<TasksPage />} />
          <Route path="tarefas/nova" element={<NewTaskPage />} />
          <Route path="tarefas/:id" element={<TaskDetailPage />} />
          <Route path="historico" element={<HistoryPage />} />
          <Route path="perfil" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
