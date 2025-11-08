# Smart Facility Maintenance Portal

A React-based web application for managing and tracking office maintenance requests. Employees can submit issues, and admins can update their status using mock JSON data stored in localStorage.

## Features

- **Role-Based Access**: Separate dashboards for employees and admins
- **Request Management**: Submit, view, and track maintenance requests
- **Real-time Notifications**: Get notified about request status updates
- **Analytics Dashboard**: Visual charts showing request trends and statistics
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **LocalStorage Persistence**: All data is stored locally (no backend required)

## Demo Credentials

### Employee Login
- Email: `john@company.com`
- Password: `123`

### Admin Login
- Email: `admin@company.com`
- Password: `admin`

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: GitHub Pages
1. Build the project: `npm run build`
2. Deploy the `dist` folder to GitHub Pages

## Project Structure

```
src/
├── components/
│   ├── Login.jsx
│   ├── EmployeeDashboard.jsx
│   ├── AdminDashboard.jsx
│   ├── RequestForm.jsx
│   ├── NotificationPanel.jsx
│   └── Analytics.jsx
├── utils/
│   └── mockData.js
├── App.jsx
├── main.jsx
└── index.css
```

## Technologies Used

- React 18
- React Router DOM
- Recharts (for analytics)
- Lucide React (icons)
- Vite (build tool)
- LocalStorage (data persistence)

## Features in Detail

### Employee Features
- Submit new maintenance requests
- View all submitted requests
- Track request status
- Receive notifications for status updates

### Admin Features
- View all maintenance requests
- Update request status (Pending → In Progress → Resolved)
- Assign requests to maintenance teams
- View analytics and insights
- Receive notifications for new requests

### Analytics
- Status distribution (pie chart)
- Requests by category (bar chart)
- Priority distribution (bar chart)
- Requests trend over time (line chart)
- Key metrics (resolution time, resolution rate)

