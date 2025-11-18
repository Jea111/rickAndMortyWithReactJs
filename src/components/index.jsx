import { useState, useEffect } from "react";

const RickAndMort = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const url = "https://rickandmortyapi.com/api/character";

    const getData = async () => {
      try {
        const response = await fetch(url);
        const data = await response.json();

        setUsers(data.results);
      } catch (error) {
        console.log("Error al cargar API:", error);
      }
    };

    getData();
  }, []);

  return (
    <div>
      <h1>Personajes de Rick & Morty</h1>

      {users.length === 0 ? (
        <h3>Cargando...</h3>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {users.map((c) => (
            <div key={c.id} style={{ margin: 10 }}>
              <img src={c.image} alt={c.name} width={150} />
              <p style={{ fontWeight: "bold", margin: 0 }}>{c.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RickAndMort;
