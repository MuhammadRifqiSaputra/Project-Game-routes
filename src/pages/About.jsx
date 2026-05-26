function About() {
  return (
    <div style={styles.container}>

      <h1 style={styles.title}>
        About Website
      </h1>

      <p style={styles.text}>
        Game Catalog merupakan website frontend berbasis
        React JS yang dibuat untuk menampilkan berbagai
        informasi game populer secara modern dan interaktif.
      </p>

      <p style={styles.text}>
        Website ini menggunakan konsep Single Page
        Application (SPA) dengan implementasi React Router
        DOM untuk navigasi halaman serta state management
        menggunakan React Hooks.
      </p>

      <p style={styles.text}>
        Pada aplikasi ini pengguna dapat melihat daftar
        game populer, membuka detail game menggunakan
        dynamic routing, dan menambahkan game favorit
        ke halaman favorite.
      </p>

      <h2 style={styles.subtitle}>
        Fitur Website
      </h2>

      <ul style={styles.list}>
        <li>Menampilkan berbagai game populer</li>
        <li>Dynamic routing detail game</li>
        <li>State management favorite game</li>
        <li>Modern dark mode interface</li>
        <li>Responsive game card layout</li>
      </ul>

      <h2 style={styles.subtitle}>
        Teknologi yang Digunakan
      </h2>

      <ul style={styles.list}>
        <li>React JS</li>
        <li>React Router DOM</li>
        <li>JavaScript</li>
        <li>Vite</li>
        <li>CSS Styling</li>
      </ul>

      <p style={styles.footer}>
        © 2026 Game Catalog Project
      </p>

    </div>
  )
}

const styles = {
  container: {
    padding: "50px",
    maxWidth: "1000px",
    margin: "auto",
  },

  title: {
    marginBottom: "30px",
    color: "#7c3aed",
  },

  subtitle: {
    marginTop: "35px",
    marginBottom: "15px",
  },

  text: {
    lineHeight: "1.9",
    color: "#ccc",
    marginBottom: "20px",
    fontSize: "17px",
  },

  list: {
    lineHeight: "2",
    color: "#ccc",
    paddingLeft: "20px",
  },

  footer: {
    marginTop: "50px",
    color: "#777",
  },
}

export default About