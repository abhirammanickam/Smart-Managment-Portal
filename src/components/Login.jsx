import { useState } from 'react'
import { LogIn, Shield, User, Building2 } from 'lucide-react'

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('employee')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === email && u.password === password)

    if (user) {
      // Check if selected role matches user role
      if (user.role === selectedRole) {
        onLogin({ id: user.id, name: user.name, email: user.email, role: user.role })
      } else {
        setError(`Please select ${user.role === 'admin' ? 'Admin' : 'Employee'} role`)
      }
    } else {
      setError('Invalid email or password')
    }
  }

  // Auto-fill credentials based on role selection
  const handleRoleChange = (role) => {
    setSelectedRole(role)
    setError('')
    if (role === 'employee') {
      setEmail('john@company.com')
      setPassword('123')
    } else {
      setEmail('admin@company.com')
      setPassword('admin')
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logoContainer}>
            <Building2 size={40} style={styles.logoIcon} />
          </div>
          <h1 style={styles.title}>Smart Facility</h1>
          <h2 style={styles.subtitle}>Maintenance Portal</h2>
          <p style={styles.tagline}>Streamlined maintenance management for modern workplaces</p>
        </div>

        <div style={styles.roleSelector}>
          <button
            type="button"
            style={{
              ...styles.roleButton,
              ...(selectedRole === 'employee' ? styles.roleButtonActive : {})
            }}
            onClick={() => handleRoleChange('employee')}
          >
            <User size={18} />
            <span>Employee</span>
          </button>
          <button
            type="button"
            style={{
              ...styles.roleButton,
              ...(selectedRole === 'admin' ? styles.roleButtonActive : {})
            }}
            onClick={() => handleRoleChange('admin')}
          >
            <Shield size={18} />
            <span>Admin</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {error && (
            <div style={styles.error}>
              <span style={styles.errorIcon}>⚠</span>
              {error}
            </div>
          )}
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>✉</span> Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={styles.input}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6'
                e.target.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0'
                e.target.style.boxShadow = 'none'
              }}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>🔒</span> Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={styles.input}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6'
                e.target.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0'
                e.target.style.boxShadow = 'none'
              }}
              required
            />
          </div>

          <button 
            type="submit" 
            style={styles.button}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 12px 35px rgba(59, 130, 246, 0.5)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4)'
            }}
          >
            <LogIn size={18} />
            <span>Sign In</span>
          </button>
        </form>

        <div style={styles.footer}>
          <div style={styles.divider}>
            <span style={styles.dividerText}>Quick Access</span>
          </div>
          <div style={styles.quickInfo}>
            <div style={styles.infoItem}>
              <User size={14} style={styles.infoIcon} />
              <span style={styles.infoText}>Employee credentials auto-filled</span>
            </div>
            <div style={styles.infoItem}>
              <Shield size={14} style={styles.infoIcon} />
              <span style={styles.infoText}>Admin credentials auto-filled</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 25%, #60a5fa 50%, #1e40af 75%, #1e3a8a 100%)',
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite',
    padding: '16px',
    position: 'relative',
    overflow: 'hidden'
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
      radial-gradient(circle at 40% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)
    `,
    pointerEvents: 'none'
  },
  card: {
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 25px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.3)',
    width: '100%',
    maxWidth: '420px',
    position: 'relative',
    zIndex: 1,
    border: '1px solid rgba(255,255,255,0.5)',
    maxHeight: '95vh',
    overflow: 'auto'
  },
  header: {
    textAlign: 'center',
    marginBottom: '24px'
  },
  logoContainer: {
    display: 'inline-flex',
    padding: '12px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
    borderRadius: '16px',
    marginBottom: '12px',
    boxShadow: '0 8px 24px rgba(59, 130, 246, 0.4)'
  },
  logoIcon: {
    color: 'white'
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '4px',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: '6px',
    letterSpacing: '-0.3px'
  },
  tagline: {
    color: '#64748b',
    fontSize: '12px',
    fontWeight: '400',
    marginTop: '4px'
  },
  roleSelector: {
    display: 'flex',
    gap: '8px',
    marginBottom: '20px',
    background: '#f1f5f9',
    padding: '4px',
    borderRadius: '10px'
  },
  roleButton: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '10px 16px',
    background: 'transparent',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#64748b',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative'
  },
  roleButtonActive: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
    color: 'white',
    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
    transform: 'translateY(-1px)'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#1e293b',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  labelIcon: {
    fontSize: '14px'
  },
  input: {
    padding: '12px 14px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    outline: 'none',
    background: '#ffffff',
    color: '#1e293b',
    fontWeight: '500'
  },
  inputHover: {
    borderColor: '#3b82f6',
    boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.1)'
  },
  button: {
    padding: '12px 20px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    boxShadow: '0 6px 20px rgba(59, 130, 246, 0.4)',
    letterSpacing: '0.3px'
  },
  buttonHover: {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 35px rgba(59, 130, 246, 0.5)'
  },
  error: {
    padding: '10px 14px',
    background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
    color: '#dc2626',
    borderRadius: '10px',
    fontSize: '13px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    border: '1px solid #fca5a5',
    boxShadow: '0 4px 12px rgba(220, 38, 38, 0.15)'
  },
  errorIcon: {
    fontSize: '18px'
  },
  footer: {
    marginTop: '20px',
    paddingTop: '16px',
    borderTop: '1px solid #e2e8f0'
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
    position: 'relative'
  },
  dividerText: {
    fontSize: '11px',
    color: '#94a3b8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    background: 'rgba(255,255,255,0.98)',
    padding: '0 8px',
    position: 'relative',
    zIndex: 1
  },
  quickInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 12px',
    background: '#f8fafc',
    borderRadius: '8px',
    fontSize: '12px',
    color: '#475569',
    fontWeight: '500'
  },
  infoIcon: {
    color: '#3b82f6'
  },
  infoText: {
    flex: 1
  }
}

export default Login

