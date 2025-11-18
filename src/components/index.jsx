import { useState, useEffect } from "react";

const RickAndMort = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1); 
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const url = `https://rickandmortyapi.com/api/character?page=${page}`; //el endpoint tiene (.info.page) y desde ahi es que hago la paginacion

    //  endponits 

    //    "info": {
      //   "count": 826,
      //   "pages": 42,
      //   "next": "https://rickandmortyapi.com/api/character/?page=2",
      //   "prev": null

    const getData = async () => {
      try {
        const response = await fetch(url);
        const data = await response.json();

        setUsers(data.results);
        setTotalPages(data.info.pages);
      } catch (error) {
        console.log("Error al cargar API:", error);
      }
    };

    getData();
  }, [page]); // se ejecuta cada vez que la pagina cambie

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Personajes de Rick & Morty</h1>

      {users.length === 0 ? (
        <h3>Cargando...</h3>
      ) : (
        <>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center"
          }}>
            {users.map((c) => (
              <div key={c.id} style={{ width: "200px", textAlign: "center" }}>
                <img src={c.image} width={150} style={{ borderRadius: "10px" }} />
                <p style={{ fontWeight: "bold" }}>{c.name}</p>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "center",
            gap: "10px"
          }}>
            
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              style={{ padding: "8px 15px" }}
            >
               Anterior
            </button>

            <span style={{ margin: "0 10px" }}>
              Página {page} de {totalPages}
            </span>

            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages}
              style={{ padding: "8px 15px" }}
            >
              Siguiente 
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default RickAndMort;
