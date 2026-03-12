import { useEffect, useState } from "react"
import Loader from "./components/Loader"
import FloatingLeaves from "./components/FloatingLeaves"
import Navbar from "./components/layout/Navbar"
import Home from "./pages/Home"

export default function App() {

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (loading) return <Loader />

  return (
    <>
      <FloatingLeaves />
      <Navbar />
      <Home />
    </>
  )
}