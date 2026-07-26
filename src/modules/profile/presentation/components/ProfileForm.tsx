import { useState } from 'react'
import { useProfile } from '../ProfileContext'
import { usePreferences } from '@/modules/preferences/presentation/PreferencesContext'
import { useToast } from '@/shared/contexts/ToastContext'
import { Card } from '@/shared/ui/Card'
import { Button } from '@/shared/ui/Button'
import { Toggle } from '@/shared/ui/Toggle'

export function ProfileForm() {
  const { profile, update } = useProfile()
  const { preferences, update: updatePreferences } = usePreferences()
  const { notify } = useToast()

  const [name, setName] = useState(profile.name)
  const [email, setEmail] = useState(profile.email)

  function handleSave() {
    update({ name: name.trim(), email: email.trim() })
    notify('Seus dados foram salvos.', 'success')
  }

  return (
    <>
      <Card title="Meus dados">
        <p className="profile-summary">
          {profile.name || profile.email ? (
            <>
              Dados salvos atualmente: <strong>{profile.name || 'sem nome'}</strong>
              {profile.email && ` · ${profile.email}`}
            </>
          ) : (
            'Você ainda não salvou nome ou e-mail.'
          )}
        </p>

        <label htmlFor="profile-name">Nome</label>
        <input id="profile-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="profile-email">E-mail</label>
        <input id="profile-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <Button onClick={handleSave}>Salvar dados</Button>
      </Card>

      <Card title="Lembretes e notificações">
        <Toggle
          id="reminders-enabled"
          label="Receber lembretes das minhas tarefas"
          description="Quando ativado, suas tarefas com lembrete mostram avisos na tela."
          checked={preferences.remindersEnabled}
          onChange={(remindersEnabled) => updatePreferences({ remindersEnabled })}
        />
      </Card>
    </>
  )
}
