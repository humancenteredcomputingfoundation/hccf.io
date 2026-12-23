import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MissionPage from './pages/MissionPage';
import WhatWeBuildPage from './pages/WhatWeBuildPage';
import AboutPage from './pages/AboutPage';
import GetInvolvedPage from './pages/GetInvolvedPage';
import SelfPage from './pages/SelfGtldPage';
import HumanCenteredGuidePage from './pages/HumanCenteredGuidePage';
import WaitlistPage from './pages/WaitlistPage';
import BlogPage from './pages/BlogPage';

const pages = {
  '/': HomePage,
  '/mission/': MissionPage,
  '/what-we-build/': WhatWeBuildPage,
  '/about/': AboutPage,
  '/blog/': BlogPage,
  '/get-involved/': GetInvolvedPage,
  '/self-gtld/': SelfPage,
  '/human-centered-computing/': HumanCenteredGuidePage,
  '/waitlist/': WaitlistPage,
};

export function renderStaticPage(path, initialPosts) {
  const Page = pages[path];
  if (!Page) return null;
  return renderToString(
    <StaticRouter location={path}>
      <div className="app-container">
        <Navbar />
        <main>{path === '/blog/' ? <BlogPage initialPosts={initialPosts} /> : <Page />}</main>
        <Footer />
      </div>
    </StaticRouter>
  );
}