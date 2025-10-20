import React, {useState} from 'react'

export default function Tool(){
  const [input, setInput] = useState('')
  const [out, setOut] = useState('')

  function handleGenerate(){
    if(!input) return setOut('请输入描述...')
    setOut(`"${input}, cinematic, ultra-detailed, 4k"`)
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">示例工具：生成提示词</h2>
      <textarea
        className="w-full h-32 p-3 border rounded mb-3"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="在此输入你想要的描述..."
      />
      <div className="flex gap-2">
        <button className="bg-indigo-600 text-white px-4 py-2 rounded" onClick={handleGenerate}>生成</button>
        <button className="bg-gray-200 px-4 py-2 rounded" onClick={() => { setInput(''); setOut('') }}>清空</button>
      </div>
      <pre className="mt-4 whitespace-pre-wrap bg-gray-50 p-3 rounded">{out}</pre>
    </div>
  )
}
