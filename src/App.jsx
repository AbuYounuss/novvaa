import React from 'react';
import Preloader from './components/Preloader';
import BackToTop from './components/BackToTop';
import MouseCursor from './components/MouseCursor';
import Offcanvas from './components/Offcanvas';

const App = () => {
  return (
    <div>
      <Preloader />
      <BackToTop />
      <MouseCursor />
      <Offcanvas />
      <div id="root"></div>
    </div>
  );
};

export default App;