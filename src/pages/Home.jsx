import games from "../data/games"

function Home() {
  return (
    <div style={styles.container}>

      <div style={styles.hero}>

        <h1 style={styles.title}>
          🎮 Welcome To Game Catalog
        </h1>

        <p style={styles.subtitle}>
          Website katalog game modern berbasis React JS
          yang menampilkan berbagai game populer lengkap
          dengan detail informasi, genre, dan fitur
          favorite game menggunakan state management.
        </p>

      </div>

      <h2 style={styles.sectionTitle}>
        Popular Games
      </h2>

      <div style={styles.grid}>
        {games.map((game) => (
          <div key={game.id} style={styles.card}>

            <img
              src={game.image}
              alt={game.title}
              style={styles.image}
            />

            <h3>{game.title}</h3>

            <p>{game.genre}</p>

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

  hero: {
    textAlign: "center",
    marginBottom: "50px",
  },

  title: {
    fontSize: "55px",
    color: "#7c3aed",
    marginBottom: "20px",
  },

  subtitle: {
    maxWidth: "900px",
    margin: "auto",
    color: "#ccc",
    lineHeight: "1.8",
    fontSize: "18px",
  },

  sectionTitle: {
    marginBottom: "30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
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
    marginBottom: "10px",
  },
}

export default Home