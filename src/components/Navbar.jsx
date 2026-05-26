import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav style={styles.nav}>

      <h2 style={styles.logo}>🎮 Game Catalog</h2>

      <div style={styles.menu}>
        <Link to="/">Home</Link>
        <Link to="/games">Games</Link>
        <Link to="/favorite">Favorite</Link>
        <Link to="/about">About</Link>
      </div>

    </nav>
  )
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    backgroundColor: "#1e1e1e",
    borderBottom: "1px solid #333",
  },

  logo: {
    color: "#7c3aed",
  },

  menu: {
    display: "flex",
    gap: "25px",
    fontWeight: "bold",
  },
}

export default Navbar