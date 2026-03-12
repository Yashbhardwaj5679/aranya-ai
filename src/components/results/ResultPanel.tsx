import { motion } from "framer-motion"
import type { PlantResult } from "../../types/plant"
import Plant3DViewer from "../Plant3DViewer"
import SuitabilityRadar from "../SuitabilityRadar"

interface Props {
  data: PlantResult | null
}

export default function ResultPanel({ data }: Props) {

  if (!data) return null

  return (
    <motion.div
      className="mt-12 space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >

      {/* Plant Name Card */}
      <div className="glass-card p-6 text-center max-w-xl mx-auto">
        <p className="text-gray-400 mb-2">Detected Plant</p>
        <h2 className="text-3xl font-bold text-green-400 capitalize">
          {data.plant}
        </h2>
      </div>

      {/* 3D Viewer */}
      <Plant3DViewer />

      {/* Details Card */}
      <div className="glass-card p-6 max-w-2xl mx-auto space-y-5">

        {/* Confidence Bar */}
        <div>
          <p className="mb-1 text-gray-400">Confidence</p>
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div
              className="bg-green-500 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${data.confidence * 100}%` }}
            ></div>
          </div>
          <p className="text-right text-sm mt-1">
            {(data.confidence * 100).toFixed(2)}%
          </p>
        </div>

        {/* Suitability Score Bar */}
        <div>
          <p className="mb-1 text-gray-400">Suitability Score</p>
          <div className="w-full bg-gray-800 rounded-full h-3">
            <div
              className="bg-green-500 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${data.suitability_score * 100}%` }}
            ></div>
          </div>
          <p className="text-right text-sm mt-1">
            {(data.suitability_score * 100).toFixed(2)}%
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Recommended Strategy</h3>
          <p className="text-gray-300 capitalize">
            {data.recommended_strategy.replace("_", " ")}
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Description</h3>
          <p className="text-gray-300">{data.description}</p>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Benefit</h3>
          <p className="text-gray-300">{data.benefit}</p>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Explanation</h3>
          <p className="text-gray-300">{data.explanation}</p>
        </div>

      </div>

      {/* Radar Chart */}
      <SuitabilityRadar score={data.suitability_score} />

    </motion.div>
  )
}