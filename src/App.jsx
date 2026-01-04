import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { Generator } from './pages/Generator.jsx';
import { History } from './pages/History.jsx';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="h-screen bg-gray-50 dark:bg-gray-900 transition-colors flex flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Generator />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
