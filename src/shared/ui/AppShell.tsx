import { Outlet } from 'react-router-dom'
import { SkipLink } from './SkipLink'
import { NavBar } from './NavBar'

interface AppShellProps {
  greeting?: string
}

export function AppShell({ greeting }: AppShellProps) {
  return (
    <div className="app-shell">
      <SkipLink />
      <header className="app-header">
        <div className="app-header__brand-group">
          <p className="app-header__brand">SeniorEase</p>
          {greeting && <p className="app-header__greeting">{greeting}</p>}
        </div>
        <NavBar />
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>SeniorEase — feito para facilitar sua vida digital.</p>
      </footer>
    </div>
  )
}
