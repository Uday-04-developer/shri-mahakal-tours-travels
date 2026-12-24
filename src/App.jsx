import { lazy, Suspense } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { INDEXABLE_PATHS } from './data/seo/paths';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import SeoRoutePage from './pages/SeoRoutePage';

const StaffApp = lazy(() => import('./staff/StaffApp'));
const seoRoutes = INDEXABLE_PATHS.filter((path) => path !== '/');

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <Routes>
        <Route
          path="/staff/*"
          element={
            <Suspense fallback={<p>Loading staff…</p>}>
              <StaffApp />
            </Suspense>
          }
        />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          {seoRoutes.map((path) => (
            <Route key={path} path={path} element={<SeoRoutePage />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
