import { Leaf } from "lucide-react"

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
      <div className="container-main flex items-center justify-between py-4">
        <div className="flex items-center gap-2 text-xl font-semibold">
          <Leaf className="text-green-400" />
          ARanya AI
        </div>

        <div className="flex gap-6 text-gray-300">
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
          <a href="#science" className="hover:text-white transition">
            Science
          </a>
        </div>
      </div>
    </nav>
  )
}