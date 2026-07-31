import { Activity, DollarSign, ShoppingCart, Users } from 'lucide-react';

const stats = [
  { title: 'Total Users', value: '1,250', change: '+12%', icon: Users },
  { title: 'Orders', value: '320', change: '+8%', icon: ShoppingCart },
  { title: 'Revenue', value: '$45,200', change: '+18%', icon: DollarSign },
  { title: 'Active Tasks', value: '27', change: '+5%', icon: Activity },
];

const activities = [
  'New user registration completed',
  'Monthly report generated',
  'Dashboard data refreshed',
  'Settings updated successfully',
];

function Dashboard() {
  return (
    <div>
      <div className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Dashboard</h1>
        </div>
        <button className="secondary-btn">Download Report</button>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article className="stat-card" key={stat.title}>
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>{stat.change} this month</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <h2>Sales Performance</h2>
          <div className="bar-chart">
            <span style={{ height: '45%' }}></span>
            <span style={{ height: '68%' }}></span>
            <span style={{ height: '52%' }}></span>
            <span style={{ height: '80%' }}></span>
            <span style={{ height: '62%' }}></span>
            <span style={{ height: '90%' }}></span>
          </div>
        </section>

        <section className="panel">
          <h2>Recent Activity</h2>
          <ul className="activity-list">
            {activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
