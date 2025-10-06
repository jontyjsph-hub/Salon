import { Crown, Gift, Heart } from 'lucide-react';

const packages = [
  {
    icon: Crown,
    title: 'Bridal Package',
    description: 'Complete bridal transformation including trial makeup, hairstyling, draping, and pre-bridal treatments for your special day.',
    features: ['Bridal Makeup', 'Hair Styling', 'Draping Service', 'Pre-Bridal Facial', 'Manicure & Pedicure'],
    price: 'From $599',
    color: 'rose',
  },
  {
    icon: Gift,
    title: 'Festive Glow Package',
    description: 'Get ready for any celebration with our complete makeover package featuring makeup, hair, and skincare.',
    features: ['Party Makeup', 'Hair Styling', 'Facial Treatment', 'Nail Art', 'Eyebrow Shaping'],
    price: 'From $249',
    color: 'amber',
  },
  {
    icon: Heart,
    title: 'Couple Spa Experience',
    description: 'Relax and rejuvenate together with our exclusive couple spa package featuring massages and wellness treatments.',
    features: ['Full Body Massage', 'Aromatherapy', 'Facial Treatment', 'Foot Spa', 'Refreshments'],
    price: 'From $399',
    color: 'purple',
  },
];

export default function Packages() {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="packages" className="py-20 bg-gradient-to-br from-rose-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Special Packages</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Curated packages to give you the best value and results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`bg-${pkg.color}-100 w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                <pkg.icon className={`text-${pkg.color}-600`} size={32} />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-gray-900">{pkg.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{pkg.description}</p>

              <ul className="space-y-3 mb-6">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t pt-6">
                <p className="text-3xl font-bold text-amber-600 mb-4">{pkg.price}</p>
                <button
                  onClick={scrollToBooking}
                  className="w-full bg-gray-900 text-white py-3 rounded-full hover:bg-gray-800 transition font-medium"
                >
                  Book Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
