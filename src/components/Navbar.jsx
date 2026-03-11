import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {

  const [open,setOpen] = useState(false);

  return (

    <div className="bg-slate-900 text-white">

      <div className="flex justify-between items-center px-6 h-14">

        <Link to="/" className="font-bold text-xl">
          Rentilo
        </Link>

        <button
          className="text-2xl"
          onClick={()=>setOpen(!open)}
        >
          ☰
        </button>

      </div>

      {open && (

        <div className="flex flex-col gap-3 px-6 pb-4">

          <Link to="/">Home</Link>
          <Link to="/itinerari">Itinerari</Link>
          <Link to="/login">Login</Link>

        </div>

      )}

    </div>

  );

}

export default Navbar;