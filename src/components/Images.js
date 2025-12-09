import React, { useContext } from 'react'
import { ImageContext } from '../App'
import Image from './Image'
import Skeleton from './Skeleton'

const Images = () => {
    const {response, loading, searchImage} = useContext(ImageContext);
  return (
    <>
    <h1 className='text-center mt-6 underline text-2xl font-bold'>Result for {searchImage || 'Cats'}</h1>
    <div className='grid md:grid-cols-3 xl:grid-cols-4 gap-4 my-10 max-w-7xl mx-auto px-4'>
        {loading ? <Skeleton item={8} /> : response.map((data, key)=><Image key={key} data={data}/>)}
    </div>
    </>
  )
}

export default Images