import "./style/reser.css";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./components/About";
import HomePage from "./components/HomePage";


function App() {
  return (
    // BrowserRouter - обертка, которая включает роутинг во всем приложении
    // Она использует HTML5 History API для управления URL
    <BrowserRouter>
      <div className="wrapper">
        {/* Routes - контейнер для всех маршрутов */}
        <Routes>
          {/* Route - отдельный маршрут */}
          {/* path="/" - URL главной страницы */}
          {/* element={<HomePage />} - какой компонент показывать */}
          <Route path="/" element={<HomePage />} />
          {/* path="/about" - URL страницы "О нас" */}
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
