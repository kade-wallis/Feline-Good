// TODO: Write your fs functions that affect the puppy data in this file and export them.
import type { Cat } from './client/Models/Cats.ts'
// import type { Data } from './client/Models/Cats.ts'
import * as fs from 'node:fs/promises'

export async function getCatById(id: number): Promise<Cat | undefined> {
  const data = await getAllCats()
  const cats = data.cats
  // await writeData({message: 'Hi'})
  return cats.find((cat: { id: number }) => cat.id === id)
}

export async function getAllCats() {
  const json = await fs.readFile('./storage/data.json', 'utf8')
  return JSON.parse(json)
}

// async function writeData(data: Data) {
//   const json = JSON.stringify(data, null, 2)
//   return fs.writeFile('./storage/data.json', json)
// }