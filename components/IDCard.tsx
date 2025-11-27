import React from 'react';

const IDCard: React.FC = () => {
  return (
    <div className="h-full w-full flex items-center justify-center bg-black/95 relative overflow-hidden border-r border-green-900/30">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 z-0 opacity-20" 
             style={{ 
               backgroundImage: 'linear-gradient(#15803d 1px, transparent 1px), linear-gradient(90deg, #15803d 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }}>
        </div>

      <div className="relative group perspective-1000 z-10">
        <div className="w-[300px] h-[450px] bg-neutral-900 rounded-xl border border-neutral-700 shadow-2xl relative transition-transform duration-500 transform group-hover:rotate-y-12 group-hover:rotate-x-12 overflow-hidden flex flex-col items-center pt-8">
            
            {/* Lanyard Hole */}
            <div className="w-16 h-2 bg-black absolute top-4 rounded-full mx-auto left-0 right-0 z-20"></div>
            <div className="w-4 h-4 bg-black rounded-full absolute top-8 left-1/2 -translate-x-1/2 z-20 border border-neutral-600"></div>

            {/* Lanyard Strap visual */}
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-4 h-48 bg-neutral-800 z-0">
                 <p className="text-[6px] text-white rotate-90 mt-24 tracking-widest opacity-50">ABDIRAHMAN</p>
            </div>

            {/* Header */}
            <div className="w-full px-6 flex justify-between items-center mt-8 mb-4">
                <div className="text-green-500 font-bold text-xl tracking-tighter">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                       <polyline points="16 18 22 12 16 6"></polyline>
                       <polyline points="8 6 2 12 8 18"></polyline>
                   </svg>
                </div>
                <div className="text-neutral-500 text-xs tracking-widest">DEV_ACCESS</div>
            </div>

            {/* Photo */}
            <div className="w-48 h-56 bg-neutral-800 rounded mb-4 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500">
                <img 
                    src="https://picsum.photos/300/400" 
                    alt="Abdirahman" 
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Details */}
            <div className="text-center w-full px-4">
                <h2 className="text-2xl font-bold text-white mb-1">Abdirahman</h2>
                <p className="text-green-500 text-sm font-mono tracking-wider">COMPUTER SCIENCE</p>
                <div className="mt-4 w-full h-12 bg-white flex items-center justify-center p-1">
                     {/* Fake Barcode */}
                    <div className="w-full h-full flex justify-between items-end gap-[2px]">
                         {[...Array(30)].map((_, i) => (
                             <div key={i} className="bg-black h-full" style={{ width: Math.random() > 0.5 ? '4px' : '1px', height: Math.random() > 0.5 ? '100%' : '80%'}}></div>
                         ))}
                    </div>
                </div>
            </div>

            {/* Shine Effect */}
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
        </div>
        
        <p className="text-green-800 text-center mt-6 font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">[Interactive 3D Card]</p>
      </div>
    </div>
  );
};

export default IDCard;