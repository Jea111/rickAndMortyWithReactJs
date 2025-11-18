import { useEffect, useState } from "react";

const Capitulos = () => {
  const [caps, setCaps] = useState([]);
  const [pages, setPages] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const url = `https://rickandmortyapi.com/api/episode?page=${pages}`;

    const getEpisodes = async () => {
      const response = await fetch(url);
      const data = await response.json();
      setCaps(data.results);
      setTotalPages(data.info.pages);
    };

    getEpisodes();
  }, [pages]);

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        background: "#e8eaed",
        color: "#222",
        marginTop: "30px",
        marginBottom: "30px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "32px",
          color: "#2c3e50",
        }}
      >
        Episodios de Rick & Morty
      </h1>

      {caps.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>Cargando...</h3>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "25px",
            justifyContent: "center",
          }}
        >
          {caps.map((c) => (
            <div
              key={c.id}
              style={{
                width: "260px",
                padding: "20px",
                borderRadius: "15px",
                background: "#fff",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.25s, box-shadow 0.25s",
                cursor: "pointer",
              }}
            >
              <h3
                style={{
                  marginBottom: "10px",
                  color: "#1d3557",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              >
                {c.name}
              </h3>

              <strong
                style={{
                  display: "block",
                  marginBottom: "8px",
                  color: "#457b9d",
                  fontSize: "16px",
                }}
              >
                {c.episode}
              </strong>

              <span
                style={{
                  fontSize: "14px",
                  color: "#555",
                  display: "block",
                  marginBottom: "10px",
                }}
              >
                Fecha: {c.air_date}
              </span>

              <p style={{ fontSize: "13px", color: "#333" }}>
                <strong>ID:</strong> {c.id}
              </p>
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <button
          onClick={() => setPages(pages - 1)}
          disabled={pages === 1}
          style={{ padding: "8px 15px" }}
        >
          Anterior
        </button>

        <span style={{ margin: "0 10px" }}>
          Página {pages} de {totalPages}
        </span>

        <button
          onClick={() => setPages(pages + 1)}
          disabled={pages === totalPages}
          style={{ padding: "8px 15px" }}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Capitulos;
