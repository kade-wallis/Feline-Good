import { join } from 'node:path'
import express from 'express'
import * as Path from 'node:path'
import * as URL from 'node:url'
// import * as Path from 'node:path'
// import express from 'express'
// import cors, { CorsOptions } from 'cors'

import cats from './routes/cats.ts'

// server.get('/api/v1/greeting', (req, res) => {
//   const greetings = ['hola', 'hi', 'hello', 'howdy']
//   const index = Math.floor(Math.random() * greetings.length)
//   console.log(index)
//   res.json({ greeting: greetings[index] })
// })

const __filename = URL.fileURLToPath(import.meta.url) // Added
const __dirname = Path.dirname(__filename) // Added

const server = express()

server.use(express.json())
server.use(express.static(join(__dirname, './public')))
server.use('/api/v1/cats', cats)


// server.use(cors('*' as CorsOptions))

// if (process.env.NODE_ENV === 'production') {
//   server.use(express.static(Path.resolve('public')))
//   server.use('/assets', express.static(Path.resolve('./dist/assets')))
//   server.get('*', (req, res) => {
//     res.sendFile(Path.resolve('./dist/index.html'))
//   })
// }
export default server
