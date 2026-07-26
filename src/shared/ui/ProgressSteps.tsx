interface ProgressStepsProps {
  current: number
  total: number
}

export function ProgressSteps({ current, total }: ProgressStepsProps) {
  return (
    <div className="progress-steps">
      <p className="progress-steps__label">
        Passo {current} de {total}
      </p>
      <progress value={current} max={total} aria-label={`Progresso: passo ${current} de ${total}`} />
    </div>
  )
}
