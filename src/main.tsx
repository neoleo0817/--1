import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import UserDetail from './pages/UserDetail';
import Instances from './pages/Instances';
import Images from './pages/Images';
import ImageEdit from './pages/ImageEdit';
import Models from './pages/Models';
import Finance from './pages/Finance';
import Resources from './pages/Resources';
import NodeDetail from './pages/NodeDetail';
import Settings from './pages/Settings';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="users/:id" element={<UserDetail />} />
          <Route path="instances" element={<Instances />} />
          <Route path="images" element={<Images />} />
          <Route path="images/new" element={<ImageEdit />} />
          <Route path="images/:id" element={<ImageEdit />} />
          <Route path="models" element={<Models />} />
          <Route path="finance" element={<Finance />} />
          <Route path="resources" element={<Resources />} />
          <Route path="resources/:id" element={<NodeDetail />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
