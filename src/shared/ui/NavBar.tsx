import { NavLink } from 'react-router-dom'
import { IconHome, IconSliders, IconChecklist, IconHistory, IconUser } from './icons'

const NAV_ITEMS = [
  { to: '/', label: 'Início', end: true, Icon: IconHome },
  { to: '/personalizacao', label: 'Personalização', end: false, Icon: IconSliders },
  { to: '/tarefas', label: 'Tarefas', end: false, Icon: IconChecklist },
  { to: '/historico', label: 'Histórico', end: false, Icon: IconHistory },
  { to: '/perfil', label: 'Perfil', end: false, Icon: IconUser },
]

export function NavBar() {
  return (
    <nav aria-label="Navegação principal" className="nav-bar">
      <ul>
        {NAV_ITEMS.map(({ to, label, end, Icon }) => (
          <li key={to}>
            <NavLink to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
