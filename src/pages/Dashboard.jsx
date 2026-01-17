import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'
import {
  ChartBarIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  CodeBracketIcon,
  CheckCircleIcon,
  BoltIcon,
  UserGroupIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }

  const stats = [
    { 
      label: 'Projects Completed', 
      value: '12', 
      icon: <CheckCircleIcon className="w-6 h-6" />,
      change: '+2.5%', 
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      label: 'Components Built', 
      value: '45', 
      icon: <CodeBracketIcon className="w-6 h-6" />,
      change: '+12%', 
      color: 'from-green-500 to-emerald-600' 
    },
    { 
      label: 'Code Reviews', 
      value: '8', 
      icon: <UserGroupIcon className="w-6 h-6" />,
      change: '+3', 
      color: 'from-purple-500 to-pink-600' 
    },
    { 
      label: 'Active Days', 
      value: '30', 
      icon: <BoltIcon className="w-6 h-6" />,
      change: '100%', 
      color: 'from-yellow-500 to-orange-600' 
    },
  ]

  const recentActivities = [
    { id: 1, action: 'Created new component library', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'Fixed routing bug in production', time: '1 day ago', type: 'warning' },
    { id: 3, action: 'Updated documentation with examples', time: '2 days ago', type: 'info' },
    { id: 4, action: 'Deployed v2.0 to production', time: '3 days ago', type: 'success' },
    { id: 5, action: 'Conducted team code review', time: '4 days ago', type: 'info' },
  ]

  const quickActions = [
    { icon: <CodeBracketIcon className="w-5 h-5" />, label: 'New Project', color: 'blue' },
    { icon: <ChartBarIcon className="w-5 h-5" />, label: 'Analytics', color: 'green' },
    { icon: <Cog6ToothIcon className="w-5 h-5" />, label: 'Settings', color: 'purple' },
    { icon: <ClockIcon className="w-5 h-5" />, label: 'Schedule', color: 'yellow' },
  ]

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Welcome back, <span className="gradient-text">{user?.name}</span>!
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Here's your React learning progress and analytics
            </p>
          </div>
          <div className="relative group">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-20 h-20 rounded-2xl border-4 border-white dark:border-gray-800 shadow-xl group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-2 rounded-lg shadow-lg">
              <ArrowTrendingUpIcon className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between">
              <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                <div className="text-white">
                  {stat.icon}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">{stat.change}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <Card title="Recent Activities" className="lg:col-span-2">
          <div className="space-y-4">
            {recentActivities.map(activity => (
              <div 
                key={activity.id} 
                className="flex items-center p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
              >
                <div className={`w-3 h-3 rounded-full mr-4 ${
                  activity.type === 'success' ? 'bg-green-500' :
                  activity.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-grow">
                  <p className="text-gray-900 dark:text-white font-medium">{activity.action}</p>
                  <div className="flex items-center mt-1 text-sm text-gray-500 dark:text-gray-400">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    {activity.time}
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-600 dark:text-blue-400">
                  View →
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions">
          <div className="space-y-3">
            {quickActions.map((action, index) => (
              <button 
                key={index}
                className={`w-full flex items-center gap-3 p-4 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-[1.02] ${
                  action.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                  action.color === 'green' ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                  action.color === 'purple' ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' :
                  'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                }`}
              >
                {action.icon}
                <span className="font-medium">{action.label}</span>
                <div className="ml-auto">
                  <ArrowTrendingUpIcon className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* React Concepts Grid */}
      <Card title="React Concepts Mastered" className="mt-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { name: 'useState', level: 'Advanced', color: 'blue' },
            { name: 'useEffect', level: 'Advanced', color: 'green' },
            { name: 'useContext', level: 'Intermediate', color: 'purple' },
            { name: 'Custom Hooks', level: 'Advanced', color: 'pink' },
            { name: 'React Router', level: 'Intermediate', color: 'indigo' },
            { name: 'Props', level: 'Master', color: 'emerald' },
            { name: 'Components', level: 'Master', color: 'blue' },
            { name: 'State', level: 'Advanced', color: 'orange' },
            { name: 'Events', level: 'Master', color: 'red' },
            { name: 'JSX', level: 'Master', color: 'purple' }
          ].map((concept, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-4 rounded-xl text-center border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <span className="font-bold text-gray-900 dark:text-white">{concept.name}</span>
              <div className={`mt-2 px-2 py-1 rounded-full text-xs font-medium ${
                concept.color === 'blue' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                concept.color === 'green' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                concept.color === 'purple' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                concept.color === 'pink' ? 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' :
                concept.color === 'indigo' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' :
                concept.color === 'emerald' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' :
                concept.color === 'orange' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              }`}>
                {concept.level}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default Dashboard