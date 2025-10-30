
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  
  const InputField: React.FC<{id: string, label: string, type?: string, required?: boolean}> = ({ id, label, type = 'text', required = false }) => (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={id}
        required={required}
        className="block w-full px-0 py-2 text-white bg-transparent border-0 border-b-2 border-gray-600 appearance-none focus:outline-none focus:ring-0 focus:border-brand-gold peer"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-brand-gold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
      >
        {label}
      </label>
    </div>
  );

  return (
    <div className="bg-brand-charcoal min-h-[80vh] flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-xl mx-auto text-center mb-12 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-off-white">Get In Touch</h1>
          <p className="mt-4 text-gray-400">
            Have a question, a comment, or a collaboration idea? We'd love to hear from you.
          </p>
        </div>

        {submitted ? (
          <div className="text-center p-8 border border-brand-gold animate-fadeIn">
            <h2 className="text-2xl font-serif text-brand-gold">Thank You</h2>
            <p className="text-gray-300 mt-2">Your message has been received. We'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-8 animate-fadeIn" style={{animationDelay: '200ms'}}>
            <InputField id="name" label="Your Name" required />
            <InputField id="email" label="Your Email" type="email" required />
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="block w-full px-0 py-2 text-white bg-transparent border-0 border-b-2 border-gray-600 appearance-none focus:outline-none focus:ring-0 focus:border-brand-gold peer"
                placeholder=" "
              ></textarea>
              <label
                htmlFor="message"
                className="absolute text-sm text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-brand-gold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                Your Message
              </label>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="px-10 py-3 border border-brand-gold text-brand-gold uppercase tracking-widest text-sm font-semibold hover:bg-brand-gold hover:text-brand-charcoal transition-colors duration-300"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactPage;
