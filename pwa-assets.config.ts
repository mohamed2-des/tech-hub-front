import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// Regenerate after replacing public/pwa-icon.svg: npx pwa-assets-generator
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    transparent: { ...minimal2023Preset.transparent, padding: 0 },
    // The mark already fills its square; keep the padding small and the background ink
    maskable: { ...minimal2023Preset.maskable, padding: 0.15, resizeOptions: { background: '#191919' } },
    apple: { ...minimal2023Preset.apple, padding: 0.15, resizeOptions: { background: '#191919' } },
  },
  images: ['public/pwa-icon.svg'],
})
