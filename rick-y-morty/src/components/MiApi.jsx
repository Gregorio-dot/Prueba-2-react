import { useState, useEffect } from "react";
import Buscador from "./Buscador";

function MiApi() {
  const [personajes, setPersonajes] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const obtenerTodosLosPersonajes = async () => {
      try {
        let allCharacters = [];
        let url = "https://rickandmortyapi.com/api/character";

        // Obtener todas las páginas
        while (url) {
          const res = await fetch(url);
          const data = await res.json();
          allCharacters = [...allCharacters, ...data.results];
          url = data.info.next; // si hay siguiente página, se actualiza la URL
        }

        // Ordenar alfabéticamente por nombre
        const ordenados = allCharacters.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        setPersonajes(ordenados);
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
      }
    };

    obtenerTodosLosPersonajes();
  }, []);

  // Filtrar por nombre, especie o estado
  const resultadosFiltrados = personajes.filter((p) =>
    p.name.toLowerCase().includes(filtro.toLowerCase()) ||
    p.species.toLowerCase().includes(filtro.toLowerCase()) ||
    p.status.toLowerCase().includes(filtro.toLowerCase())
  );

  if (loading) return <p className="text-center">Cargando personajes...</p>;

  return (
    <div className="text-center">
      <Buscador setFiltro={setFiltro} />
      {resultadosFiltrados.length === 0 ? (
        <p>No se encontraron personajes.</p>
      ) : (
        <div className="row mt-4">
          {resultadosFiltrados.map((p) => (
            <div key={p.id} className="col-md-3 col-sm-6 mb-3">
              <div className="card h-100">
                <img src={p.image} className="card-img-top" alt={p.name} />
                <div className="card-body">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text">
                    {p.species} — {p.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MiApi;
