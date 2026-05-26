function Favorite({ favorites, removeFavorite }) {

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>
        Favorite Games ⭐
      </h1>

      {favorites.length === 0 ? (
        <p>Belum ada favorite game</p>
      ) : (
        <div style={styles.grid}>

          {favorites.map((game) => (
            <div key={game.id} style={styles.card}>

              <img
                src={game.image}
                alt={game.title}
                style={styles.image}
              />

              <h2>{game.title}</h2>

              <p style={styles.genre}>
                {game.genre}
              </p>

              <p style={styles.description}>
                {game.description}
              </p>

              <button
                style={styles.button}
                onClick={() => removeFavorite(game.id)}
              >
                Remove Favorite
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

const styles = {
  container: {
    padding: "40px",
  },

  title: {
    marginBottom: "30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },

  card: {
    backgroundColor: "#1e1e1e",
    padding: "15px",
    borderRadius: "15px",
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

  button: {
    backgroundColor: "#dc2626",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
}

export default Favorite