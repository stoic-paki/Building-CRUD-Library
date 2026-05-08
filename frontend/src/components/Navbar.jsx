import React from 'react'

const Navbar = () => {
  return (
    <header className='sticky top-0 z-50 w-full border-b border-white/10 bg-gray-900/90 backdrop-blur-md shadow-lg'>
      <div className='container mx-auto flex items-center justify-between px-8 py-4'>
        
        {/* Logo */}
        <h1 className='text-2xl font-extrabold tracking-wide text-white'>
          My<span className='text-cyan-400'>App</span>
        </h1>

        {/* Nav Links */}
        <nav>
          <ul className='flex items-center gap-6'>
            {['Home', 'About', 'Contact'].map((item) => (
              <li key={item}>
                <a
                  href='#'
                  className='relative text-sm font-medium text-gray-300 transition duration-300 hover:text-white'
                >
                  {item}

                  {/* Hover underline effect */}
                  <span className='absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-400 transition-all duration-300 hover:w-full'></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Button */}
        <button className='rounded-xl bg-cyan-400 px-5 py-2 text-sm font-semibold text-gray-900 transition hover:scale-105 hover:bg-cyan-300'>
          Login
        </button>
      </div>
    </header>
  )
}

export default Navbar