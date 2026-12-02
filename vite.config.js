import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const DEFAULT_SITE_URL = 'https://nandodev-lab.github.io/nandostore/'
const DEFAULT_OG_IMAGE_URL = `${DEFAULT_SITE_URL}images/nandostore-social.png`

function normalizeBaseUrl(url) {
  if (!url) return ''
  return url.endsWith('/') ? url : `${url}/`
}

// Permite gerar o build para outro domínio (ex.: InfinityFree) via variáveis de
// ambiente SITE_URL e OG_IMAGE_URL, mantendo as URLs do GitHub Pages como padrão.
function socialMetaPlugin() {
  return {
    name: 'nandostore-social-meta',
    transformIndexHtml(html) {
      const customSiteUrl = normalizeBaseUrl(process.env.SITE_URL?.trim())
      const customOgImageUrl = process.env.OG_IMAGE_URL?.trim()
      if (!customSiteUrl && !customOgImageUrl) return html

      const targetSiteUrl = customSiteUrl || DEFAULT_SITE_URL
      const targetOgImageUrl = customOgImageUrl || `${targetSiteUrl}images/nandostore-social.png`
      const sentinel = '__NANDOSTORE_OG_IMAGE_URL__'

      return html
        .replaceAll(DEFAULT_OG_IMAGE_URL, sentinel)
        .replaceAll(DEFAULT_SITE_URL, targetSiteUrl)
        .replaceAll(sentinel, targetOgImageUrl)
    },
  }
}

// Configuração compatível com subdiretórios (GitHub Pages) e raiz/subpasta em
// hospedagens estáticas Apache como InfinityFree (`base: './'`).
export default defineConfig({
  plugins: [react(), socialMetaPlugin()],
  base: './',
  server: {
    watch: {
      usePolling: true,
    },
  },
})
