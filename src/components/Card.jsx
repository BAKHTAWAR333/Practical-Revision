import { forwardRef } from 'react'

const Card = forwardRef(({ title, description, children, className = '', ...props }, ref) => {
  return (
    <div 
      ref={ref}
      className={`bg-white dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 transition-all duration-300 hover:shadow-2xl ${className}`}
      {...props}
    >
      {title && (
        <div className="mb-4">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {title}
          </h3>
          {description && (
            <p className="text-gray-600 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  )
})

Card.displayName = 'Card'

export default Card