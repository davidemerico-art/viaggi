function Curiosita({titolo, testo}){

return(

<div className="p-8 max-w-3xl mx-auto">

<h1 className="text-3xl font-bold mb-6">
Curiosità su {titolo}
</h1>

<p className="text-lg text-gray-700 leading-relaxed">
{testo}
</p>

</div>

)

}

export default Curiosita

