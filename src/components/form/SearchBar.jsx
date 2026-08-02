import { FaSearch } from 'react-icons/fa'

const SearchBar = ({ placeholder = 'Search', className = '', ...props }) => (
  <div className={`relative ${className}`}>
    <FaSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-text" />
    <input
      type="search"
      placeholder={placeholder}
      className="w-full rounded-3xl border border-input-border bg-white py-3 pl-12 pr-4 text-sm text-primary-text outline-none transition focus:border-input-focus focus:ring-2 focus:ring-input-focus/20"
      {...props}
    />
  </div>
)

export default SearchBar
