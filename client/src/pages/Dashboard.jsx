import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import CreateSurvey from './CreateSurvey'

axios.defaults.baseURL = '' // let Vite dev server proxy to backend
axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`

export default function Dashboard(){
  const [surveys, setSurveys] = useState([])
  const nav = useNavigate()

  const load = async () => {
    try {
      const res = await axios.get('/api/surveys')
      setSurveys(res.data)
    } catch (err) { console.error(err); if (err.response?.status===401) nav('/') }
  }

  useEffect(()=>{ load() }, [])

  return (
    <div>
      <h2>Dashboard</h2>
      <CreateSurvey onCreated={load} />
      <ul>
        {surveys.map(s => (
          <li key={s._id}>{s.title} - <Link to={`/survey/${s._id}`}>Fill</Link> | <Link to={`/results/${s._id}`}>Results</Link></li>
        ))}
      </ul>
    </div>
  )
}
