import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTasks } from '../TasksContext'
import { useToast } from '@/shared/contexts/ToastContext'
import { Card } from '@/shared/ui/Card'
import { Button } from '@/shared/ui/Button'
import { ProgressSteps } from '@/shared/ui/ProgressSteps'

const STEP_TITLES = ['Título e descrição', 'Passos da tarefa', 'Lembrete (opcional)', 'Revisar e criar']

export function TaskForm() {
  const { createTask } = useTasks()
  const { notify } = useToast()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [steps, setSteps] = useState<string[]>([''])
  const [reminderEnabled, setReminderEnabled] = useState(false)
  const [reminderMessage, setReminderMessage] = useState('')
  const [reminderDatetime, setReminderDatetime] = useState('')
  const [error, setError] = useState('')

  const validSteps = steps.map((s) => s.trim()).filter(Boolean)

  function updateStepText(index: number, text: string) {
    setSteps((current) => current.map((step, i) => (i === index ? text : step)))
  }

  function addStep() {
    setSteps((current) => [...current, ''])
  }

  function removeStep(index: number) {
    setSteps((current) => current.filter((_, i) => i !== index))
  }

  function goNext() {
    if (step === 0 && !title.trim()) {
      setError('Digite um título para a tarefa.')
      return
    }
    if (step === 1 && validSteps.length === 0) {
      setError('Adicione pelo menos um passo para a tarefa.')
      return
    }
    if (step === 2 && reminderEnabled && (!reminderMessage.trim() || !reminderDatetime)) {
      setError('Preencha a mensagem e a data do lembrete, ou desative o lembrete.')
      return
    }
    setError('')
    setStep((current) => Math.min(current + 1, STEP_TITLES.length - 1))
  }

  function goBack() {
    setError('')
    setStep((current) => Math.max(current - 1, 0))
  }

  function handleSubmit() {
    const task = createTask({
      title,
      description,
      stepDescriptions: validSteps,
      reminder: reminderEnabled ? { message: reminderMessage.trim(), datetime: new Date(reminderDatetime).toISOString() } : null,
    })
    notify(`Tarefa "${task.title}" criada com sucesso!`, 'success')
    navigate('/tarefas')
  }

  return (
    <Card title="Nova tarefa">
      <ProgressSteps current={step + 1} total={STEP_TITLES.length} />
      <h3>{STEP_TITLES[step]}</h3>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      {step === 0 && (
        <>
          <label htmlFor="task-title">Título da tarefa</label>
          <input id="task-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />

          <div className="advanced-only">
            <label htmlFor="task-description">Descrição (opcional)</label>
            <textarea id="task-description" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
        </>
      )}

      {step === 1 && (
        <>
          {steps.map((stepText, index) => (
            <div key={index} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <label htmlFor={`task-step-${index}`}>Passo {index + 1}</label>
                <input
                  id={`task-step-${index}`}
                  type="text"
                  value={stepText}
                  onChange={(e) => updateStepText(index, e.target.value)}
                />
              </div>
              {steps.length > 1 && (
                <Button variant="ghost" onClick={() => removeStep(index)} aria-label={`Remover passo ${index + 1}`}>
                  Remover
                </Button>
              )}
            </div>
          ))}
          <Button variant="secondary" onClick={addStep}>
            + Adicionar passo
          </Button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="toggle-row">
            <div className="toggle-row__text">
              <label htmlFor="reminder-enabled">Criar lembrete para esta tarefa</label>
            </div>
            <input
              type="checkbox"
              role="switch"
              id="reminder-enabled"
              checked={reminderEnabled}
              onChange={(e) => setReminderEnabled(e.target.checked)}
            />
          </div>
          {reminderEnabled && (
            <>
              <label htmlFor="reminder-message">Mensagem do lembrete</label>
              <input
                id="reminder-message"
                type="text"
                placeholder="Ex.: Tomar o remédio da manhã"
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
              />
              <label htmlFor="reminder-datetime">Data e hora</label>
              <input
                id="reminder-datetime"
                type="datetime-local"
                value={reminderDatetime}
                onChange={(e) => setReminderDatetime(e.target.value)}
              />
            </>
          )}
        </>
      )}

      {step === 3 && (
        <>
          <p>
            <strong>Título:</strong> {title}
          </p>
          {description && (
            <p>
              <strong>Descrição:</strong> {description}
            </p>
          )}
          <p>
            <strong>Passos:</strong>
          </p>
          <ul>
            {validSteps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
          {reminderEnabled && (
            <p>
              <strong>Lembrete:</strong> {reminderMessage} —{' '}
              {reminderDatetime && new Date(reminderDatetime).toLocaleString('pt-BR')}
            </p>
          )}
        </>
      )}

      <div className="modal__actions">
        {step > 0 && (
          <Button variant="secondary" onClick={goBack}>
            Voltar
          </Button>
        )}
        {step < STEP_TITLES.length - 1 ? (
          <Button onClick={goNext}>Próximo</Button>
        ) : (
          <Button onClick={handleSubmit}>Criar tarefa</Button>
        )}
      </div>
    </Card>
  )
}
