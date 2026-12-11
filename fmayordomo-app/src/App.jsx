import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Portfolio from './components/Portfolio';

// /e se carga aparte, con sus propios estilos, para no sumar peso ni estilos al portfolio.
const LovePage = lazy(() => import('./components/LovePage'));

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route
        path="/e"
        element={
          <Suspense fallback={null}>
            <LovePage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
