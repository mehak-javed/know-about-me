"use client";
import Link from 'next/link'
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa'
import Image from 'next/image'
import { useTheme } from '../context/ThemeContext'

export default function Footer() {
 const { theme, toggleTheme } = useTheme();
  return (
    <footer className="bg-white dark:bg-dark border-t border-gray-200 dark:border-gray-800">
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="text-xl font-bold text-[#ff001a]">
              <Image src={theme === 'dark' ? '/bg-rm-logo.png' : '/black.png'} alt="Logo" width={90} height={90} />
            </Link>
            <p className="text-sm text-secondary mt-2">
              © {new Date().getFullYear()} Mehak. All rights reserved.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a
              href="https://github.com/mehak-javed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-[#bf5c66] transition-colors"
            >
              <FaGithub className="h-6 w-6" />
            </a>
            
            <a
              href="https://www.linkedin.com/in/mehak-javed-199b38285"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-[#bf5c66] transition-colors"
            >
              <FaLinkedin className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
} 