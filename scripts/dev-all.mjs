import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const children = []

const start = (name, command, args) => {
  const child = spawn(command, args, {
    cwd: root,
    stdio: 'inherit',
    env: process.env,
  })

  child.on('exit', (code, signal) => {
    if (signal) {
      console.info(`[dev-all] ${name} stopped by ${signal}`)
      return
    }
    if (code && code !== 0)
      console.warn(`[dev-all] ${name} exited with code ${code}`)
  })

  children.push(child)
  return child
}

start('server', process.execPath, [
  '--experimental-strip-types',
  path.join(root, 'server/main.ts'),
])

start('ui', process.execPath, [
  path.join(root, 'node_modules/vite/bin/vite.js'),
])

const shutdown = (signal) => {
  for (const child of children) {
    if (!child.killed) child.kill(signal)
  }
}

process.on('SIGINT', () => {
  shutdown('SIGINT')
  process.exit(0)
})

process.on('SIGTERM', () => {
  shutdown('SIGTERM')
  process.exit(0)
})
