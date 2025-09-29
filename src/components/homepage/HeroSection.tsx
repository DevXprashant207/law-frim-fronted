import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section className="relative bg-[#fdfaf7] py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <img
            src="https://images.pexels.com/photos/4427626/pexels-photo-4427626.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Lawyer in office"
            className="rounded-lg shadow-xl object-cover w-full h-[500px]"
          />
        </motion.div>

        {/* Right - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="lg:pl-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight"
          >
            Attorna Law Firm
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-lg text-gray-600 mb-6 leading-relaxed"
          >
            We are a leading law firm in financial &amp; business industry.
            With more than 20 years of experience.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700 transition-all duration-300 font-semibold text-sm shadow-md"
          >
            CONTACT NOW →
          </motion.button>
        </motion.div>
      </div>

      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2847/2847502.png"
          alt="Justice symbol"
          className="w-[700px]"
        />
      </div>
    </section>
  );
}

export default HeroSection;
