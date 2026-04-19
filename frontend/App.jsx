import React, { useState } from "react"
import axios from "axios"

function App() {

  const [message,setMessage] = useState("")
  const [chat,setChat] = useState([])
  const [mode,setMode] = useState("explain")
  const [loading,setLoading] = useState(false)

  const sendMessage = async () => {

    if(!message.trim()) return

    const userMessage = {role:"user",text:message}
    setChat(prev => [...prev,userMessage])
    setLoading(true)

    try{

      const res = await axios.post("http://localhost:8000/chat",{
        message: message,
        mode: mode
      })

      const aiMessage = {role:"ai",text:res.data.reply}

      setChat(prev => [...prev,aiMessage])

    }catch(err){

      setChat(prev => [...prev,{role:"ai",text:"Error contacting backend"}])

    }

    setMessage("")
    setLoading(false)

  }

  const handleKeyPress = (e) => {
    if(e.key === "Enter"){
      sendMessage()
    }
  }

  return (

    <div style={{padding:40,fontFamily:"Arial",maxWidth:700,margin:"auto"}}>

      <h1>StudyBuddy AI</h1>

      <select
        value={mode}
        onChange={(e)=>setMode(e.target.value)}
        style={{padding:8,borderRadius:8}}
      >
        <option value="explain">Explain</option>
        <option value="summarize">Summarize</option>
        <option value="quiz">Quiz</option>
      </select>

      <div style={{
        border:"1px solid #ddd",
        borderRadius:10,
        padding:20,
        height:400,
        overflowY:"auto",
        marginTop:20,
        marginBottom:20,
        background:"#fafafa"
      }}>

        {chat.map((m,i)=>(

          <div
            key={i}
            style={{
              background:m.role==="user" ? "#4CAF50" : "#eee",
              color:m.role==="user" ? "white" : "black",
              padding:10,
              borderRadius:10,
              marginBottom:10,
              maxWidth:"70%",
              marginLeft:m.role==="user" ? "auto" : "0"
            }}
          >
            {m.text}
          </div>

        ))}

        {loading && <div style={{background:"#eee",padding:10,borderRadius:10}}>AI is thinking...</div>}

      </div>

      <div style={{display:"flex",gap:10}}>

        <input
          style={{flex:1,padding:10,borderRadius:8,border:"1px solid #ccc"}}
          value={message}
          onChange={(e)=>setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask something..."
        />

        <button
          style={{
            padding:"10px 20px",
            borderRadius:8,
            border:"none",
            background:"#2196F3",
            color:"white",
            cursor:"pointer"
          }}
          onClick={sendMessage}
        >
          Send
        </button>

      </div>

    </div>

  )

}

export default App