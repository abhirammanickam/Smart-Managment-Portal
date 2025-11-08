export const initializeMockData = () => {
  // Initialize users if not exists
  if (!localStorage.getItem('users')) {
    const users = [
      { id: 1, name: 'John Doe', email: 'john@company.com', role: 'employee', password: '123' },
      { id: 2, name: 'Jane Smith', email: 'jane@company.com', role: 'employee', password: '123' },
      { id: 3, name: 'Admin User', email: 'admin@company.com', role: 'admin', password: 'admin' }
    ]
    localStorage.setItem('users', JSON.stringify(users))
  }

  // Initialize requests if not exists
  if (!localStorage.getItem('requests')) {
    const requests = [
      {
        id: 1,
        title: 'AC Not Working',
        description: 'The air conditioning in conference room A is not working properly',
        category: 'HVAC',
        priority: 'High',
        status: 'Pending',
        submittedBy: 'John Doe',
        submittedById: 1,
        submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        assignedTo: null,
        resolvedAt: null
      },
      {
        id: 2,
        title: 'Broken Chair',
        description: 'Office chair in desk 15 has a broken wheel',
        category: 'Furniture',
        priority: 'Medium',
        status: 'In Progress',
        submittedBy: 'Jane Smith',
        submittedById: 2,
        submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        assignedTo: 'Maintenance Team',
        resolvedAt: null
      },
      {
        id: 3,
        title: 'WiFi Connectivity Issues',
        description: 'Intermittent WiFi connection in the east wing',
        category: 'IT',
        priority: 'High',
        status: 'Resolved',
        submittedBy: 'John Doe',
        submittedById: 1,
        submittedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        assignedTo: 'IT Support',
        resolvedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 4,
        title: 'Leaky Faucet',
        description: 'Kitchen faucet is leaking continuously',
        category: 'Plumbing',
        priority: 'Medium',
        status: 'Pending',
        submittedBy: 'Jane Smith',
        submittedById: 2,
        submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        assignedTo: null,
        resolvedAt: null
      }
    ]
    localStorage.setItem('requests', JSON.stringify(requests))
  }

  // Initialize notifications if not exists
  if (!localStorage.getItem('notifications')) {
    localStorage.setItem('notifications', JSON.stringify([]))
  }
}

export const getRequests = () => {
  const requests = localStorage.getItem('requests')
  return requests ? JSON.parse(requests) : []
}

export const saveRequest = (request) => {
  const requests = getRequests()
  const newRequest = {
    ...request,
    id: Date.now(),
    submittedAt: new Date().toISOString(),
    status: 'Pending',
    assignedTo: null,
    resolvedAt: null
  }
  requests.push(newRequest)
  localStorage.setItem('requests', JSON.stringify(requests))
  
  // Create notification for admin
  addNotification({
    id: Date.now(),
    type: 'new_request',
    message: `New maintenance request: ${request.title}`,
    read: false,
    createdAt: new Date().toISOString()
  })
  
  return newRequest
}

export const updateRequest = (id, updates) => {
  const requests = getRequests()
  const index = requests.findIndex(r => r.id === id)
  if (index !== -1) {
    requests[index] = { ...requests[index], ...updates }
    if (updates.status === 'Resolved') {
      requests[index].resolvedAt = new Date().toISOString()
    }
    localStorage.setItem('requests', JSON.stringify(requests))
    
    // Create notification for employee
    const request = requests[index]
    addNotification({
      id: Date.now(),
      type: 'status_update',
      message: `Your request "${request.title}" status updated to ${updates.status}`,
      read: false,
      createdAt: new Date().toISOString(),
      userId: request.submittedById
    })
    
    return requests[index]
  }
  return null
}

export const getNotifications = (userId = null) => {
  const notifications = localStorage.getItem('notifications')
  const all = notifications ? JSON.parse(notifications) : []
  if (userId) {
    return all.filter(n => !n.userId || n.userId === userId)
  }
  return all.filter(n => !n.userId) // Admin notifications
}

export const addNotification = (notification) => {
  const notifications = getNotifications()
  notifications.push(notification)
  localStorage.setItem('notifications', JSON.stringify(notifications))
}

export const markNotificationAsRead = (id) => {
  const notifications = getNotifications()
  const index = notifications.findIndex(n => n.id === id)
  if (index !== -1) {
    notifications[index].read = true
    localStorage.setItem('notifications', JSON.stringify(notifications))
  }
}

export const markAllNotificationsAsRead = (userId = null) => {
  const notifications = getNotifications()
  notifications.forEach(n => {
    if ((userId && n.userId === userId) || (!userId && !n.userId)) {
      n.read = true
    }
  })
  localStorage.setItem('notifications', JSON.stringify(notifications))
}

