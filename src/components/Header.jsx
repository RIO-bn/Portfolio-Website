import React from 'react'

const Header = () => {
  return (
    <header className='flex justify-between items-center py-4 px-4 lg:px-20'>
        <h1 className='text-3xl md:text-4xl lg:text-5xl font-light m-0'>My Portfolio

        </h1>

        <nav className='hidden md:flex items-center gap-12'>
            <a className='text-base tracking-wider transition-colors hover:text-gray-300 z-50' href="About me">About me</a>
            <a className='text-base tracking-wider transition-colors hover:text-gray-300 z-50' href="Projects">Projects</a>
            <a className='text-base tracking-wider transition-colors hover:text-gray-300 z-50' href="Contact me">Contact me</a>
        </nav>

        <button></button>


    </header>
  )
}

export default Header
