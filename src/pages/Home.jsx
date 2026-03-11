import { Link } from "react-router-dom";

function Home() {

  return (

    <div>

      <div
        className="h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1469474968028-56623f02e42e)"
        }}
      >

        <div className="text-center text-white bg-black/40 p-10 rounded-xl">

          <h1 className="text-5xl font-bold mb-4">
            Scopri l'Italia
          </h1>

          <p className="text-lg mb-6">
            Itinerari autentici per vivere luoghi incredibili
          </p>

          <Link
            to="/itinerari"
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
          >
            Scopri gli itinerari
          </Link>

        </div>

      </div>

    </div>

  );

}

export default Home;