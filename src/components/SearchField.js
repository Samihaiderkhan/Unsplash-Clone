import React, { useState, useContext } from 'react'
import { ImageContext } from '../App'

const SearchField = () => {
    const [searchValue, setSearchValue] = useState('');
    const{fetchdata, setSearchImage} = useContext(ImageContext);

    const handleInputChange = (e) => {
        setSearchValue(e.target.value);
    }

    const handleKeyDown = (e) => {
        if(e.key === 'Enter' && searchValue.trim()) {
            fetchdata(`search/photos?page=1&query=${searchValue}&client_id=${process.env.REACT_APP_UNSPLASH_API_KEY}`);
            setSearchImage(searchValue);
        }
    }

    const handleSearch = () => {
        if(searchValue.trim()) {
            fetchdata(`search/photos?page=1&query=${searchValue}&client_id=${process.env.REACT_APP_UNSPLASH_API_KEY}`);
            setSearchImage(searchValue);
        }
    }
  return (

    <div className='flex '>
        <input 
            className='bg-gray-50 border border-gray-300 text-sm w-full indent-2 p-2.5 outline-none focus:border-blue-500 focus:ring-blue-2 rounded-tl rounded-bl' 
            type="search" 
            placeholder='Search Anything'
            value={searchValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
        />
        <button 
            disabled={!searchValue}
            onClick={handleSearch}
            className='bg-blue-500 text-white px-4 py-2 rounded-tr rounded-br rounded-tl focus:ring-blue-300 disabled:bg-gray-400'
        >
            Search
        </button>
    </div>
  )
}

export default SearchField