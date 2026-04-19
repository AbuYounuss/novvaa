import React from 'react';

const Preloader = () => {
  return (
    <div id="agri-preloader">
      <div className="preloader-content">
        <img
          src="assets/img/leaf.png"
          alt="Farmer with vegetables"
          className="farmer-loader"
        />
        <h4>Loading Agriculture...</h4>
      </div>
    </div>
  );
};

export default Preloader;