import { useState } from 'react';

const transformations = [
  {
    before: 'https://images.pexels.com/photos/1520760/pexels-photo-1520760.jpeg?auto=compress&cs=tinysrgb&w=600',
    after: 'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Hair Transformation',
  },
  {
    before: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=600',
    after: 'https://images.pexels.com/photos/1115128/pexels-photo-1115128.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Makeup Transformation',
  },
  {
    before: 'https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg?auto=compress&cs=tinysrgb&w=600',
    after: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Color Transformation',
  },
];

function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-2xl cursor-col-resize group">
      <div className="relative aspect-[4/3]" onMouseMove={handleMove}>
        <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />

        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
            <div className="flex gap-1">
              <div className="w-0.5 h-6 bg-gray-400"></div>
              <div className="w-0.5 h-6 bg-gray-400"></div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
          Before
        </div>
        <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
          After
        </div>
      </div>
      <div className="bg-white p-4 text-center">
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">
            Amazing Transformations
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Slide to see the incredible before and after results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {transformations.map((item, index) => (
            <div
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
                title={item.title}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
