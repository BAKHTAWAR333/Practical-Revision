import { 
  HeartIcon, 
  CodeBracketIcon,
  RocketLaunchIcon,
  ChatBubbleLeftRightIcon 
} from '@heroicons/react/24/outline'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { title: 'Documentation', href: 'https://reactjs.org' },
    { title: 'GitHub Repository', href: 'https://github.com/username/react-revision-assignment' },
    { title: 'Live Demo', href: 'https://your-project.vercel.app' },
    { title: 'Contact', href: 'mailto:contact@example.com' }
  ]

  const socialLinks = [
    { name: 'GitHub', icon: <CodeBracketIcon className="w-5 h-5" />, href: '#' },
    { name: 'Twitter', icon: <ChatBubbleLeftRightIcon className="w-5 h-5" />, href: '#' },
    { name: 'Vercel', icon: <RocketLaunchIcon className="w-5 h-5" />, href: '#' }
  ]

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">R</span>
              </div>
              <span className="text-xl font-bold">ReactPro</span>
            </div>
            <p className="text-gray-400">
              Mastering React through practical implementation and modern patterns.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Tailwind', 'Vercel', 'JavaScript', 'Git'].map((tech, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-white/10 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 text-gray-400 mb-4 md:mb-0">
              <HeartIcon className="w-5 h-5 text-red-500" />
              <span>Built with passion by</span>
              <span className="text-white font-semibold">Muhammad Bakhtawar Khan</span>
            </div>
            <div className="text-gray-400">
              <p>© {currentYear} ReactJS Revision Assignment. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer