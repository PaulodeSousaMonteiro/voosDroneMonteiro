import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="bg-surface-light dark:bg-surface-dark border-t border-gray-200/50 dark:border-gray-800/50 py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <img
                src={theme === 'dark' ? '/logo.png' : '/logo2.png'}
                alt="Voos Drone Monteiro"
                className="h-12 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              />
              <span className="text-xl font-heading font-bold text-gray-900 dark:text-white">
                Voos Drone Monteiro
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              Filmagem profissional com drone. Capturando momentos e perspectivas que fazem a diferença.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-6">
              Contato
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/5511986503343"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                >
                  <Phone size={18} className="mr-3" />
                  (11) 98650-3343
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@voosdrone.com"
                  className="flex items-center text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                >
                  <Mail size={18} className="mr-3" />
                  contato@voosdrone.com
                </a>
              </li>
              <li className="flex items-center text-gray-500 dark:text-gray-400">
                <MapPin size={18} className="mr-3" />
                São Paulo, SP
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-6">
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#servicos" className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5511986503343?text=Ol%C3%A1!%20Vim%20pelo%20link%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20com%20drone."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                >
                  Solicitar Orçamento
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-gray-200/50 dark:border-gray-800/50 pt-8 text-center"
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} Voos Drone Monteiro — Todos os direitos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}