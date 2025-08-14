import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router'

import App from './components/App'
import Cats from './components/Cats'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Cats/>} />
  </Route>
)

const router = createBrowserRouter(routes)

export default router