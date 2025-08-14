import { join } from 'node:path'
import express from 'express'
import * as Path from 'node:path'
import * as URL from 'node:url'

import cats from './routes/cats.ts'

const __filename = URL.fileURLToPath