import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
    },
  },
};

export function Hero() {
  const { theme } = useTheme();

  return (
    <section id="home" className="pt-32 pb-16 md:pt-48 md:pb-32 relative overflow-hidden min-h-[90dvh] flex items-center">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        {/* Subtle logo watermark in background */}
        <div className="absolute bottom-8 right-8 opacity-[0.03] dark:opacity-[0.02] pointer-events-none">
          <img src={theme === 'dark' ? '/logo.png' : '/logo2.png'} alt="" className="w-48 h-auto max-w-[200px]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300 px-4 py-2 rounded-full text-sm font-medium mb-8"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400"
            />
            <span>Filmagem com Drones</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter text-gray-900 dark:text-white mb-6 md:mb-8 leading-[1.05]"
          >
            O mundo fica diferente{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-brand-400 to-brand-600">
              visto lá de cima.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-xl text-gray-600 dark:text-gray-300 mb-8 md:mb-12 max-w-2xl leading-relaxed"
          >
            Filmagens aéreas profissionais. Para eventos, imóveis, produções criativas e muito mais — entregamos perspectivas que ninguém mais consegue.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.a
              href="https://wa.me/5511986503343?text=Ol%C3%A1!%20Vim%20pelo%20link%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20com%20drone."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-brand-600 rounded-xl hover:bg-brand-700 transition-all w-full sm:w-auto shadow-xl shadow-brand-600/20 group"
            >
              Solicitar orçamento
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </motion.a>
            <motion.a
              href="#servicos"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-gray-900 dark:text-white bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all w-full sm:w-auto"
            >
              Conhecer serviços
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-gray-200/50 dark:border-gray-800 pt-10"
          >
            {[
              { label: 'Qualidade', value: '4K' },
              { label: 'Entrega', value: '24h' },
              { label: 'Satisfação', value: '100%' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="flex items-center text-brand-600 dark:text-brand-400 mb-2">
                  <CheckCircle2 size={24} className="mr-2" />
                  <span className="text-3xl md:text-4xl font-heading font-bold text-gray-900 dark:text-white">{stat.value}</span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#servicos"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
          >
            <ChevronDown size={32} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}