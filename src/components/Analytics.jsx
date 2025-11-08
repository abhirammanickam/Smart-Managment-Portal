import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

const Analytics = ({ requests }) => {
  const chartData = useMemo(() => {
    // Status distribution
    const statusData = [
      { name: 'Pending', value: requests.filter(r => r.status === 'Pending').length },
      { name: 'In Progress', value: requests.filter(r => r.status === 'In Progress').length },
      { name: 'Resolved', value: requests.filter(r => r.status === 'Resolved').length }
    ]

    // Category distribution
    const categoryCount = {}
    requests.forEach(r => {
      categoryCount[r.category] = (categoryCount[r.category] || 0) + 1
    })
    const categoryData = Object.entries(categoryCount).map(([name, value]) => ({ name, value }))

    // Priority distribution
    const priorityData = [
      { name: 'High', value: requests.filter(r => r.priority === 'High').length },
      { name: 'Medium', value: requests.filter(r => r.priority === 'Medium').length },
      { name: 'Low', value: requests.filter(r => r.priority === 'Low').length }
    ]

    // Requests over time (last 7 days)
    const last7Days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      const count = requests.filter(r => {
        const reqDate = new Date(r.submittedAt)
        return reqDate.toDateString() === date.toDateString()
      }).length
      last7Days.push({ date: dateStr, requests: count })
    }

    // Resolution time (for resolved requests)
    const resolvedRequests = requests.filter(r => r.status === 'Resolved' && r.resolvedAt)
    const avgResolutionTime = resolvedRequests.length > 0
      ? resolvedRequests.reduce((sum, r) => {
          const submitted = new Date(r.submittedAt)
          const resolved = new Date(r.resolvedAt)
          return sum + (resolved - submitted) / (1000 * 60 * 60 * 24) // days
        }, 0) / resolvedRequests.length
      : 0

    return {
      statusData,
      categoryData,
      priorityData,
      last7Days,
      avgResolutionTime: Math.round(avgResolutionTime * 10) / 10
    }
  }, [requests])

  const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4']

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Analytics & Insights</h2>
      
      <div style={styles.chartsGrid}>
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData.statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Requests by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData.categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Priority Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData.priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Requests Trend (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData.last7Days}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="requests" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={styles.metricsCard}>
        <h3 style={styles.chartTitle}>Key Metrics</h3>
        <div style={styles.metricsGrid}>
          <div style={styles.metric}>
            <div style={styles.metricValue}>{chartData.avgResolutionTime}</div>
            <div style={styles.metricLabel}>Avg. Resolution Time (days)</div>
          </div>
          <div style={styles.metric}>
            <div style={styles.metricValue}>{requests.length}</div>
            <div style={styles.metricLabel}>Total Requests</div>
          </div>
          <div style={styles.metric}>
            <div style={styles.metricValue}>
              {requests.filter(r => r.status === 'Resolved').length}
            </div>
            <div style={styles.metricLabel}>Resolved Requests</div>
          </div>
          <div style={styles.metric}>
            <div style={styles.metricValue}>
              {requests.length > 0 
                ? Math.round((requests.filter(r => r.status === 'Resolved').length / requests.length) * 100)
                : 0}%
            </div>
            <div style={styles.metricLabel}>Resolution Rate</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '32px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  title: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '24px'
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginBottom: '24px'
  },
  chartCard: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '16px'
  },
  chartTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '16px'
  },
  metricsCard: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '20px'
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px'
  },
  metric: {
    textAlign: 'center'
  },
  metricValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#4f46e5',
    marginBottom: '8px'
  },
  metricLabel: {
    fontSize: '14px',
    color: '#6b7280'
  }
}

export default Analytics

