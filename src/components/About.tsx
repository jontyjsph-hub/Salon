import { Award, Heart, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-rose-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <img
              src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Salon Team"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

          <div className="animate-fade-in-up">
            <h2 className="text-5xl font-bold mb-6 text-gray-900">
              Your Beauty, Our Passion
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              At <span className="font-semibold text-amber-600">Luxe Salon</span>, we believe beauty is confidence. With expert stylists, years of experience, and a touch of luxury, we bring out the best in you with personalized care.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <Award className="text-amber-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Expert Stylists</h3>
                  <p className="text-gray-600">
                    Certified professionals with years of training and experience
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <Heart className="text-amber-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Premium Products</h3>
                  <p className="text-gray-600">
                    Only the finest salon-grade products for lasting results
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <Users className="text-amber-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Personalized Care</h3>
                  <p className="text-gray-600">
                    Tailored treatments designed just for you
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
