export type ControllerButton = {
  id: string
  label: string
  /** Suffix after sender, e.g. `:key_speak` → full target `goose_L1:key_speak`. */
  suffix: string
}

export const gooseButtons: ControllerButton[] = [
  { id: 'speak', label: 'Speak', suffix: ':key_speak' },
  { id: '1', label: '1', suffix: ':key_1_1' },
  { id: '2', label: '2', suffix: ':key_1_2' },
  { id: '3', label: '3', suffix: ':key_1_3' },
  { id: '4', label: '4', suffix: ':key_1_4' },
  { id: '5', label: '5', suffix: ':key_1_5' },
  { id: '6', label: '6', suffix: ':key_1_6' },
  { id: '7', label: '7', suffix: ':key_1_7' },
  { id: '8', label: '8', suffix: ':key_1_8' },
  { id: '9', label: '9', suffix: ':key_1_9' },
]

export const handsetDialButtons: ControllerButton[] = [
  { id: '1', label: '1', suffix: ':key_1_1' },
  { id: '2', label: '2', suffix: ':key_2_1' },
  { id: '3', label: '3', suffix: ':key_3_1' },
  { id: '4', label: '4', suffix: ':key_1_2' },
  { id: '5', label: '5', suffix: ':key_2_2' },
  { id: '6', label: '6', suffix: ':key_3_2' },
  { id: '7', label: '7', suffix: ':key_1_3' },
  { id: '8', label: '8', suffix: ':key_2_3' },
  { id: '9', label: '9', suffix: ':key_3_3' },
  { id: 'star', label: '*', suffix: ':key_1_4' },
  { id: '0', label: '0', suffix: ':key_2_4' },
  { id: 'grid', label: '#', suffix: ':key_3_4' },
]

export const handsetActionButtons: ControllerButton[] = [
  { id: 'answer', label: 'Answer', suffix: ':key_answer' },
  { id: 'decline', label: 'Decline', suffix: ':key_decline' },
  { id: 'mute', label: 'Mute', suffix: ':key_handset_mute' },
]

export const HANDSET_CRADLE_SUFFIX = ':handset'

export const buildTarget = (sender: string, suffix: string): string => `${sender}${suffix}`
