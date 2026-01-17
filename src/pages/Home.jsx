import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { 
  ArrowTrendingUpIcon, 
  CodeBracketIcon,
  CubeIcon,
  SparklesIcon,
  PlayCircleIcon
} from '@heroicons/react/24/outline'

const Home = () => {
  const [count, setCount] = useState(0)

  const miniProjects = [
    {
      title: 'Interactive Counter',
      description: 'Master useState hook with real-time updates',
      icon: <CubeIcon className="w-6 h-6 text-blue-500" />,
      component: (
        <div className="text-center p-6">
          <div className="inline-block p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl mb-6">
            <p className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {count}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setCount(prev => prev + 1)}
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <span className="text-xl">+</span>
              Increment
            </button>
            <button
              onClick={() => setCount(0)}
              className="flex items-center gap-2 bg-gradient-to-r from-gray-500 to-gray-700 text-white px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <span className="text-xl">↺</span>
              Reset
            </button>
            <button
              onClick={() => setCount(prev => prev - 1)}
              className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <span className="text-xl">-</span>
              Decrement
            </button>
          </div>
        </div>
      )
    },
    {
      title: 'Component Library',
      description: 'Reusable components with modern design system',
      icon: <CodeBracketIcon className="w-6 h-6 text-purple-500" />,
      component: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card 
            title="Primary Card" 
            description="With gradient background"
            className="border-l-4 border-blue-500"
          >
            <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300">This demonstrates modern card design patterns</p>
              <button className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                Explore More
              </button>
            </div>
          </Card>
          <Card 
            title="Success Card" 
            description="With success state"
            className="border-l-4 border-green-500"
          >
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300">Component Status</span>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                  Active
                </span>
              </div>
            </div>
          </Card>
        </div>
      )
    }
  ]

  const features = [
    { icon: <SparklesIcon className="w-8 h-8" />, title: "Modern Hooks", desc: "Master useState, useEffect, useContext" },
    { icon: <CubeIcon className="w-8 h-8" />, title: "Component Architecture", desc: "Build scalable, reusable components" },
    { icon: <ArrowTrendingUpIcon className="w-8 h-8" />, title: "Best Practices", desc: "Learn industry-standard patterns" },
    { icon: <CodeBracketIcon className="w-8 h-8" />, title: "Clean Code", desc: "Write maintainable, efficient code" }
  ]

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-block mb-6 p-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <PlayCircleIcon className="w-6 h-6" />
            <span className="font-semibold">React Mastery Course</span>
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
          Elevate Your
          <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            React Skills
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10">
          Transform from React beginner to expert through hands-on projects, 
          modern patterns, and professional-grade implementations
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl group"
        >
          Launch Dashboard
          <ArrowTrendingUpIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Features Grid */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">
          Core Learning Path
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <div className="text-white">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Projects Section */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Interactive Projects
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Practice with real-world React implementations
            </p>
          </div>
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span>Live Examples</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {miniProjects.map((project, index) => (
            <Card
              key={index}
              title={project.title}
              description={project.description}
              className="border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 hover:shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                {project.icon}
                <div className="h-px flex-grow bg-gradient-to-r from-gray-200 to-transparent"></div>
              </div>
              {project.component}
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center p-8 rounded-2xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Ready to Master React?
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
          Join thousands of developers who've transformed their React skills with our comprehensive learning path
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/about"
            className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:shadow-lg transition-shadow"
          >
            Learn More
          </Link>
          <Link
            to="/dashboard"
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home