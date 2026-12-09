import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Header from "./Common/Header";
import Footer from "./Common/Footer";
import Animes from "./Pages/Animes";
import Animedetails from "./Pages/Animedetails";
import Categories from "./Pages/Categories";
import Animesbygenre from "./Pages/Animesbygenres";
import Searchresults from "./Pages/Searchresults";


function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animes" element={<Animes />} />
          <Route path="/animedetails/:id" element={<Animedetails />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/genre/:genreId" element={<Animesbygenre />} />
          <Route path="/search" element={<Searchresults />} />

        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
