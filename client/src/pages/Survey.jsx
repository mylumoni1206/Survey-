import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

export default function SurveyPage(){
  const { id } = useParams()
  const [survey, setSurvey] = useState(null)
  const [answers, setAnswers] = useState({})
  const nav = useNavigate()

  useEffect(()=>{ axios.get(`/api/surveys/${id}`).then(r=> setSurvey(r.data)).catch(()=>nav('/')) }, [id])

  const submit = async e => {
    e.preventDefault()
    const payload = { answers: Object.keys(answers).map(qid=> ({ questionId: qid, value: answers[qid] })) }
    await axios.post(`/api/surveys/${id}/responses`, payload)
    alert('Thanks for submitting!')
  }

  if(!survey) return <div>Loading...</div>
  return (
    <div>
      <h2>{survey.title}</h2>
      <p>{survey.description}</p>
      <form onSubmit={submit}>
        {survey.questions.map(q => (
          <div key={q._id}>
            <p>{q.text}</p>
            {q.type==='multiple' ? (
              q.options.map(opt=> (
                <label key={opt}><input type="radio" name={q._id} onChange={()=> setAnswers({...answers, [q._id]: opt})} />{opt}</label>
              ))
            ) : (
              <input onChange={e=> setAnswers({...answers, [q._id]: e.target.value})} />
            )}
          </div>
        ))}
        <button>Submit</button>
      </form>
    </div>
  )
}
