import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { build } from 'vite'

const outDir = path.resolve('dist-infinityfree')

function removeGitkeepFiles(dir) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      removeGitkeepFiles(fullPath)
    } else if (entry.name === '.gitkeep') {
      fs.unlinkSync(fullPath)
    }
  }
}

async function run() {
  await build({
    build: {
      outDir,
      emptyOutDir: true,
    },
  })

  removeGitkeepFiles(outDir)

  const requiredFiles = ['index.html', '.htaccess', path.join('images', 'nandostore-social.png')]
  const missing = requiredFiles.filter((file) => !fs.existsSync(path.join(outDir, file)))
  if (missing.length > 0) {
    console.error('Arquivos ausentes no pacote InfinityFree:', missing.join(', '))
    process.exit(1)
  }

  console.log('\nPacote InfinityFree pronto em:', outDir)
  console.log('Envie TODO o conteúdo dessa pasta (incluindo .htaccess) para a pasta htdocs/ no InfinityFree.')
  if (process.env.SITE_URL) {
    console.log('SITE_URL aplicado:', process.env.SITE_URL)
  } else {
    console.log('Dica: defina SITE_URL=https://seu-dominio.infinityfreeapp.com/ antes do build para atualizar og:url/canonical.')
  }
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
