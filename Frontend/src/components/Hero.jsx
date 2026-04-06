import { Palmtree, Mountain, Building, Castle, Waves } from 'lucide-react';

const categories = [
  { label: 'Apartments', icon: <Building size={24} /> },
  { label: 'Beachfront', icon: <Waves size={24} /> },
  { label: 'Mountains', icon: <Mountain size={24} /> },
  { label: 'Luxury', icon: <Castle size={24} /> },
  { label: 'Tropical', icon: <Palmtree size={24} /> },
];

const Hero = () => {
  return (
    <div className="bg-white border-b overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-10 py-4">
        {categories.map((cat) => (
          <div key={cat.label} className="flex flex-col items-center gap-2 text-gray-500 hover:text-blue-600 cursor-pointer pb-2 border-b-2 border-transparent hover:border-blue-600 transition-all min-w-[80px]">
            {cat.icon}
            <span className="text-xs font-medium">{cat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;