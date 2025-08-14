import request from 'superagent'
import { Cat } from './Models/Cats.ts'

const rootURL = new URL(`/api/v1`, document.baseURI)

// export async function getGreeting() {
//   const res = await request.get(`${rootURL}/greeting`)
//   return res.body.greeting as string
// }

export async function getAllCats(): Promise<Cat[]> {
  const res = await request.get(`${rootURL}/cats`)
  return res.body as Cat[]
}