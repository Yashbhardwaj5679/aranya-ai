import { motion } from "framer-motion"

export default function AIScanner() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-xl">

      {/* Green tint overlay */}
      <div className="absolute inset-0 bg-green-500/10 backdrop-blur-[1px]" />

      {/* Laser scan line */}
      <motion.div
        className="absolute left-0 w-full h-1 bg-green-400 shadow-[0_0_20px_#22c55e]"
        initial={{ top: "0%" }}
        animate={{ top: "100%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Corner brackets */}
      <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-green-400" />
      <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-green-400" />
      <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-green-400" />
      <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-green-400" />

      {/* Scanning label */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <span className="text-green-400 text-xs font-mono tracking-widest animate-pulse">
          SCANNING...
        </span>
      </div>

    </div>
  )
}