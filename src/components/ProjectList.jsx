import React from 'react'
import { Link } from 'react-router-dom'

// styles
import './ProjectList.css'

export default function ProjectList({ projects }) {

  return (
    <div className='project-list'>
      {projects.length === 0 && <p>No projects yet</p>}
      {projects.map(pro => (
        <Link to={`/projects/${pro.id}`} key={pro.id}>
            <h4>{pro.name}</h4>
            <p>Due by {pro.dueDate.toDate().toDateString()}</p>
            <div className='assigned-to'>
                <ul>
                    {pro.assignedUsersList.map(user => (
                        <li key={user.id}>{user.displayName}</li>
                    ))}
                </ul>
            </div>
        </Link>
      ))}
    </div>
  )
}
