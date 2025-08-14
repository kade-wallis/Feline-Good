import express from 'express'
import request from 'superagent'
import 'dotenv/config'

const router = express.Router()

router.get('/', async (req, res) => {
  // console.log('x-api-key:', process.env.CATSDB_API_TOKEN)
  try {
    const response = await request
    .get('https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=10')
    .set('x-api-key', `${process.env.CATSDB_API_TOKEN}`)

    res.json(response.body.results)
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).send((err as Error).message)
    } else {
      res.status(500).send('Something went wrong')
    }
  }
})

export default router