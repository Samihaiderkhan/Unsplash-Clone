import React from 'react'

const Image = ({data}) => {
  return (
    <a href={data.urls.regular} target="_blank" rel="noreferrer">
      <img 
        className='w-full h-64 object-cover rounded-lg shadow-md' 
        src={data.urls.small} 
        alt={data.alt_description} 
      />
    </a>
  )
}

export default Image