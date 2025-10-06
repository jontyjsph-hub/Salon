import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">Get in Touch</h2>
          <p className="text-gray-600 text-lg">
            We'd love to hear from you. Book your slot or walk in for a consultation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-4 rounded-full">
                <MapPin className="text-amber-600" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
                <p className="text-gray-600">
                  123 Beauty Boulevard, Fashion District
                  <br />
                  New York, NY 10001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-4 rounded-full">
                <Phone className="text-amber-600" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                <p className="text-gray-600">
                  +1 (555) 123-4567
                  <br />
                  +1 (555) 987-6543
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-4 rounded-full">
                <Mail className="text-amber-600" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                <p className="text-gray-600">
                  info@luxesalon.com
                  <br />
                  bookings@luxesalon.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-4 rounded-full">
                <Clock className="text-amber-600" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Hours</h3>
                <p className="text-gray-600">
                  Monday - Saturday: 9:00 AM - 8:00 PM
                  <br />
                  Sunday: 10:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-4 rounded-full">
                <Instagram className="text-amber-600" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 hover:text-amber-700 font-medium"
                >
                  @luxesalon
                </a>
              </div>
            </div>
          </div>

          <div className="animate-fade-in-up">
            <div className="bg-gray-200 rounded-3xl overflow-hidden h-full min-h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185492346445!3d40.74117097138558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Salon Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
