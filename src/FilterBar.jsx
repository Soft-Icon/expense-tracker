import './FilterBar.css'

export function FilterBar({category, setCategory}) {
  return (
    <div className='filter-card'>
      <button className={`filter-btn ${category === "All" ? 'active' : ''}`} type="button" onClick={() => setCategory("All")}>
        All
      </button>
      <button className={`filter-btn ${category === "Food" ? 'active' : ''}`} type="button" onClick={() => setCategory("Food")}>
        Food
      </button>
       <button className={`filter-btn ${category === "Transportation" ? 'active' : ''}`} type="button" onClick={() => setCategory("Transport")}>
        Transport
      </button>
      <button className={`filter-btn ${category === "Bills" ? 'active' : ''}`} type="button" onClick={() => setCategory("Bills")}>
        Bills
      </button>
    </div>
  );
}

