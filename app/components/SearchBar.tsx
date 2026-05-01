import React from 'react'


const SearchBar = () => {
  return (
    <div className='p-2'>
      <input type="text" placeholder="Search Pokémon..." className='bg-white text-gray-800 placeholder:text-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 p-4 rounded-2xl w-64' />
    </div>
  )
}

export default SearchBar