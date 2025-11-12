export default function CatCard({ cat, onFavorite }) {
  return (
    <div className="cat-card">
      <img src={cat.url} alt="Gatinho" />
      <button onClick={() => onFavorite(cat)}>Favoritar</button>
    </div>
  );
}