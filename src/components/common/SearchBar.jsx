// Search Bar Component
import { useState } from 'react'
import { FaSearch } from 'react-icons/fa'

const SearchBar = ({ onSearch, placeholder = 'Search for artists or concerts...', isLoading = false }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim() && onSearch) {
      onSearch(searchTerm.trim())
    }
  }

  const handleChange = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={isLoading}
          className="w-full px-4 py-3 pl-12 bg-backstage-gray bg-opacity-30 border border-backstage-gray rounded-lg text-setlist-white placeholder-backstage-gray focus:outline-none focus:border-electric-violet focus:ring-2 focus:ring-electric-violet focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-backstage-gray" />
        {isLoading && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-electric-violet"></div>
          </div>
        )}
      </div>
    </form>
  )
}

export default SearchBar

