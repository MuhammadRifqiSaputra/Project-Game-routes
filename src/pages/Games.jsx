import games from "../data/games"
import { Link } from "react-router-dom"

function Games({ addFavorite }) {
  return (
    <div style={styles.container}>

      <h1 style={styles.title}>🎮 Games Collection</h1>

      <p style={styles.subtitle}>
        Berikut merupakan daftar game populer yang tersedia
        pada aplikasi katalog game berbasis React JS.
      </p>

      <div style={styles.grid}>
        {games.map((game) => (
          <div key={game.id} style={styles.card}>

            <img
              src={game.image}
              alt={game.title}
              style={styles.image}
            />

            <h2>{game.title}</h2>

            <h4 style={styles.genre}>
              {game.genre}
            </h4>

            <p style={styles.description}>
              {game.description}
            </p>

            <div style={styles.buttonGroup}>

              <Link to={`/games/${game.id}`}>
                <button style={styles.button}>
                  Detail
                </button>
              </Link>

              <button
                style={styles.button}
                onClick={() => addFavorite(game)}
              >
                Add Favorite
              </button>

            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: "40px",
  },

  title: {
    marginBottom: "10px",
  },

  subtitle: {
    color: "#ccc",
    marginBottom: "40px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
  },

  card: {
    backgroundColor: "#1e1e1e",
    padding: "15px",
    borderRadius: "15px",
    display: "flex",
    flexDirection: "column",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "15px",
  },

  genre: {
    color: "#7c3aed",
    marginBottom: "10px",
  },

  description: {
    color: "#ccc",
    lineHeight: "1.6",
    marginBottom: "20px",
  },

  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "auto",
  },

  button: {
    backgroundColor: "#7c3aed",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
}

export default Games