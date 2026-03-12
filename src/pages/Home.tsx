import { useState } from "react"
import type { PlantResult } from "../types/plant"

import Hero from "../components/hero/Hero"
import UploadBox from "../components/upload/UploadBox"
import ResultPanel from "../components/results/ResultPanel"
import Features from "../components/sections/Features"
import Science from "../components/sections/Science"
import Footer from "../components/layout/Footer"

export default function Home(){

const[result,setResult]=useState<PlantResult | null>(null)

const[loading,setLoading]=useState(false)

return(

<div>

{/* HERO */}

<Hero/>

{/* Upload + Result */}

<section className="section-padding">

<div className="container-main">

<UploadBox
setResult={setResult}
setLoading={setLoading}
/>

{loading && (

<p className="text-center mt-6 text-green-400">

AI Processing...

</p>

)}

<ResultPanel data={result}/>

</div>

</section>

{/* Sections */}

<Features/>

<Science/>

<Footer/>

</div>

)

}