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
      <h1 className="title">Cats</h1>
      <ul>
        {cats.map((cat) => (
          <li key={String(cat.id)}>
            {/* <p>{cat.breeds[0]?.name}</p> */}
            <p>ID: {String(cat.id)}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
