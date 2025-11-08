import { useState, useEffect } from 'react'
import { Plus, Bell, LogOut, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { getRequests, saveRequest, getNotifications, markAllNotificationsAsRead } from '../utils/mockData'
import RequestForm from './RequestForm'
import NotificationPanel from './NotificationPanel'

const EmployeeDashboard = ({ user, onLogout }) => {
  const [requests, setRequests] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    loadRequests()
    loadNotifications()
    const interval = setInterval(() => {
      loadRequests()
      loadNotifications()
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const loadRequests = () => {
    const allRequests = getRequests()
    const userRequests = allRequests.filter(r => r.submittedById === user.id)
    setRequests(userRequests.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)))
  }

  const loadNotifications = () => {
    const allNotifications = getNotifications(user.id)
    setNotifications(allNotifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
    setUnreadCount(allNotifications.filter(n => !n.read).length)
  }

  const handleSubmitRequest = (requestData) => {
    saveRequest({ ...requestData, submittedBy: user.name, submittedById: user.id })
    loadRequests()
    setShowForm(false)
  }

  const handleMarkAllRead = () => {
    markAllNotificationsAsRead(user.id)
    loadNotifications()
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Resolved':
        return <CheckCircle size={20} color="#10b981" />
      case 'In Progress':
        return <Clock size={20} color="#f59e0b" />
      case 'Pending':
        return <AlertCircle size={20} color="#ef4444" />
      default:
        return <XCircle size={20} color="#6b7280" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return '#ef4444'
      case 'Medium':
        return '#f59e0b'
      case 'Low':
        return '#10b981'
      default:
        return '#6b7280'
    }
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>Employee Dashboard</h1>
          <p style={styles.headerSubtitle}>Welcome back, {user.name}</p>
        </div>
        <div style={styles.headerActions}>
          <div style={styles.notificationButton} onClick={() => setShowNotifications(!showNotifications)}>
            <Bell size={24} />
            {unreadCount > 0 && <span style={styles.badge}>{unreadCount}</span>}
          </div>
          <button style={styles.logoutButton} onClick={onLogout}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      {showNotifications && (
        <NotificationPanel
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
          onMarkAllRead={handleMarkAllRead}
          userId={user.id}
        />
      )}

      <main style={styles.main}>
        <div style={styles.actions}>
          <button style={styles.newRequestButton} onClick={() => setShowForm(true)}>
            <Plus size={20} />
            New Maintenance Request
          </button>
        </div>

        {showForm && (
          <RequestForm
            onSubmit={handleSubmitRequest}
            onCancel={() => setShowForm(false)}
          />
        )}

        <div style={styles.requestsSection}>
          <h2 style={styles.sectionTitle}>My Requests ({requests.length})</h2>
          {requests.length === 0 ? (
            <div style={styles.emptyState}>
              <p>No maintenance requests yet. Create your first request!</p>
            </div>
          ) : (
            <div style={styles.requestsGrid}>
              {requests.map(request => (
                <div key={request.id} style={styles.requestCard}>
                  <div style={styles.requestHeader}>
                    <h3 style={styles.requestTitle}>{request.title}</h3>
                    {getStatusIcon(request.status)}
                  </div>
                  <p style={styles.requestDescription}>{request.description}</p>
                  <div style={styles.requestMeta}>
                    <span style={styles.category}>{request.category}</span>
                    <span style={{ ...styles.priority, color: getPriorityColor(request.priority) }}>
                      {request.priority} Priority
                    </span>
                  </div>
                  <div style={styles.requestFooter}>
                    <span style={styles.date}>
                      Submitted: {new Date(request.submittedAt).toLocaleDateString()}
                    </span>
                    {request.assignedTo && (
                      <span style={styles.assigned}>Assigned to: {request.assignedTo}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f5f7fa'
  },
  header: {
    background: 'white',
    padding: '24px 32px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px'
  },
  headerTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '4px'
  },
  headerSubtitle: {
    color: '#6b7280',
    fontSize: '14px'
  },
  headerActions: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },
  notificationButton: {
    position: 'relative',
    padding: '8px',
    cursor: 'pointer',
    borderRadius: '8px',
    transition: 'background 0.2s'
  },
  badge: {
    position: 'absolute',
    top: '4px',
    right: '4px',
    background: '#ef4444',
    color: 'white',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  logoutButton: {
    padding: '8px 16px',
    background: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    fontWeight: '500'
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px'
  },
  actions: {
    marginBottom: '32px'
  },
  newRequestButton: {
    padding: '12px 24px',
    background: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  requestsSection: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '20px'
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
    color: '#6b7280'
  },
  requestsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px'
  },
  requestCard: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '20px',
    transition: 'all 0.2s'
  },
  requestHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '12px'
  },
  requestTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1f2937',
    flex: 1
  },
  requestDescription: {
    color: '#6b7280',
    fontSize: '14px',
    marginBottom: '12px',
    lineHeight: '1.5'
  },
  requestMeta: {
    display: 'flex',
    gap: '8px',
    marginBottom: '12px',
    flexWrap: 'wrap'
  },
  category: {
    padding: '4px 12px',
    background: '#e0e7ff',
    color: '#4f46e5',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '500'
  },
  priority: {
    padding: '4px 12px',
    background: '#fef3c7',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '500'
  },
  requestFooter: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    fontSize: '12px',
    color: '#9ca3af',
    paddingTop: '12px',
    borderTop: '1px solid #e5e7eb'
  },
  date: {},
  assigned: {
    fontWeight: '500',
    color: '#6b7280'
  }
}

export default EmployeeDashboard

