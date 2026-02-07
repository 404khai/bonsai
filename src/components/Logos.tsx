import { Hexagon, Circle, Square, Star } from 'lucide-react';

export default function Logos() {
  return (
    <section className="py-12 border-y border-gray-200 bg-white">
       <div className="flex flex-wrap justify-center md:justify-around items-center gap-8 md:gap-4 px-6 opacity-80 grayscale max-w-5xl mx-auto">
          <div className="flex items-center gap-2 font-bold text-lg"><Circle className="fill-current" size={20} /> sedgwick</div>
          <div className="flex items-center gap-2 font-bold text-lg"><Hexagon className="fill-current" size={20} /> reddit</div>
          <div className="flex items-center gap-2 font-bold text-lg"><Circle size={20} /> Calendly</div>
          <div className="flex items-center gap-2 font-bold text-lg"><Star className="fill-current" size={20} /> OMI</div>
          <div className="flex items-center gap-2 font-bold text-lg"><Square className="fill-current" size={20} /> Huckberry</div>
       </div>
    </section>
  )
}
