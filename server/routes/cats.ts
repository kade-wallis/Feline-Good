import express from 'express'
import request from 'superagent'
import 'dotenv/config'
// import { getCatById } from '../../store.ts'
import { Cat } from '../../client/Models/Cats.ts'

const router = express.Router()

async function apiResults() { 
  const response = await request
    .get('https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=10')
    .set('x-api-key', `${process.env.CATSDB_API_TOKEN}`)
    return response.body
}

let catsData: Cat[]
apiResults() .then (results=>{catsData=results}) .catch (err=>console.log(err.message))

router.get('/', async (req, res) => {
  try {
     res.json(catsData)
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).send((err as Error).message)
    } else {
      res.status(500).send('Something went wrong')
    }
  }
})

router.get('/id/:id', async (req, res) => {
  try { 
    const id = String(req.params.id)
    const oneCat = catsData.find((cat: { id: string }) => cat.id === id)
    console.log(catsData)
    res.json(oneCat)
  } catch (error: unknown) {
    res.sendStatus(404)
  }
})

export default router
