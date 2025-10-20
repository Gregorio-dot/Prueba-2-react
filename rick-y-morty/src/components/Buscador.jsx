function Buscador({ setFiltro }) {
    return (
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar personaje..."
          onChange={(e) => setFiltro(e.target.value)}
        />
      </div>
    );
  }
  
  export default Buscador;  