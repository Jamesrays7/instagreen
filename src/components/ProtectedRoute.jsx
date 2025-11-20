import React from 'react'
import { Navigate } from 'react-router-dom'
import { currentUser } from '../utils/auth'

export default function ProtectedRoute({ children, role }) {
  const user = currentUser()
  if (!user) {
    return <Navigate to="/login" replace />
  }
  if (role && user.role !== role) {
    // unauthorized for this role
    return <Navigate to="/" replace />
  }
  return children
}
