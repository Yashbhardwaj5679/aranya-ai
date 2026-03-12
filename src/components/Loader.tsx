import { motion } from "framer-motion"

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black overflow-hidden z-50">

      <div className="absolute w-[500px] h-[120px] bg-purple-400/30 blur-3xl rounded-xl animate-pulse"></div>
      <div className="absolute w-[500px] h-[120px] bg-purple-400/20 blur-3xl rounded-xl translate-y-24 animate-pulse"></div>
      <div className="absolute w-[500px] h-[120px] bg-purple-400/20 blur-3xl rounded-xl -translate-y-24 animate-pulse"></div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold tracking-widest text-white"
      >
        ARANYA AI
      </motion.h1>

    </div>
  )
}