import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Markdown from 'unplugin-vue-markdown/vite'
import fs from 'fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      include: [/\.vue$/, /\.md$/],
    }),
    Markdown({
      // options if needed
    }),
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes(paths, routes) {
      // Filter out any dynamic routes containing colons (Windows filename compatibility)
      const cleanPaths = paths.filter(p => !p.includes(':'))
      
      const postsDir = import.meta.dirname + '/src/posts'
      if (fs.existsSync(postsDir)) {
        const files = fs.readdirSync(postsDir)
        const blogIds = new Set()
        files.forEach(file => {
          if (file.endsWith('.en.md') || file.endsWith('.pt.md')) {
            const id = file.replace(/\.(en|pt)\.md$/, '')
            blogIds.add(id)
          }
        })
        
        const extraPaths = []
        blogIds.forEach(id => {
          extraPaths.push(`/en/blog/${id}`)
          extraPaths.push(`/br/blog/${id}`)
        })
        
        return [...cleanPaths, ...extraPaths]
      }
      return cleanPaths
    }
  },
})
