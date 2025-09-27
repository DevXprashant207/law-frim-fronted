import { Quote } from 'lucide-react';

function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-amber-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Quote className="h-10 w-10 text-white" />
          </div>
          
          <blockquote className="text-2xl lg:text-3xl font-serif italic text-gray-900 leading-relaxed mb-8">
            "Sterling & Associates provided exceptional legal representation during our corporate merger. 
            Their attention to detail, strategic thinking, and commitment to our success exceeded all expectations. 
            I wouldn't hesitate to recommend them to anyone seeking top-tier legal counsel."
          </blockquote>
          
          <div className="text-lg font-semibold text-gray-900">
            — Jennifer Park, CEO of TechVision Inc.
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;