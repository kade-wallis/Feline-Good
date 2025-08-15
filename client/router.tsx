import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router'

import App from './components/App'
import Cats from './components/Cats'
import CatDetails from './components/CatDetails'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Cats/>} />
    <Route path="cats/:id" element={<CatDetails/>} />
  </Route>
)

const router = createBrowserRouter(routes)

export default router