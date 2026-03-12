import { motion } from "framer-motion"

const leaves = Array.from({ length: 12 })

export default function FloatingLeaves() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">

      {leaves.map((_, i) => (

        <motion.div
          key={i}
          className="absolute text-green-400 text-2xl"
          initial={{
            y: -100,
            x: Math.random() * window.innerWidth,
            opacity: 0.5
          }}
          animate={{
            y: window.innerHeight + 100,
            x: Math.random() * window.innerWidth,
            rotate: 360
          }}
          transition={{
            duration: 12 + Math.random() * 10,
            repeat: Infinity
          }}
        >
          🌿
        </motion.div>

      ))}

    </div>
  )
}