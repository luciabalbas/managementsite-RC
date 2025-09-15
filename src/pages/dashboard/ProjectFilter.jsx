import React, { useState } from 'react'

const filterList = [
    'all', 'mine', 'development', 'designs', 'marketing', 'sales'
]

export default function ProjectFilter({ currentFilter, changeFilter }) {

    const handleClick = (newFilter) => {
        changeFilter(newFilter)
    }

  return (
    <div className='project-filter'>
        <nav>
            <p>Filter by:</p>
            {filterList.map(item => (
                <button key={item}
                    onClick={() => handleClick(item)}
                    className={currentFilter === item ? 'active' : ''} 
                >
                    {item}
                </button>
            ))}
        </nav>
    </div>
  )
}
