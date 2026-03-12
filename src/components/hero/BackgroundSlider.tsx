import { useEffect, useState } from "react"

const images = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
  "/images/slide4.jpg",
  "/images/slide5.jpg",
  "/images/slide6.jpg",
  "/images/slide7.jpg",
  "/images/slide8.jpg",
  "/images/slide9.jpg",
  "/images/slide10.jpg"
]

export default function BackgroundSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 -z-10">
      <img
        src={images[index]}
        className="w-full h-full object-cover opacity-40 transition-all duration-1000"
      />
    </div>
  )
}