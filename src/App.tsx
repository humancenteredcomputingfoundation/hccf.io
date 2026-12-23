import { lazy, Suspense, type ComponentType } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RouteEffects from './components/RouteEffects';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const MissionPage = lazy(() => import('./pages/MissionPage'));
const WhatWeBuildPage = lazy(() => import('./pages/WhatWeBuildPage'));
const SelfGtldPage = lazy(() => import('./pages/SelfGtldPage'));
const WaitlistPage = lazy(() => import('./pages/WaitlistPage'));
const GetInvolvedPage = lazy(() => import('./pages/GetInvolvedPage'));
const HumanCenteredGuidePage = lazy(() => import('./pages/HumanCenteredGuidePage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const pages: Array<{ path: string; Component: ComponentType }> = [
  { path: '/', Component: HomePage },
  { path: '/about', Component: AboutPage },
  { path: '/about-us', Component: AboutPage },
  { path: '/mission', Component: MissionPage },
  { path: '/what-we-build', Component: WhatWeBuildPage },
  { path: '/self-gtld', Component: SelfGtldPage },
  { path: '/waitlist', Component: WaitlistPage },
  { path: '/get-involved', Component: GetInvolvedPage },
  { path: '/human-centered-computing', Component: HumanCenteredGuidePage },
  { path: '/blog', Component: BlogPage },
  { path: '/blog/:slug', Component: BlogPostPage },
  { path: '/:year/:month/:day/:slug', Component: BlogPostPage },
  { path: '*', Component: NotFoundPage },
];
function LoadingPage() {
  return <div style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center'}}><div className="blog-loading" role="status">Loading...</div></div>;
}
export default function App() {
  return <>
    <RouteEffects />
    <div className="app-container">
      <Navbar />
      <main>
        <Suspense fallback={<LoadingPage />}>
          <Routes>
            {pages.map(({path, Component}) => <Route key={path} path={path} element={<Component />} />)}
            <Route path="/self" element={<Navigate to="/self-gtld" replace />} />
            <Route path="/gtld-journey" element={<Navigate to="/self-gtld" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  </>;
}
