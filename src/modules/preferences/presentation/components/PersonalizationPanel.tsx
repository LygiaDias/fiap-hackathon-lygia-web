import { usePreferences } from '../PreferencesContext'
import { useConfirmation } from '@/shared/contexts/ConfirmationContext'
import { useToast } from '@/shared/contexts/ToastContext'
import { Card } from '@/shared/ui/Card'
import { RadioGroup } from '@/shared/ui/RadioGroup'
import { Toggle } from '@/shared/ui/Toggle'
import { Button } from '@/shared/ui/Button'
import { FONT_SCALE_OPTIONS, CONTRAST_OPTIONS, SPACING_OPTIONS } from '../../domain/entities/UserPreferences'

export function PersonalizationPanel() {
  const { preferences, update, reset } = usePreferences()
  const { confirm } = useConfirmation()
  const { notify } = useToast()

  async function handleReset() {
    const confirmed = await confirm({
      title: 'Restaurar padrões',
      message: 'Isso vai apagar todos os ajustes de personalização que você fez. Deseja continuar?',
      tone: 'danger',
      confirmLabel: 'Restaurar',
      force: true,
    })
    if (confirmed) {
      reset()
      notify('Personalização restaurada para o padrão.', 'info')
    }
  }

  return (
    <Card title="Painel de Personalização">
      <p>Ajuste a aparência e o comportamento do SeniorEase do jeito que for mais confortável para você.</p>

      <RadioGroup
        legend="Tamanho da fonte"
        name="font-scale"
        value={preferences.fontScale}
        onChange={(fontScale) => update({ fontScale })}
        options={FONT_SCALE_OPTIONS}
      />

      <RadioGroup
        legend="Nível de contraste"
        name="contrast"
        value={preferences.contrast}
        onChange={(contrast) => update({ contrast })}
        options={CONTRAST_OPTIONS}
      />

      <RadioGroup
        legend="Espaçamento entre elementos"
        name="spacing"
        value={preferences.spacing}
        onChange={(spacing) => update({ spacing })}
        options={SPACING_OPTIONS}
      />

      <RadioGroup
        legend="Modo de navegação"
        name="interface-mode"
        value={preferences.interfaceMode}
        onChange={(interfaceMode) => update({ interfaceMode })}
        options={[
          { value: 'basic', label: 'Básico', description: 'Menos opções na tela, mais simples' },
          { value: 'advanced', label: 'Avançado', description: 'Todas as opções disponíveis' },
        ]}
      />

      {preferences.interfaceMode === 'basic' && (
        <p className="mode-hint">
          O modo Básico mostra só o essencial. Mude para "Avançado" acima para ver mais opções.
        </p>
      )}

      <Toggle
        id="reinforced-feedback"
        label="Feedback visual reforçado"
        description="Mensagens de confirmação maiores e mais destacadas."
        checked={preferences.reinforcedFeedback}
        onChange={(reinforcedFeedback) => update({ reinforcedFeedback })}
      />

      <div className="advanced-only">
        <Toggle
          id="extra-confirmation"
          label="Confirmação adicional antes de ações críticas"
          description="Pede sua confirmação antes de excluir ou concluir algo importante."
          checked={preferences.extraConfirmation}
          onChange={(extraConfirmation) => update({ extraConfirmation })}
        />

        <Toggle
          id="reduce-motion"
          label="Reduzir animações"
          description="Diminui movimentos e transições na tela."
          checked={preferences.reduceMotion}
          onChange={(reduceMotion) => update({ reduceMotion })}
        />

        <Button variant="secondary" onClick={handleReset}>
          Restaurar padrões
        </Button>
      </div>
    </Card>
  )
}
