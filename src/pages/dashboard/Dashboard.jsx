import React, { useState } from 'react'
import { useCollection } from '../../hooks/useCollection'
import ProjectList from '../../components/ProjectList'
import ProjectFilter from './ProjectFilter'
import { useAuthContext } from '../../hooks/useAuthContext'

// styles
import './Dashboard.css'

export default function Dashboard() {
  const { user } = useAuthContext()
  const { documents, error } = useCollection('projects')
  const [currentFilter, setCurrentFilter] = useState('all')
  
  const changeFilter = (newFilter) => {
    setCurrentFilter(newFilter)
  }

  const filterProjects = documents ? documents.filter((doc) => {
      switch(currentFilter) {
        case 'all':
          return true
        case 'mine':
          let assignedToMe = false
          doc.assignedUsersList.forEach(u => {
            if (u.id === user.uid) {
              assignedToMe = true
            }
          })
          return assignedToMe
        case 'development':
        case 'designs':
        case 'sales':
        case 'marketing':
          console.log(doc.category, currentFilter);
          return doc.category === currentFilter
        default:
          return true
      }
  }) : null

  return (
    <div>
      <h2 className='page-title'></h2>
      {error && <p className='error'>{error}</p>}
      {filterProjects && (
        <ProjectFilter currentFilter={currentFilter} changeFilter={changeFilter} />
      )}
      {filterProjects && <ProjectList projects={filterProjects} />}
    </div>
  )
}
