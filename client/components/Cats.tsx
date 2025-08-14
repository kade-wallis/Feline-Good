// import { useState } from 'react'
// import { getGreeting } from '../apiClient.ts'
// import { error } from 'node:console'
import { useQuery } from '@tanstack/react-query'
import { getAllCats } from '../apiClient.ts'

export default function Cats() {
  const { data: cats, isPending, error } = useQuery({ 
    queryKey: ['cats'],
    queryFn: () => getAllCats(),
  })

  if (isPending) { 
    return <span>Loading...</span>
  }

  if (error) {
    return <span>Error: {error.message}</span>
  }

  return (
    <>
      <ul className="list">
        <div className="cat-info"> 
          {/* {
          // constructor(parameters) {
            
          // }
        } */}
        {cats?.map((cat) => (
          <li className="cat-box" key={cat.id}>
            <img className="cat-image-small" src={`https://cdn2.thecatapi.com/images/${cat.breeds[0]?.reference_image_id}.jpg`} alt='cat' />
            <p> ID: {cat.id}</p>
            <p> Breed: {cat.breeds[0]?.name}</p>
            <p> Weight: {cat.breeds[0]?.weight.metric} kg</p>

          </li>
        ))} 
        <button></button>
        </div>
      </ul>
    </>
  )
}
