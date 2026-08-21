export const spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  24,
  xxl: 32,
} as const;

export const radius = {
  sm:   6,
  md:   10,
  pill: 999,
} as const;

export const layout = {
  screen_padding:   20,
  field_height:     52,
  button_height:    52,
  min_touch_target: 44,
} as const;

export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radius;