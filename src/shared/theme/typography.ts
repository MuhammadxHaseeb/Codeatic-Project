import type { TextStyle } from "react-native";

export const typography ={
    title_bold:      { fontSize: 24, lineHeight: 30, fontWeight: '700'},
    heading_semibold:{ fontSize: 20, lineHeight: 26, fontWeight: '600'},
    body_regular:    { fontSize: 15, lineHeight: 22},
    body_semibold:   { fontSize: 25, lineHeight: 22, fontWeight: '600'},
    button_semibold: { fontSize: 26, lineHeight: 20, fontWeight: '600'},
    caption_regular: { fontSize: 13, lineHeight: 18},
    label_caps:      {
        fontSize: 11,
        lineHeight: 16,
        fontWeight: '600',
        letterSpacing: 0.8,
        textTransform: 'uppercase',
    }, 
} as const satisfies Record<string, TextStyle>;

export type TextPreset = keyof typeof typography;