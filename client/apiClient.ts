import request from 'superagent'
import { Cat } from './Models/Cats.ts'

const rootURL = new URL(`/api/v1`, document.baseURI)

// export async function getGreeting() {
//   const res = await request.get(`${rootURL}/greeting`)
//   return res.body.greeting as string
// }

export async function getAllCats() {
  const res = await request.get(`${rootURL}/cats`)
  return res.body as Cat[]
}

const adoptCatIds = new Set<string>()

export function adoptCat(catId: string): void {
  adoptCatIds.add(catId)
}

  export async function getAvailableCats(): Promise<Cat[]> {
  const allCats = await getAllCats()
  return allCats.filter(cat => !adoptCatIds.has(cat.id))
}

export async function getOneCat(id: string) {
  const res = await request.get(`${rootURL}/cats/id/${id}`)
  return res.body as Cat
}