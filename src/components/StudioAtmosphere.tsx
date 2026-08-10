// Ambient silver-studio layers shared across the page
import React from 'react';

const StudioAtmosphere: React.FC = () => {
  return (
    <div className="studio-atmosphere" aria-hidden="true">
      <div className="studio-atmosphere__orb studio-atmosphere__orb--a" />
      <div className="studio-atmosphere__orb studio-atmosphere__orb--b" />
      <div className="studio-atmosphere__sheen" />
      <div className="studio-atmosphere__noise" />
    </div>
  );
};

export default StudioAtmosphere;
