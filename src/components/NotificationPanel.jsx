import { useEffect } from 'react'
import { X, Bell } from 'lucide-react'
import { markNotificationAsRead } from '../utils/mockData'

const NotificationPanel = ({ notifications, onClose, onMarkAllRead, userId = null }) => {
  const unreadNotifications = notifications.filter(n => !n.read)

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markNotificationAsRead(notification.id)
      // Reload would be handled by parent component
    }
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div style={styles.headerTitle}>
            <Bell size={20} />
            <span>Notifications</span>
            {unreadNotifications.length > 0 && (
              <span style={styles.badge}>{unreadNotifications.length}</span>
            )}
          </div>
          <div style={styles.headerActions}>
            {unreadNotifications.length > 0 && (
              <button style={styles.markAllButton} onClick={onMarkAllRead}>
                Mark all as read
              </button>
            )}
            <button style={styles.closeButton} onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div style={styles.content}>
          {notifications.length === 0 ? (
            <div style={styles.emptyState}>
              <p>No notifications</p>
            </div>
          ) : (
            <div style={styles.notificationsList}>
              {notifications.map(notification => (
                <div
                  key={notification.id}
                  style={{
                    ...styles.notificationItem,
                    ...(!notification.read ? styles.unread : {})
                  }}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div style={styles.notificationContent}>
                    <p style={styles.notificationMessage}>{notification.message}</p>
                    <span style={styles.notificationTime}>
                      {new Date(notification.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {!notification.read && <div style={styles.unreadDot} />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.3)',
    zIndex: 999,
    display: 'flex',
    justifyContent: 'flex-end',
    padding: '20px'
  },
  panel: {
    background: 'white',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '400px',
    maxHeight: '80vh',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    display: 'flex',
    flexDirection: 'column'
  },
  header: {
    padding: '20px',
    borderBottom: '1px solid #e5e7eb',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1f2937'
  },
  badge: {
    background: '#ef4444',
    color: 'white',
    borderRadius: '12px',
    padding: '2px 8px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  markAllButton: {
    padding: '6px 12px',
    background: '#f3f4f6',
    border: 'none',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    color: '#4f46e5'
  },
  closeButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6b7280'
  },
  content: {
    flex: 1,
    overflow: 'auto'
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    color: '#6b7280'
  },
  notificationsList: {
    display: 'flex',
    flexDirection: 'column'
  },
  notificationItem: {
    padding: '16px 20px',
    borderBottom: '1px solid #e5e7eb',
    cursor: 'pointer',
    transition: 'background 0.2s',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px'
  },
  unread: {
    background: '#eff6ff'
  },
  notificationContent: {
    flex: 1
  },
  notificationMessage: {
    fontSize: '14px',
    color: '#1f2937',
    marginBottom: '4px',
    lineHeight: '1.5'
  },
  notificationTime: {
    fontSize: '12px',
    color: '#9ca3af'
  },
  unreadDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#4f46e5',
    flexShrink: 0,
    marginTop: '6px'
  }
}

export default NotificationPanel

