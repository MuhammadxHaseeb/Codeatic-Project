const palette = {
  teal_900: '#123B40',
  teal_700: '#1D5158',
  teal_050: '#E8F0EF',

  ink_900:  '#2E3A38',
  ink_600:  '#5F6B67',
  ink_400:  '#8A938F',

  paper_000:'#FFFFFF',
  paper_100:'#F4F6F3',
  paper_200:'#E4E7E2',
  paper_300:'#D3D8D2',

  amber_100:'#FBF3DE',
  amber_500:'#C99A2E',

  red_600:  '#B3261E',
  red_050:  '#FCEEED',
} as const;

export const colors = {
  // surfaces
  screen:            palette.paper_100,
  surface:           palette.paper_000,
  placeholder_block: palette.paper_200,

  // text
  text_primary:      palette.ink_900,
  text_secondary:    palette.ink_600,
  text_hint:         palette.ink_400,
  text_on_action:    palette.paper_000,
  text_link:         palette.teal_700,

  // actions
  action:            palette.teal_900,
  action_pressed:    palette.teal_700,
  action_disabled:   palette.paper_300,
  action_border:     palette.teal_700,
  custom:            palette.teal_050,

  // inputs
  input_border:      palette.paper_300,
  input_border_focus:palette.teal_700,

  // status
  warning_bg:        palette.amber_100,
  warning_border:    palette.amber_500,
  danger:            palette.red_600,
  danger_bg:         palette.red_050,

  divider:           palette.paper_200,
} as const;

export type ColorToken = keyof typeof colors;