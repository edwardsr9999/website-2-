'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, ExternalLink } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar?: string;
  trustpilotUrl: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Alex Thompson",
    role: "Day Trader",
    content: "TradersPool has completely transformed my trading strategy. The community insights and premium signals have helped me achieve consistent profits. Best investment I've made!",
    rating: 5,
    trustpilotUrl: "https://www.trustpilot.com/review/traderspool.com"
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Crypto Investor",
    content: "I was skeptical at first, but the quality of analysis and real-time alerts from TradersPool are incredible. My portfolio has grown 300% in just 6 months.",
    rating: 5,
    trustpilotUrl: "https://www.trustpilot.com/review/traderspool.com"
  },
  {
    id: 3,
    name: "Michael Rodriguez",
    role: "Swing Trader",
    content: "The educational content and live trading sessions are worth every penny. I've learned more here than from expensive courses elsewhere. Highly recommended!",
    rating: 5,
    trustpilotUrl: "https://www.trustpilot.com/review/traderspool.com"
  },
  {
    id: 4,
    name: "Emily Johnson",
    role: "Forex Trader",
    content: "Professional signals, amazing community, and excellent customer support. TradersPool helped me transition from losing money to becoming profitable consistently.",
    rating: 5,
    trustpilotUrl: "https://www.trustpilot.com/review/traderspool.com"
  },
  {
    id: 5,
    name: "David Park",
    role: "Options Trader",
    content: "The premium channels are packed with valuable insights. The coaches really know their stuff and the trading strategies actually work. Life-changing experience!",
    rating: 5,
    trustpilotUrl: "https://www.trustpilot.com/review/traderspool.com"
  }
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16 relative">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white dark:text-neutral-100 mb-4">
            What Our Traders Say
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-neutral-300 dark:text-neutral-200">
            Join thousands of successful traders in our community
          </p>
        </div>

        <div className="relative bg-white/5 dark:bg-neutral-800/50 backdrop-blur border border-white/10 dark:border-neutral-700 rounded-2xl p-8 transition-colors duration-300">
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 group z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5 text-white group-hover:text-blue-300" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 group z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5 text-white group-hover:text-blue-300" />
          </button>

          {/* Testimonial Content */}
          <div className="text-center max-w-2xl mx-auto">
            {/* Stars */}
            <div className="flex items-center justify-center gap-1 mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-lg md:text-xl text-white dark:text-neutral-100 mb-8 leading-relaxed font-medium">
              "{currentTestimonial.content}"
            </blockquote>

            {/* Author */}
            <div className="mb-6">
              <div className="font-semibold text-white dark:text-neutral-100 text-lg">
                {currentTestimonial.name}
              </div>
              <div className="text-neutral-300 dark:text-neutral-200 text-sm">
                {currentTestimonial.role}
              </div>
            </div>

            {/* Trustpilot Link */}
            <a
              href={currentTestimonial.trustpilotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
            >
              <img 
                src="https://cdn.trustpilot.net/brand-assets/4.1.0/logo-white.svg" 
                alt="Trustpilot" 
                className="h-4"
              />
              View on Trustpilot
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex 
                  ? 'bg-blue-500 w-8' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
