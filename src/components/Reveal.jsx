import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]
const once = { once: true, margin: '0px 0px -8% 0px' }

export default function Reveal({ className, delay = 0, children }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={once} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.div>
  )
}

/* A photo that settles into its frame as it enters. The frame needs a size from className. */
export function Frame({ className = '', delay = 0, children }) {
  return (
    <motion.div className={`overflow-hidden bg-coal ${className}`} initial="out" whileInView="in" viewport={once}>
      <motion.div
        className="h-full"
        variants={{ out: { opacity: 0, scale: 1.12 }, in: { opacity: 1, scale: 1 } }}
        transition={{ duration: 1.3, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
