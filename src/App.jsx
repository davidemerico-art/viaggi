import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Itinerari from "./pages/Itinerari";

import ItinerarioMolise from "./itinerari/ItinerarioMolise";
import ItinerarioSicilia from "./itinerari/ItinerarioSicilia";
import ItinerarioSalento from "./itinerari/ItinerarioSalento";

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/itinerari" element={<Itinerari/>}/>

<Route path="/itinerari/molise" element={<ItinerarioMolise/>}/>
<Route path="/itinerari/sicilia" element={<ItinerarioSicilia/>}/>
<Route path="/itinerari/salento" element={<ItinerarioSalento/>}/>

</Routes>

</BrowserRouter>

)

}

export default App