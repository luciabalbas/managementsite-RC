import React from 'react'
import { useFirestore } from '../../hooks/useFirestore'
import { useAuthContext } from '../../hooks/useAuthContext'
import { useHistory } from 'react-router-dom'

export default function ProjectSummary({ project }) {
  const { deleteDocument } = useFirestore('projects')
  const { user } = useAuthContext()
  const history = useHistory()

  const handleClick = () => {
    deleteDocument(project.id)
    history.push('/')
  }

  return (
    <div className='project-summary'>
      <h2 className='page-title'>{project.name}</h2>
      <p>By {project.createdBy.displayName}</p>
      <p className="due-date">
        Project due by {project.dueDate.toDate().toDateString()}
      </p>
      <p className="details">{project.details}</p>
      <h4>Project is assigned to:</h4>
      {project.assignedUsersList.map(user => (
        <div key={user.id}>{user.displayName}</div>
      ))}
      {user.uid === project.createdBy.id && (
        <button className='btn' onClick={handleClick}>Mark as Complete</button>
      )}
    </div>
  )
}
