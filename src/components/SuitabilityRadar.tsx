import {
 Radar,
 RadarChart,
 PolarGrid,
 PolarAngleAxis,
 PolarRadiusAxis
} from "recharts"

export default function SuitabilityRadar({ score }: { score:number }) {

 const data = [
   { subject:"Soil", value: score*100 },
   { subject:"Climate", value: score*95 },
   { subject:"Humidity", value: score*90 },
   { subject:"Sunlight", value: score*85 },
   { subject:"Growth", value: score*100 }
 ]

 return (

 <RadarChart outerRadius={90} width={300} height={250} data={data}>

  <PolarGrid />
  <PolarAngleAxis dataKey="subject" />
  <PolarRadiusAxis />

  <Radar
   dataKey="value"
   stroke="#22c55e"
   fill="#22c55e"
   fillOpacity={0.5}
  />

 </RadarChart>

 )

}