import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router"
import { getOneCat } from "../apiClient"

function CatDetails (){
  const {id} = useParams()
   const { data: cat, isPending, error } = useQuery({ 
    queryKey: ['cats', id],
    queryFn: () => getOneCat(id as string),
  })

  if (isPending) { 
    return <span>Loading...</span>
  }

  if (error) {
    return <span>Error: {error.message}</span>
  }

  return (
    <>
    <div className="page cat-details-page">
    <div className="cat-details-box">
    <img className="cat-details-image" src={`https://cdn2.thecatapi.com/images/${cat.breeds[0]?.reference_image_id}.jpg`} alt='cat' />
    <h1 className="cats-name-big">{cat.breeds[0]?.id}</h1>
    <div className="cat-details"><p> Breed: {cat.breeds[0]?.name}</p>
    <p> Height: {cat.height}cm</p>
    <p> Weight: {cat.breeds[0]?.weight.metric}kg</p>
    <p> Country of Origin: {cat.breeds[0]?.origin} </p>
    <p> {cat.breeds[0]?.description} </p>
    <p> Life Span: {cat.breeds[0]?.life_span} years </p>
    <p> Adaptability: {cat.breeds[0]?.adaptability}/10 </p>
    <p> Affection level: {cat.breeds[0]?.affection_level}/10 </p>
    <p> Child friendly: {cat.breeds[0]?.child_friendly}/10 </p>
    <p> Dog friendly: {cat.breeds[0]?.dog_friendly}/10 </p>
    <p> Stranger friendly: {cat.breeds[0]?.stranger_friendly}/10 </p>
    <p> Energy level: {cat.breeds[0]?.energy_level}/10 </p>
    <p> Hypoallergenic: {cat.breeds[0]?.hypoallergenic}/10 </p>
    {/* <button className="button" onClick = {() => handleAdopt(cat.id)}>Adopt Me!</button> */}
    </div>
    </div>
    {/*
    cfa_url:            string;
    vetstreet_url:      string;
    vcahospitals_url:   string;
    temperament:        string;
    country_codes:      string;
    country_code:       string;
    indoor:             number;
    alt_names:          string;
    grooming:           number;
    health_issues:      number;
    intelligence:       number;
    shedding_level:     number;
    social_needs:       number;
    vocalisation:       number;
    experimental:       number;
    hairless:           number;
    natural:            number;
    rare:               number;
    rex:                number;
    suppressed_tail:    number;
    short_legs:         number;
    wikipedia_url:      string;
    reference_image_id: string;*/}
    </div>
    </>
  )
}

export default CatDetails