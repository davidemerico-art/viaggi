import { useState } from "react";

function Login(){

const [nome,setNome] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const submit=(e)=>{
e.preventDefault()
alert("Utente registrato!")
}

return(

<div
className="h-screen flex items-center justify-center bg-cover bg-center"
style={{
backgroundImage:"url(https://images.unsplash.com/photo-1501785888041-af3ef285b470)"
}}
>

<div className="bg-white/90 p-10 rounded-xl shadow-xl w-96">

<h2 className="text-3xl font-bold text-center mb-6">
Registrati a Rentilo
</h2>

<form onSubmit={submit} className="flex flex-col gap-4">

<input
placeholder="Nome"
className="border p-2 rounded"
onChange={(e)=>setNome(e.target.value)}
/>

<input
placeholder="Email"
className="border p-2 rounded"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="border p-2 rounded"
onChange={(e)=>setPassword(e.target.value)}
/>

<button className="bg-slate-900 text-white p-2 rounded hover:bg-slate-700">

Registrati

</button>

</form>

</div>

</div>

)

}

export default Login