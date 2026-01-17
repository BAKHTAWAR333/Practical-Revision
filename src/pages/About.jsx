import Card from '../components/Card'

const About = () => {
  const concepts = [
    'Functional Components & Hooks',
    'React Router DOM',
    'Context API for State Management',
    'Reusable Component Architecture',
    'Responsive Design with Tailwind CSS',
    'Clean Code Practices'
  ]

  const techStack = [
    { name: 'ReactJS', color: 'bg-blue-100 text-blue-800' },
    { name: 'React Router', color: 'bg-red-100 text-red-800' },
    { name: 'Context API', color: 'bg-green-100 text-green-800' },
    { name: 'Tailwind CSS', color: 'bg-cyan-100 text-cyan-800' },
    { name: 'Vercel', color: 'bg-black text-white' },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">
        About This Project
      </h1>

      <Card className="mb-8">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          This project is designed to revise and strengthen core to advanced ReactJS concepts 
          through practical implementation. It follows modern React practices and clean 
          component-based architecture.
        </p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="📚 Concepts Covered">
          <ul className="space-y-3">
            {concepts.map((concept, index) => (
              <li key={index} className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                <span className="text-gray-700 dark:text-gray-300">{concept}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="🛠 Tech Stack">
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech, index) => (
              <span
                key={index}
                className={`px-3 py-1 rounded-full ${tech.color}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
          <div className="mt-6">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
              Project Structure
            </h4>
            <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded text-sm overflow-x-auto">
{`src/
├── components/
├── pages/
├── context/
├── App.jsx
└── main.jsx`}
            </pre>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default About