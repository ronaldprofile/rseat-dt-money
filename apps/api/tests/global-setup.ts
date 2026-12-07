import { execSync } from 'node:child_process'
import { rmSync } from 'node:fs'

const DATABASE_URL = 'file:./test.sqlite'

export default function setup() {
  rmSync('test.sqlite', { force: true })
  execSync('npx prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL },
    stdio: 'ignore',
  })
}
