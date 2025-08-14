import { Outlet } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getCats } from '../apiClient'
import Cats from './Cats'

// const Home = () => {
//   const {
//     data: cats,
//     isError,
//     isPending,
//   } = useQuery({ queryKey: ['cats'], queryFn: getAllCats })

//   if (isPending) return <p>Loading cats...</p>

//   if (isError) return <p>Error loading cats</p>
  
//   return (
//     <>
//     <div>grid</div>
//     {/* cat.map cat Cat {cats.name} */}
//     </>
//   )
// }

function App() {
  return (
    <>
    <div>
      <h1>App Header</h1>
      <Cats />
    </div>
    </>
  )
}

export default App