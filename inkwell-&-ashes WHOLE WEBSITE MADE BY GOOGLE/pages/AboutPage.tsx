
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AboutPage: React.FC = () => {
  const storyRef = useScrollAnimation<HTMLDivElement>();
  const missionRef = useScrollAnimation<HTMLDivElement>();

  return (
    <div className="bg-brand-charcoal text-brand-off-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-serif">Born from Ink and Imagination.</h1>
          <p className="mt-4 text-lg text-gray-400">Crafting tools for the deliberate and the inspired.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-24">
          <div ref={storyRef.ref} className={`order-2 md:order-1 transition-all duration-1000 ease-out ${storyRef.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-3xl font-serif text-brand-gold mb-4">Our Story</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Inkwell & Ashes was founded on a simple belief: the tools we use should be as inspiring as the ideas they help create. In a world of fleeting digital messages, we found a deep, resonant beauty in the permanence of ink on paper.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We blend vintage artistry with modern minimalism to craft stationery that is not just functional, but an experience. Each piece is a quiet rebellion against the disposable, an invitation to slow down and make your mark with intention and style. From the weight of a pen to the texture of a journal cover, every detail is considered, designed to delight the senses and honor the act of creation.
            </p>
          </div>
          <div className={`order-1 md:order-2 transition-opacity duration-1000 ${storyRef.isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <img src="https://picsum.photos/seed/founder/800/900" alt="Founder's desk" className="w-full h-auto object-cover"/>
          </div>
        </div>

        <div ref={missionRef.ref} className={`text-center transition-all duration-1000 ease-out ${missionRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-serif text-brand-gold mb-4">Our Mission</h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
            To create exceptionally crafted stationery that inspires creativity, encourages self-expression, and brings a sense of timeless elegance to the everyday. We are committed to quality, artistry, and the enduring power of the written word.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
