import { BackButton } from '@/shared/ui/BackButton'
import { PersonalizationPanel } from '../components/PersonalizationPanel'

export function PersonalizationPage() {
  return (
    <>
      <BackButton to="/" label="Voltar ao início" />
      <h1>Personalização</h1>
      <p>Ajuste a tela do seu jeito, a qualquer momento — as mudanças são aplicadas na hora.</p>
      <PersonalizationPanel />
    </>
  )
}
