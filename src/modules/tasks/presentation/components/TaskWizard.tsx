import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Task } from '../../domain/entities/Task'
import { useTasks } from '../TasksContext'
import { useConfirmation } from '@/shared/contexts/ConfirmationContext'
import { useToast } from '@/shared/contexts/ToastContext'
import { Card } from '@/shared/ui/Card'
import { Button } from '@/shared/ui/Button'
import { Toggle } from '@/shared/ui/Toggle'
import { ProgressSteps } from '@/shared/ui/ProgressSteps'

export function TaskWizard({ task }: { task: Task }) {
  const { toggleStep, completeTask } = useTasks()
  const { confirm } = useConfirmation()
  const { notify } = useToast()
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)

  const steps = task.steps
  const hasSteps = steps.length > 0
  const currentStep = hasSteps ? steps[currentIndex] : null
  const allDone = hasSteps && steps.every((step) => step.done)

  function goNext() {
    setCurrentIndex((index) => Math.min(index + 1, steps.length - 1))
  }

  function goBack() {
    setCurrentIndex((index) => Math.max(index - 1, 0))
  }

  async function handleFinish() {
    const confirmed = await confirm({
      title: 'Concluir tarefa',
      message: `Marcar "${task.title}" como concluída? Ela será movida para o histórico.`,
      confirmLabel: 'Concluir',
    })
    if (confirmed) {
      completeTask(task.id)
      notify('Tarefa concluída! Muito bem.', 'success')
      navigate('/tarefas')
    }
  }

  if (!hasSteps) {
    return (
      <Card title={task.title}>
        {task.description && <p className="advanced-only">{task.description}</p>}
        <p>Esta tarefa não tem passos guiados.</p>
        <Button onClick={handleFinish}>Concluir tarefa</Button>
      </Card>
    )
  }

  return (
    <Card title={task.title}>
      {task.description && <p className="advanced-only">{task.description}</p>}
      <ProgressSteps current={currentIndex + 1} total={steps.length} />
      <p style={{ fontSize: '1.2em' }}>{currentStep!.description}</p>
      <Toggle
        id="current-step-done"
        label="Marquei este passo como feito"
        checked={currentStep!.done}
        onChange={(done) => toggleStep(task.id, currentStep!.id, done)}
      />
      <div className="modal__actions">
        {currentIndex > 0 && (
          <Button variant="secondary" onClick={goBack}>
            Passo anterior
          </Button>
        )}
        {currentIndex < steps.length - 1 && <Button onClick={goNext}>Próximo passo</Button>}
      </div>
      {allDone && (
        <Button variant="primary" onClick={handleFinish}>
          Concluir tarefa
        </Button>
      )}
    </Card>
  )
}
