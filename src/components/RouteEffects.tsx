import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';
import { setRouteMetadata } from '../services/metadata';

export default function RouteEffects() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    setRouteMetadata(pathname);
    window.scrollTo({top:0,left:0,behavior:'instant'});
  }, [pathname]);
  useEffect(() => { ReactGA.send({hitType:'pageview',page:pathname+search}); }, [pathname, search]);
  return null;
}
