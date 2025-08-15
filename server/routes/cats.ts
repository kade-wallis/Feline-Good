import express from 'express'
import request from 'superagent'
import 'dotenv/config'
import { getCatById } from '../../store.ts'

const router = express.Router()

router.get('/', async (req, res) => {
  console.log('this is working')
  try {
    const response = await request
    .get('https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=10')
    .set('x-api-key', `${process.env.CATSDB_API_TOKEN}`)

    res.json(response.body)
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).send((err as Error).message)
    } else {
      res.status(500).send('Something went wrong')
    }
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const catId = await getCatById(id)
    res.json(catId)
  } catch (error: unknown) {
    res.sendStatus(404)
  }
})

export default router