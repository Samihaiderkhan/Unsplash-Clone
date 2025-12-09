import React from 'react'

const Skeleton = ({item = 8}) => {
  return [...Array(item).keys()].map((index) => (
    <div key={index} className='animate-pulse'>
      <div className='bg-gray-200 h-64 rounded-lg'></div>
    </div>
  ))
}

export default Skeleton