import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { INDEXABLE_PATHS } from './src/data/seo/paths.js'

function seoFilesPlugin(siteUrl) {
  const origin = String(siteUrl ?? '').replace(/\/$/, '')

  return {
    name: 'seo-files',
    apply: 'build',
    closeBundle() {
      const outDir = path.resolve('dist')
      if (!fs.existsSync(outDir)) return

      const urls = INDEXABLE_PATHS.map((route) => {
        const loc = origin
          ? `${origin}${route === '/' ? '/' : route}`
          : route
        return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`
      }).join('\n')

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`

      const robotsRules = 'User-agent: *\nAllow: /\nDisallow: /staff\n'
      const robots = origin
        ? `${robotsRules}\nSitemap: ${origin}/sitemap.xml\n`
        : `${robotsRules}\n# TODO: set VITE_SITE_URL so the sitemap URL is included here.\n`

      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap)
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robots)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '')
  return {
    plugins: [react(), seoFilesPlugin(env.VITE_SITE_URL)],
  }
})
