import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'

const Navbar = () => {
  const [query, setQuery] = useState('')
  const history = useHistory()

  const handleSearch = () => {
    if (query.trim() !== '') {
      history.push(`/search?query=${query}`)
      setQuery('')
    }
  }

  return (
    <nav>
      <h1>movieDB</h1>
      <div>
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>
      <div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search movies..."
        />
        <button type="button" onClick={handleSearch}>
          Search
        </button>
      </div>
    </nav>
  )
}

export default Navbar
