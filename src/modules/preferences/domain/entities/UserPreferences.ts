export type FontScale = 'small' | 'medium' | 'large' | 'x-large'
export type ContrastLevel = 'normal' | 'high' | 'maximum'
export type Spacing = 'compact' | 'comfortable' | 'spacious'
export type InterfaceMode = 'basic' | 'advanced'

export interface UserPreferences {
  fontScale: FontScale
  contrast: ContrastLevel
  spacing: Spacing
  interfaceMode: InterfaceMode
  /** Toasts/announcements render bigger, longer and with icon + color + text. */
  reinforcedFeedback: boolean
  /** Gates an extra confirmation step for notable (non-destructive) actions. */
  extraConfirmation: boolean
  reduceMotion: boolean
  remindersEnabled: boolean
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  fontScale: 'medium',
  contrast: 'normal',
  spacing: 'comfortable',
  interfaceMode: 'basic',
  reinforcedFeedback: true,
  extraConfirmation: true,
  reduceMotion: false,
  remindersEnabled: true,
}

export const FONT_SCALE_OPTIONS: { value: FontScale; label: string }[] = [
  { value: 'small', label: 'Pequena' },
  { value: 'medium', label: 'Média' },
  { value: 'large', label: 'Grande' },
  { value: 'x-large', label: 'Extra grande' },
]

export const CONTRAST_OPTIONS: { value: ContrastLevel; label: string }[] = [
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'Alto' },
  { value: 'maximum', label: 'Máximo' },
]

export const SPACING_OPTIONS: { value: Spacing; label: string }[] = [
  { value: 'compact', label: 'Compacto' },
  { value: 'comfortable', label: 'Confortável' },
  { value: 'spacious', label: 'Espaçoso' },
]
