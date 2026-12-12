import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// Regenerate after replacing public/pwa-icon.svg: npx pwa-assets-generator
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    transparent: { ...minimal2023Preset.transparent, padding: 0 },
    // The mark is its own blue rounded square; padded icons sit on the same blue
    maskable: { ...minimal2023Preset.maskable, padding: 0.15, resizeOptions: { background: '#1e6fe8' } },
    apple: { ...minimal2023Preset.apple, padding: 0.15, resizeOptions: { background: '#1e6fe8' } },
  },
  images: ['public/pwa-icon.svg'],
})
