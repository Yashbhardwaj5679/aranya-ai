import axios from "axios"
import type { PlantResult } from "../types/plant"

/*
API base URL
Uses environment variable so it works on:
• Local machine
• Vercel deployment
*/

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000"
})

/*
Send image to backend
POST /predict
*/

export async function predictPlant(image: File): Promise<PlantResult> {

  const formData = new FormData()
  formData.append("file", image)

  const response = await API.post<PlantResult>(
    "/predict",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
  )

  return response.data
}