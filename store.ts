// // TODO: Write your fs functions that affect the puppy data in this file and export them.
// import request from 'superagent'
// import type { Cat } from './client/Models/Cats.ts'
// // import type { Data } from './client/Models/Cats.ts'
// // import * as fs from 'node:fs/promises'

// export async function getCatById(id: string): Promise<Cat | undefined> {
//   const data = await getAllCats()
//   const cats = data.cats

// }

// // export async function getAllPuppies() {
// //   const json = await fs.readFile('./storage/data.json', 'utf8')
// //   return JSON.parse(json)
// // }

// export async function getAllCats() {
// try {
//     const response = await request
//     .get('https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=10')
//     .set('x-api-key', `${process.env.CATSDB_API_TOKEN}`)
//     return response.body
//   } catch (error) {
//     return ((error as Error).message)
//   }
// }