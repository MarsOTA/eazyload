import React from 'react';

export const HeroScene: React.FC = () => {
  // Coordinates for a simplified Italy map projection including Islands
  const cities = [
    { id: 'milano', x: 75, y: 50, label: 'Milano' },
    { id: 'torino', x: 45, y: 60, label: 'Torino' },
    { id: 'venezia', x: 115, y: 55, label: 'Venezia' },
    { id: 'bologna', x: 95, y: 90, label: 'Bologna' },
    { id: 'firenze', x: 100, y: 120, label: 'Firenze' },
    { id: 'roma', x: 125, y: 170, label: 'Roma' },
    { id: 'olbia', x: 60, y: 180, label: 'Olbia' }, // Sardegna
    { id: 'napoli', x: 155, y: 210, label: 'Napoli' },
    { id: 'bari', x: 200, y: 190, label: 'Bari' },
    { id: 'catania', x: 165, y: 270, label: 'Catania' } // Sicilia
  ];

  // Routes connecting the cities (SVG paths)
  const routes = [
    { from: 'torino', to: 'milano', path: "M45,60 L75,50" },
    { from: 'milano', to: 'venezia', path: "M75,50 L115,55" },
    { from: 'milano', to: 'bologna', path: "M75,50 L95,90" },
    { from: 'venezia', to: 'bologna', path: "M115,55 L95,90" },
    { from: 'bologna', to: 'firenze', path: "M95,90 L100,120" },
    { from: 'firenze', to: 'roma', path: "M100,120 L125,170" },
    { from: 'roma', to: 'napoli', path: "M125,170 L155,210" },
    { from: 'napoli', to: 'bari', path: "M155,210 L200,190" },
    { from: 'roma', to: 'olbia', path: "M125,170 L60,180" }, // Tyrrhenian connection
    { from: 'napoli', to: 'catania', path: "M155,210 L165,270" } // Southern connection
  ];

  return (
    <div className="w-full h-[400px] flex items-center justify-center relative overflow-visible">
      
      <svg 
        viewBox="0 0 260 320" 
        className="w-full h-full max-w-[600px] drop-shadow-xl"
        style={{ overflow: 'visible' }}
      >
        {/* Draw Connection Lines */}
        {routes.map((route, i) => (
          <g key={`route-${i}`}>
            {/* Base Line - SOLID now (removed strokeDasharray) */}
            <path 
              d={route.path} 
              fill="none" 
              stroke="#cbd5e1" 
              strokeWidth="1.5"
              opacity="0.6"
            />
            {/* Animated Packet */}
            <circle r="3" fill="#fb8500">
               <animateMotion 
                 dur={`${2 + Math.random() * 2}s`} 
                 repeatCount="indefinite" 
                 path={route.path} 
                 keyPoints="0;1"
                 keyTimes="0;1"
                 calcMode="linear"
               />
            </circle>
          </g>
        ))}

        {/* Draw Cities (Pins) */}
        {cities.map((city) => (
          <g key={city.id} transform={`translate(${city.x}, ${city.y})`}>
            {/* Pulse Effect */}
            <circle r="8" fill="#ffc107" opacity="0.2">
               <animate 
                 attributeName="r" 
                 values="4;12;4" 
                 dur="2s" 
                 repeatCount="indefinite" 
               />
               <animate 
                 attributeName="opacity" 
                 values="0.5;0;0.5" 
                 dur="2s" 
                 repeatCount="indefinite" 
               />
            </circle>
            
            {/* Pin Point */}
            <circle r="3" fill="#0f4c5c" stroke="white" strokeWidth="1" />
            
            {/* Label */}
            <text 
              y="14" 
              textAnchor="middle" 
              fontSize="9" 
              fontFamily="sans-serif" 
              fontWeight="bold" 
              fill="#0f4c5c"
              className="uppercase tracking-tighter"
            >
              {city.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};