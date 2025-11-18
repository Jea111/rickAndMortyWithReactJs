import { useEffect, useState } from "react";

const Capitulos = () => {
  const [caps, setCaps] = useState([]);

  useEffect(() => {
    const url = "https://rickandmortyapi.com/api/episode";

    const getEpisodes = async () => {
      const response = await fetch(url);
      const data = await response.json();
      setCaps(data.results);
    };

    getEpisodes();
  }, []);

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        background:"#f2f2f2",
        color:"#222",
        marginTop:"20px",
        marginBottom:"20px"
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Episodios de Rick & Morty
      </h1>

      {caps.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>Cargando...</h3>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center",
          }}
        >
          {caps.map((c) => (
            <div
              key={c.id}
              style={{
                width: "250px",
                padding: "15px",
                
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                transition: "transform 0.2s",
              }}
              
            >
              <h3 style={{ marginBottom: "5px", color: "#2c3e50" }}>
                {c.name}
              </h3>
              <strong style={{ display: "block", marginBottom: "5px" }}>
                {c.episode}
              </strong>
              <span style={{ fontSize: "14px", color: "#555" }}>
                {c.air_date}
              </span>
              <br />
              <p style={{color:"#222"}}>
                ID: 
                {c.id}
              </p>
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Capitulos;
