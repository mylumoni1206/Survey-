import React, { useState } from 'react'
import axios from 'axios'

export default function CreateSurvey({ onCreated }){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions] = useState([{ text: '', type: 'multiple', options: ['',''] }])

  const addQuestion = ()=> setQuestions([...questions, { text:'', type:'multiple', options:['',''] }])
  const updateQ = (i, patch) => setQuestions(questions.map((q,idx)=> idx===i ? { ...q, ...patch } : q))
  const submit = async e => {
    e.preventDefault()
    await axios.post('/api/surveys', { title, description, questions })
    setTitle(''); setDescription(''); setQuestions([{ text:'', type:'multiple', options:['',''] }])
    onCreated()
  }

  return (
    <form onSubmit={submit}>
      <h3>Create Survey</h3>
      <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="description" value={description} onChange={e=>setDescription(e.target.value)} />
      {questions.map((q,i)=>(
        <div key={i}>
          <input placeholder="question" value={q.text} onChange={e=>updateQ(i,{text:e.target.value})} />
          <select value={q.type} onChange={e=>updateQ(i,{type:e.target.value})}>
            <option value="multiple">Multiple Choice</option>
            <option value="short">Short Answer</option>
          </select>
          {q.type==='multiple' && (
            <div>
              {q.options.map((opt,oi)=>(
                <input key={oi} placeholder={`option ${oi+1}`} value={opt} onChange={e=> updateQ(i,{ options: q.options.map((o,idx)=> idx===oi?e.target.value:o) })} />
              ))}
              <button type="button" onClick={()=> updateQ(i,{ options: [...q.options, ''] })}>Add Option</button>
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={addQuestion}>Add Question</button>
      <button>Create</button>
    </form>
  )
}
