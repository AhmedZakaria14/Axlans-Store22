import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 w-full">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl mb-4 text-[#E8E4D8]">Contact Us</h1>
        <p className="text-[#A8A490] max-w-2xl mx-auto">
          Whether you have a question about our collections, need styling advice, or require assistance with an order, our dedicated team is here for you.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Contact Form */}
        <div className="w-full lg:w-1/2">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-widest text-[#E8E4D8] mb-2">Name</label>
                <input type="text" className="bg-[#1A1F0E] border border-[#3D4A25] px-4 py-3 text-[#E8E4D8] focus:outline-none focus:border-[#A8A490]" required />
              </div>
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-widest text-[#E8E4D8] mb-2">Email</label>
                <input type="email" className="bg-[#1A1F0E] border border-[#3D4A25] px-4 py-3 text-[#E8E4D8] focus:outline-none focus:border-[#A8A490]" required />
              </div>
            </div>
            
            <div className="flex flex-col">
              <label className="text-xs uppercase tracking-widest text-[#E8E4D8] mb-2">Subject</label>
              <input type="text" className="bg-[#1A1F0E] border border-[#3D4A25] px-4 py-3 text-[#E8E4D8] focus:outline-none focus:border-[#A8A490]" required />
            </div>

            <div className="flex flex-col">
              <label className="text-xs uppercase tracking-widest text-[#E8E4D8] mb-2">Message</label>
              <textarea rows={6} className="bg-[#1A1F0E] border border-[#3D4A25] px-4 py-3 text-[#E8E4D8] focus:outline-none focus:border-[#A8A490] resize-none" required></textarea>
            </div>

            <button type="button" className="w-full btn-primary py-4 hover:bg-white transition-colors">
              Send Message
            </button>
          </form>
        </div>

        {/* Store Info */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between">
          <div className="space-y-8 mb-12">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-[#A8A490] shrink-0 mt-1" />
              <div>
                <h3 className="text-[#E8E4D8] uppercase tracking-widest text-sm mb-2">Location</h3>
                <p className="text-[#A8A490] leading-relaxed">
                  Al Fayoum — Al Masalla — In front of Tabтaba Cafe & Wasaya Restaurant <br />
                  Fayoum, Egypt
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-[#A8A490] shrink-0 mt-1" />
              <div>
                <h3 className="text-[#E8E4D8] uppercase tracking-widest text-sm mb-2">WhatsApp / Phone</h3>
                <p className="text-[#A8A490] leading-relaxed">+20 100 000 0000</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-[#A8A490] shrink-0 mt-1" />
              <div>
                <h3 className="text-[#E8E4D8] uppercase tracking-widest text-sm mb-2">Email</h3>
                <p className="text-[#A8A490] leading-relaxed">support@axlans-store.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-[#A8A490] shrink-0 mt-1" />
              <div>
                <h3 className="text-[#E8E4D8] uppercase tracking-widest text-sm mb-2">Working Hours</h3>
                <p className="text-[#A8A490] leading-relaxed">
                  Saturday - Thursday: 10:00 AM - 10:00 PM<br/>
                  Friday: 2:00 PM - 11:00 PM
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#2B3418] w-full h-[300px] border border-[#3D4A25] flex items-center justify-center">
            {/* Google Maps Embed Placeholder */}
            <span className="text-[#A8A490] text-sm uppercase tracking-widest">Interactive Map Placeholder</span>
          </div>
        </div>
      </div>
    </div>
  );
}
