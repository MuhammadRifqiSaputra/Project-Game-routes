import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from "react"

import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import Games from "./pages/Games"
import DetailGame from "./pages/DetailGame"
import Favorite from "./pages/Favorite"
import About from "./pages/About"
import NotFound from "./pages/NotFound"

function App() {

  const [favorites, setFavorites] = useState([])

  // ADD FAVORITE
  const addFavorite = (game) => {

    const alreadyFavorite = favorites.find(
      (item) => item.id === game.id
    )

    if (!alreadyFavorite) {
      setFavorites([...favorites, game])
    }
  }

  // REMOVE FAVORITE
  const removeFavorite = (id) => {

    const updatedFavorites = favorites.filter(
      (game) => game.id !== id
    )

    setFavorites(updatedFavorites)
  }

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/games"
          element={
            <Games
              addFavorite={addFavorite}
            />
          }
        />

        <Route
          path="/games/:id"
          element={<DetailGame />}
        />

        <Route
          path="/favorite"
          element={
            <Favorite
              favorites={favorites}
              removeFavorite={removeFavorite}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App