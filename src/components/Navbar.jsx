import React from 'react'
import logo from '../assets/ck.png'
import { FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa'

const Navbar = () => {
  return (
    <nav className='mb-20 flex items-center justify-between py-6'>
      <div className='flex flex-shrink-0 items-center'>
        <img className='mx-3 w-10 invert' src={logo}  width={50} height={50} alt="logo" />
      </div>

      <div className='m-8 flex items-center justify-center gap-4 text-2xl'>
        <a 
          href="https://www.linkedin.com/in/chaman-kadyan" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-blue-500 transition-colors"
        >
          <FaLinkedinIn />
        </a>

        <a 
          href="https://github.com/kadyanchaman" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-gray-700 transition-colors"
        >
          <FaGithub />
        </a>

    
        <a 
          href="https://www.instagram.com/a_aravchoudhary/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-pink-500 transition-colors"
        >
          <FaInstagram />
        </a>
      </div>
    </nav>
  )
}

export default Navbar
