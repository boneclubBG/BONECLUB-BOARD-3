import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from '@/components/Layout'
import BoardPage from '@/pages/BoardPage'

function pageNameFromPath(pathname) {
  const seg = (pathname || '/').split('/').filter(Boolean)[0];
  if (!seg) return 'Home';
  // Keep exact casing for Base44-style pages (e.g. /Play, /QuickMatch)
  // If your routes are lower-case, adjust this mapping.
  return seg;
}

export default function App() {
  const location = useLocation();
  const currentPageName = pageNameFromPath(location.pathname);

  return (
    <Routes>
      <Route
        path="*"
        element={
          <Layout currentPageName={currentPageName}>
            <BoardPage />
          </Layout>
        }
      />
    </Routes>
  );
}
