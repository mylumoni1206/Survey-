import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { io } from 'socket.io-client'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function Results(){
  const { id } = useParams()
  const [data, setData] = useState(null)

  const load = async ()=>{
    const res = await axios.get(`/api/surveys/${id}/results`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
    setData(res.data)
  }

  useEffect(()=>{ load(); const socket = io(); socket.on('new-response', payload=> { if (payload.surveyId === id) load() }); return ()=> socket.disconnect() }, [id])

  if(!data) return <div>Loading...</div>
  return (
    <div>
      <h2>Results (total {data.totalResponses})</h2>
      {data.stats.map((s,idx)=> (
        <div key={idx}>
          <h4>{s.question}</h4>
          {s.type==='multiple' ? (
            <Bar data={{ labels: s.options, datasets: [{ label: '# votes', data: s.counts, backgroundColor: 'rgba(75,192,192,0.6)' }] }} />
          ) : (
            <ul>{s.responses.map((r,i)=>(<li key={i}>{r}</li>))}</ul>
          )}
        </div>
      ))}
    </div>
  )
}
