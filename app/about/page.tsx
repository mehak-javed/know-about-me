'use client'

import { FaCode, FaLaptopCode, FaGraduationCap } from 'react-icons/fa'
import { motion } from 'framer-motion'
import {
  fadeInUp,
  fadeInDown,
  fadeIn,
  staggerContainer,
  cardHover,
  cardHoverSmall
} from '@/utils/animations'

export default function About() {
  return (
    <div className="w-full py-12 bg-white dark:bg-black">
      <motion.h1
        className="text-4xl font-bold mb-8 text-center text-[#ff001a]"
        {...fadeInDown}
      >
        About Me
      </motion.h1>

      {/* Bio Section */}
      <motion.section
        className="mb-16"
        {...fadeInUp}
      >
        <p className="text-lg text-secondary max-w-3xl mx-auto text-center">
          I&apos;m a frontend developer who transforms ideas into seamless digital experiences. With a passion for clean code and pixel-perfect design, I craft responsive websites and web applications that not only look stunning but perform flawlessly across all devices.
        </p>
        <p className="text-lg text-secondary max-w-3xl mx-auto text-center">
          My expertise spans modern JavaScript frameworks, responsive design, and user-centric development. I believe that great websites are born from the perfect blend of functionality, aesthetics, and performance. Whether it's building interactive user interfaces with React, creating smooth animations, or optimizing for peak performance, I'm dedicated to bringing digital visions to life.        </p>
        <p className="text-lg text-secondary max-w-3xl mx-auto text-center">
          When I'm not coding, you'll find me exploring the latest web technologies, contributing to open-source projects, and constantly learning to stay ahead in this ever-evolving field.        </p>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        className="mb-16"
        {...fadeIn}
        transition={{ delay: 0.2 }}
      >
        <motion.h2
          className="section-title text-[#ff001a]"
          {...fadeInUp}
        >
          Skills
        </motion.h2>
        <motion.div
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHover as any)}
          >
            <FaCode className="h-8 w-8 text-[#ff001a] mb-4" />
            <h3 className="text-xl font-semibold mb-2">Frontend</h3>
            <ul className="text-secondary space-y-2">
              <li>React / Next.js</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>HTML5 / CSS3</li>
              <li>Shadcn UI</li>
              <li>Framer Motion</li>
              <li>Daisy UI</li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHover as any)}
          >
            <FaLaptopCode className="h-8 w-8 text-[#ff001a] mb-4" />
            <h3 className="text-xl font-semibold mb-2">Backend</h3>
            <ul className="text-secondary space-y-2">
              <li>GraphQL</li>
              <li>Supabase</li>
              <li>MySQL</li>

            </ul>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHover as any)}
          >
            <FaGraduationCap className="h-8 w-8 text-[#ff001a] mb-4" />
            <h3 className="text-xl font-semibold mb-2">Tools & Others</h3>
            <ul className="text-secondary space-y-2">
              <li>Git / GitHub</li>
              <li>Netlify</li>
              <li>Vercel</li>
              <li>Figma</li>
            </ul>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        className="mb-16"
        {...fadeIn}
        transition={{ delay: 0.4 }}
      >
        <motion.h2
          className="section-title text-[#ff001a]"
          {...fadeInUp}
        >
          Experience
        </motion.h2>
        <motion.div
          className="max-w-3xl mx-auto space-y-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHoverSmall as any)}
          >
            <h3 className="text-xl font-semibold mb-2">Front End Developer</h3>
            <p className="text-[#bf5c66] mb-2">Mindioo, California, USA • August 2025  - Present</p>
            <ul className="text-secondary list-disc list-inside space-y-2">
              <li>API management (GET, POST, DELETE, UPDATE) using Postgres, Supabase </li>
              <li>I18n for multiple language support</li>
              <li>Using Typescript for error handling and to work with APIs safely.</li>
            </ul>
          </motion.div>
          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHoverSmall as any)}
          >
            <h3 className="text-xl font-semibold mb-2">Front End Developer</h3>
            <p className="text-[#bf5c66] mb-2">Code Graphers • March - September 	</p>
            <ul className="text-secondary list-disc list-inside space-y-2">
              <li>Implemented TypeScript for type-safe development and error prevention
              </li>
              <li>Added multi-language support (I18n) for international accessibility
              </li>
              <li>Optimized performance with Next.js Image component, lazy loading, and code splitting
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHoverSmall as any)}
          >
            <h3 className="text-xl font-semibold mb-2">Front end Developer</h3>
            <p className="text-[#bf5c66] mb-2">Byteio Digital Solutions • Oct 2023 - March 2024	</p>
            <ul className="text-secondary list-disc list-inside space-y-2">
              <li>Developed and maintained RESTful APIs</li>
              <li>Built responsive user interfaces with modern JavaScript frameworks</li>
              <li>Optimized database queries improving performance by 40%</li>
            </ul>
          </motion.div>
          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHoverSmall as any)}
          >
            <h3 className="text-xl font-semibold mb-2">Front end Developer - Intern</h3>
            <p className="text-[#bf5c66] mb-2">Devify Solutions • April 2022 - April 2023	</p>
            <ul className="text-secondary list-disc list-inside space-y-2">
              <li>Worked in Reactjs, Nextjs  including functional components, hooks, and state management</li>
              <li>Worked with a focus on responsive web design using Tailwind CSS, Nextjs and TypeScript
              </li>
              <li>Proficient in responsive, mobile-first design using Nextjs and Tailwind CSS</li>
            </ul>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        {...fadeIn}
        transition={{ delay: 0.6 }}
      >
        <motion.h2
          className="section-title text-[#ff001a]"
          {...fadeInUp}
        >
          Education
        </motion.h2>
        <motion.div
          className="max-w-3xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md mb-5"
            variants={fadeInUp}
            {...(cardHoverSmall as any)}
          >
            <h3 className="text-xl font-semibold mb-2">Master's in Computer Science and Engineering</h3>
            <p className="text-[#bf5c66] mb-2">University of Messina, Italy • 2026</p>
            <p className="text-secondary">
            Expected to graduate in the year 2026. Specializing in advanced topics such as artificial intelligence Cybersecurity, machine learning, and software architecture.
            </p>
          </motion.div>
          <motion.div
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
            variants={fadeInUp}
            {...(cardHoverSmall as any)}
          >
            <h3 className="text-xl font-semibold mb-2">Bachelor of Science in Computer Science</h3>
            <p className="text-[#bf5c66] mb-2">University of Central Punjab, Pakistan • 2019 - 2022</p>
            <p className="text-secondary">
              Graduated with honors. Focused on software engineering and web development.
            </p>
          </motion.div>
        </motion.div>
      </motion.section>
    </div>
  )
} 