// import { useState } from 'react'
// import { getGreeting } from '../apiClient.ts'
// import { error } from 'node:console'
import { useQuery, useQueryClient  } from '@tanstack/react-query'
import { getAvailableCats, adoptCat } from '../apiClient.ts'
// import { Link } from 'react-router' //-dom ??

export default function Cats() {
  const { data: cats, isPending, error } = useQuery({ 
    queryKey: ['cats'],
    queryFn: () => getAvailableCats(),
  })

const queryClient = useQueryClient()

const handleAdopt = async (catId: string) => {
  try{
  adoptCat(catId)
  queryClient.invalidateQueries({ queryKey: ['cats']})
  }
  catch (err) {
    console.error('failed to adopt :(')
  }
}

  if (isPending) { 
    return <span>Loading...</span>
  }

  if (error) {
    return <span>Error: {error.message}</span>
  }

  return (
    <>
    <div className="page">
      <div className="list">
        {cats?.map((cat) => (
        <div className="cat-box" key={cat.id}> 
          {/* {
          // constructor(parameters) {
            
          // }
        } */}
          <div className="cat-info">
            <img className="cat-image-small" src={`https://cdn2.thecatapi.com/images/${cat.breeds[0]?.reference_image_id}.jpg`} alt='cat' />
            <p className="cats-name-small">{cat.breeds[0]?.id}</p>
          </div>
          <div className="cat-buttons-layout-page-1">
            <p> ID: {cat.id}</p>
            {/* <Link to={`cats/${cat.id}`} className="button">More Info</Link> */}
            <button onClick={() => window.location.href= `cats/${cat.id}`} className="button">More Info</button>
            <button 
            className="button"
            onClick = {() => handleAdopt(cat.id)}
            >Adopt Me!</button>
          </div>
        </div>
        ))}
      </div>
    </div>
    </>
  )
}
