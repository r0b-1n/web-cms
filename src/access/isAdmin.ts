import type { Access, FieldAccess } from 'payload'

export const isAdmin: Access = ({ req: { user } }) => {
  return user?.role === 'admin'
}

export const isAdminFieldLevel: FieldAccess = ({ req: { user } }) => {
  return user?.role === 'admin'
}

/** Admins may update anyone; editors only their own user document. */
export const isAdminOrSelf: Access = ({ id, req: { user } }) => {
  if (!user) return false
  if (user.role === 'admin') return true
  return user.id === id
}
