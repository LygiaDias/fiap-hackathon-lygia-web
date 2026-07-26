import { BackButton } from '@/shared/ui/BackButton'
import { ProfileForm } from '../components/ProfileForm'

export function ProfilePage() {
  return (
    <>
      <BackButton to="/" label="Voltar ao início" />
      <h1>Meu perfil</h1>
      <p>Suas informações e preferências ficam salvas neste dispositivo.</p>
      <ProfileForm />
    </>
  )
}
