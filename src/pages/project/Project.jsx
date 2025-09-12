import React from 'react'
import { useDocuments } from '../../hooks/useDocument'
import { useParams } from 'react-router-dom'

// styles
import './Project.css'
import ProjectSummary from './ProjectSummary'

export default function Project() {
  const { id } = useParams()
  const { document, error } = useDocuments('projects', id)
  
  if (error) {
    return <div className='error'>{error}</div>
  }

  if (!document) {
    return <div className='loading'>loading...</div>
  }

  return (
    <div className='project-details'>
      <ProjectSummary project={document} />
    </div>
  )
}
