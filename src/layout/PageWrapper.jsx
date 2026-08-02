import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { fadeInUp } from '../animations/motionVariants.js'

const PageWrapper = ({ children }) => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        className="page-transition px-4 py-6 md:px-6 md:py-8"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={fadeInUp}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  )
}

export default PageWrapper
