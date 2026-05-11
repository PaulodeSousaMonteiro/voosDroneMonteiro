import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="py-16 md:py-32 relative overflow-hidden bg-brand-950 dark:bg-black text-white">
      {/* Background overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/aerial-bg/1600/900')] bg-cover bg-center opacity-15 grayscale"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 dark:from-black via-brand-950/50 dark:via-black/80 to-transparent"></div>
      </div>

      {/* Animated background elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-brand-500/20 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-0 left-0 w-48 md:w-80 h-48 md:h-80 bg-brand-400/10 rounded-full blur-3xl -z-10"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
        >
          <h2 className="text-2xl md:text-6xl font-heading font-bold mb-6 md:mb-8 tracking-tight">
            Seu projeto merece o ponto de vista certo.
          </h2>
          <p className="text-base md:text-2xl text-gray-300 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
            Conta o que você precisa. A gente responde rápido e monta uma proposta personalizada pra você.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="https://wa.me/5511986503343?text=Ol%C3%A1!%20Vim%20pelo%20link%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20com%20drone."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-8 py-5 text-lg font-bold text-brand-950 bg-white rounded-xl hover:bg-gray-100 transition-all w-full sm:w-auto shadow-2xl shadow-white/10 group"
            >
              Falar no WhatsApp
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </motion.a>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0 sm:ml-6">
              <motion.a
                href="https://www.instagram.com/voosdrone.monteiro/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-white transition-colors underline underline-offset-4 decoration-gray-600 hover:decoration-white"
              >
                Instagram
              </motion.a>
              <span className="text-gray-600">•</span>
              <motion.a
                href="https://www.youtube.com/@Voosdrone.monteiro"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-white transition-colors underline underline-offset-4 decoration-gray-600 hover:decoration-white"
              >
                YouTube
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}