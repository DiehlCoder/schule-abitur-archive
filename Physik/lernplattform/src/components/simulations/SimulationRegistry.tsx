import React from 'react';
import { WaveEquationSim } from './WaveEquationSim';
import { SuperpositionSim } from './SuperpositionSim';
import { RefractionHuygensSim } from './RefractionHuygensSim';
import { GratingInterferenceSim } from './GratingInterferenceSim';
import { ThinFilmSim } from './ThinFilmSim';
import { PolarizationDipoleSim } from './PolarizationDipoleSim';

export const SimulationRenderer: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'wave-equation':
      return <WaveEquationSim />;
    case 'superposition':
      return <SuperpositionSim />;
    case 'refraction-huygens':
      return <RefractionHuygensSim />;
    case 'grating-interference':
      return <GratingInterferenceSim />;
    case 'thin-film':
      return <ThinFilmSim />;
    case 'polarization-dipole':
      return <PolarizationDipoleSim />;
    default:
      return null;
  }
};
