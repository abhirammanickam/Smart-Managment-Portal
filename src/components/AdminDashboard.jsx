import { useState, useEffect } from 'react'
import { Bell, LogOut, BarChart3, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { getRequests, updateRequest, getNotifications, markAllNotificationsAsRead } from '../utils/mockData'
import NotificationPanel from './NotificationPanel'
import Analytics from './Analytics'

const AdminDashboard = ({ user, onLogout }) => {
  const [requests, setRequests] = useState([])
  const [filter, setFilter] = useState('all')
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  })

  useEffect(() => {
    loadRequests()
    loadNotifications()
    const interval = setInterval(() => {
      loadRequests()
      loadNotifications()
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    calculateStats()
  }, [requests])

  const loadRequests = () => {
    const allRequests = getRequests()
    setRequests(allRequests.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)))
  }

  const loadNotifications = () => {
    const allNotifications = getNotifications()
    setNotifications(allNotifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
    setUnreadCount(allNotifications.filter(n => !n.read).length)
  }

  const calculateStats = () => {
    const stats = {
      total: requests.length,
      pending: requests.filter(r => r.status === 'Pending').length,
      inProgress: requests.filter(r => r.status === 'In Progress').length,
      resolved: requests.filter(r => r.status === 'Resolved').length
    }
    setStats(stats)
  }

  const handleStatusUpdate = (id, status, assignedTo = null) => {
    updateRequest(id, { status, assignedTo })
    loadRequests()
  }

  const handleMarkAllRead = () => {
    markAllNotificationsAsRead()
    loadNotifications()
  }

  const filteredRequests = filter === 'all' 
    ? requests 
    : requests.filter(r => r.status === filter)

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
          <h1 style={styles.headerTitle}>Admin Dashboard</h1>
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
        />
      )}

      <main style={styles.main}>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statIcon}><BarChart3 size={24} color="#4f46e5" /></div>
            <div>
              <div style={styles.statValue}>{stats.total}</div>
              <div style={styles.statLabel}>Total Requests</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}><AlertCircle size={24} color="#ef4444" /></div>
            <div>
              <div style={styles.statValue}>{stats.pending}</div>
              <div style={styles.statLabel}>Pending</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}><Clock size={24} color="#f59e0b" /></div>
            <div>
              <div style={styles.statValue}>{stats.inProgress}</div>
              <div style={styles.statLabel}>In Progress</div>
            </div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statIcon}><CheckCircle size={24} color="#10b981" /></div>
            <div>
              <div style={styles.statValue}>{stats.resolved}</div>
              <div style={styles.statLabel}>Resolved</div>
            </div>
          </div>
        </div>

        <Analytics requests={requests} />

        <div style={styles.requestsSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>All Requests ({filteredRequests.length})</h2>
            <div style={styles.filters}>
              {['all', 'Pending', 'In Progress', 'Resolved'].map(f => (
                <button
                  key={f}
                  style={{
                    ...styles.filterButton,
                    ...(filter === f ? styles.filterButtonActive : {})
                  }}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {filteredRequests.length === 0 ? (
            <div style={styles.emptyState}>
              <p>No requests found.</p>
            </div>
          ) : (
            <div style={styles.requestsList}>
              {filteredRequests.map(request => (
                <div key={request.id} style={styles.requestCard}>
                  <div style={styles.requestHeader}>
                    <div style={styles.requestTitleSection}>
                      <h3 style={styles.requestTitle}>{request.title}</h3>
                      <span style={styles.requestBy}>by {request.submittedBy}</span>
                    </div>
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
                    <div style={styles.requestInfo}>
                      <span style={styles.date}>
                        Submitted: {new Date(request.submittedAt).toLocaleDateString()}
                      </span>
                      {request.assignedTo && (
                        <span style={styles.assigned}>Assigned: {request.assignedTo}</span>
                      )}
                    </div>
                    <div style={styles.actionButtons}>
                      {request.status !== 'In Progress' && (
                        <button
                          style={styles.actionButton}
                          onClick={() => handleStatusUpdate(request.id, 'In Progress', 'Maintenance Team')}
                        >
                          Start Progress
                        </button>
                      )}
                      {request.status !== 'Resolved' && (
                        <button
                          style={{ ...styles.actionButton, ...styles.resolveButton }}
                          onClick={() => handleStatusUpdate(request.id, 'Resolved', request.assignedTo || 'Maintenance Team')}
                        >
                          Mark Resolved
                        </button>
                      )}
                      {request.status === 'Resolved' && (
                        <span style={styles.resolvedDate}>
                          Resolved: {new Date(request.resolvedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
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
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '32px'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '32px'
  },
  statCard: {
    background: 'white',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  statIcon: {
    padding: '12px',
    background: '#f3f4f6',
    borderRadius: '8px'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937'
  },
  statLabel: {
    fontSize: '14px',
    color: '#6b7280',
    marginTop: '4px'
  },
  requestsSection: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '16px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937'
  },
  filters: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  filterButton: {
    padding: '6px 16px',
    border: '2px solid #e5e7eb',
    background: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#6b7280',
    transition: 'all 0.2s'
  },
  filterButtonActive: {
    borderColor: '#4f46e5',
    background: '#4f46e5',
    color: 'white'
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
    color: '#6b7280'
  },
  requestsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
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
  requestTitleSection: {
    flex: 1
  },
  requestTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '4px'
  },
  requestBy: {
    fontSize: '14px',
    color: '#6b7280'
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid #e5e7eb',
    flexWrap: 'wrap',
    gap: '12px'
  },
  requestInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    fontSize: '12px',
    color: '#9ca3af'
  },
  date: {},
  assigned: {
    fontWeight: '500',
    color: '#6b7280'
  },
  actionButtons: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  actionButton: {
    padding: '8px 16px',
    background: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s'
  },
  resolveButton: {
    background: '#10b981'
  },
  resolvedDate: {
    fontSize: '12px',
    color: '#10b981',
    fontWeight: '500'
  }
}

export default AdminDashboard

