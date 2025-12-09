import React from 'react'

const Jumbutron = ({children}) => {
  return (
    <div className='bg-gray-100 flex items-center py-10'>
        <div className='max-w-md mx-auto w-full'>
            {children}
        </div>
    </div>
  )
}

export default Jumbutron