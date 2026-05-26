import { useParams } from "react-router-dom"
import games from "../data/games"

function DetailGame() {

  const { id } = useParams()

  const game = games.find((item) => item.id === Number(id))

  if (!game) {
    return <h1>Game Tidak Ditemukan</h1>
  }

  return (
    <div style={styles.container}>

      <img
        src={game.image}
        alt={game.title}
        style={styles.image}
      />

      <h1>{game.title}</h1>

      <h3>Genre: {game.genre}</h3>

      <p>{game.description}</p>

    </div>
  )
}

const styles = {
  container: {
    padding: "20px",
  },

  image: {
    width: "400px",
    borderRadius: "10px",
  },
}

export default DetailGame