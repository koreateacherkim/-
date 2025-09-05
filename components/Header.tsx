
import React from 'react';
import { CubeIcon } from './icons/CubeIcon';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-6xl mx-auto text-center">
      <div className="flex items-center justify-center gap-4">
        <CubeIcon />
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-300">
          3D Figure Style Converter
        </h1>
      </div>
      <p className="mt-4 text-lg text-gray-400">
        Turn your photos into stunning 3D figures with the power of AI.
      </p>
    </header>
  );
};

export default Header;
