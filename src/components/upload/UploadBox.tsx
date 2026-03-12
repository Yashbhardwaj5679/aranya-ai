import { useState, useRef } from "react"
import { UploadCloud } from "lucide-react"
import { predictPlant } from "../../services/api"
import type { PlantResult } from "../../types/plant"
import AIScanner from "../AIScanner"

interface Props {
  setResult: (data: PlantResult) => void
  setLoading: (value: boolean) => void
}

export default function UploadBox({ setResult, setLoading }: Props) {
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [scanning, setScanning] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return
    const file = e.target.files[0]
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  async function analyze() {
    if (!image) return

    setScanning(true)
    setLoading(true)

    const result = await predictPlant(image)

    setResult(result)

    setScanning(false)
    setLoading(false)
  }

  return (
    <div className="glass-card p-8 text-center max-w-xl mx-auto space-y-6">

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="hidden"
      />

      {/* Clickable Upload Area — shown when no image selected */}
      {!preview && (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-green-500/50 hover:border-green-400
                     rounded-xl p-10 cursor-pointer transition-all duration-300
                     hover:bg-green-500/5 flex flex-col items-center gap-3"
        >
          <UploadCloud className="text-green-400" size={48} />
          <p className="text-gray-300 font-medium">Click to upload a plant image</p>
          <p className="text-gray-500 text-sm">PNG, JPG, WEBP supported</p>
        </div>
      )}

      {/* Image Preview + AIScanner overlay */}
      {preview && (
        <div className="relative rounded-xl overflow-hidden">
          <img
            src={preview}
            className="w-full max-h-64 object-cover rounded-xl"
          />

          {scanning && <AIScanner />}

          {/* Change image button */}
          <button
            onClick={() => inputRef.current?.click()}
            className="absolute top-2 right-2 bg-black/60 hover:bg-black/80
                       text-white text-xs px-3 py-1 rounded-full transition"
          >
            Change
          </button>
        </div>
      )}

      {/* Analyze Button */}
      <button
        onClick={analyze}
        disabled={!image || scanning}
        className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50
                   disabled:cursor-not-allowed px-6 py-3 rounded-xl font-semibold
                   transition-all duration-300"
      >
        {scanning ? "Scanning..." : "Analyze Plant"}
      </button>

    </div>
  )
}
