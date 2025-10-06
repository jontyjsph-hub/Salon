import { useState } from 'react';
import { Mail, Gift } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-amber-600 to-rose-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center text-white animate-fade-in-up">
          <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
            <Gift size={40} />
          </div>

          <h2 className="text-5xl font-bold mb-4">Get 20% Off Your First Visit!</h2>
          <p className="text-xl mb-8 text-white/90">
            Subscribe to our newsletter for exclusive offers, beauty tips, and early access to new services
          </p>

          {subscribed ? (
            <div className="bg-white text-amber-600 rounded-2xl p-8 animate-fade-in">
              <h3 className="text-2xl font-bold mb-2">Welcome to the Luxe Family!</h3>
              <p className="text-gray-700">Check your email for your exclusive 20% discount code.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition transform hover:scale-105 shadow-xl"
                >
                  Get My Discount
                </button>
              </div>
              <p className="text-white/80 text-sm mt-4">
                No spam, unsubscribe anytime. Your information is safe with us.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
