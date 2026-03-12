import { motion } from "framer-motion"
import BackgroundSlider from "./BackgroundSlider"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      <BackgroundSlider />

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-green-900/30 to-black"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8 }}
      />

      <div className="text-center relative z-10 px-6 max-w-2xl">
        <h1 className="text-6xl font-bold text-green-400 mb-6">
          ARanya AI
        </h1>

        <p className="text-gray-300 max-w-xl mx-auto">
          Region-aware medicinal plant intelligence powered by AI
        </p>
      </div>

    </section>
  )
}