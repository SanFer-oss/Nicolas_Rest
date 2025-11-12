import { useEffect, useState } from "react";
import api from "../services/api";
import CatCard from "../components/CatCard";
import Loader from "../components/Loader";

export default function Home() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(false);

  // GET — busca gatos
  const buscarGatos = async () => {
    setLoading(true);
    try {
      const res = await api.get("/images/search?limit=5");
      setCats(res.data);
      console.log("GET OK:", res.data);
    } catch (err) {
      console.error("Erro ao buscar gatos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    buscarGatos();
  }, []);

  // POST — favoritar gato
  const favoritarGato = async (cat) => {
    try {
      const res = await api.post("/favourites", { image_id: cat.id });
      console.log("POST OK:", res.data);
      alert("Gato favoritado com sucesso!");
    } catch (err) {
      console.error("Erro ao favoritar:", err);
      alert("Erro ao favoritar gato");
    }
  };

  return (
    <div className="home-container">
      <h1>🐾 Galeria de Gatos</h1>
      {loading ? (
        <Loader />
      ) : (
        <div className="cats-grid">
          {cats.map((c) => (
            <CatCard key={c.id} cat={c} onFavorite={favoritarGato} />
          ))}
        </div>
      )}
      <button onClick={buscarGatos} className="refresh-btn">
        🔄 Buscar Novos
      </button>
    </div>
  );
}
