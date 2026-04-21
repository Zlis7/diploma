import { defineConfig, presetAttributify, presetWind4 } from 'unocss'

export default defineConfig({
  rules: [
    [
      'border-gradient-dark',
      {
        'border': '0px solid transparent',
        'background':
          'linear-gradient(rgba(52, 58, 64, 0.4), rgba(52, 58, 64, 0.07))',
        'border-image':
          'linear-gradient(to bottom, rgb(52, 58, 64), rgba(52, 58, 64, 0)) 1',
        'border-radius': '1rem',
      },
    ],
    [
      'border-gradient',
      {
        'border': '1px solid transparent',
        'background':
          'linear-gradient(rgba(var(--border-color-rgb), 0.2), rgba(var(--border-color-rgb), 0))',
        'border-image':
          'linear-gradient(to bottom, rgba(var(--border-color-rgb), 0.6), rgba(var(--border-color-rgb), 0)) 1',
        'border-radius': '1rem',
      },
    ],
    [
      'border-gradient-light',
      {
        'border': '0px solid transparent',
        'background':
          'linear-gradient(rgba(52, 58, 64, 0.2), rgba(52, 58, 64, 0.07))',
        'border-image':
          'linear-gradient(to bottom, rgb(52, 58, 64), rgba(52, 58, 64, 0)) 1',
        'border-radius': '1rem',
      },
    ],
  ],
  presets: [presetWind4({ dark: 'media' }), presetAttributify()],
})
