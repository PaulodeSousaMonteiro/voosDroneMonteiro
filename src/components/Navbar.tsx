import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Serviços', href: '#servicos' },
    { name: 'Sobre', href: '#sobre' },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-200/50 dark:border-gray-800/50 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        <a href="#home" className="flex items-center space-x-3 rtl:space-x-reverse group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <img
              src={theme === 'dark' ? '/logo.png' : '/logo2.png'}
              alt="Voos Drone Monteiro"
              className="h-14 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
            />
          </motion.div>
          <span className="self-center text-xl font-heading font-semibold whitespace-nowrap dark:text-white tracking-tight">
            Voos Drone Monteiro
          </span>
        </a>

        <div className="flex md:order-2 space-x-3 md:space-x-4 rtl:space-x-reverse items-center">
          <motion.button
            onClick={toggleTheme}
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          <motion.a
            href="https://wa.me/5511986503343?text=Ol%C3%A1!%20Vim%20pelo%20link%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20com%20drone."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/50 font-medium rounded-lg text-sm px-4 py-2 md:px-5 md:py-2.5 text-center hidden sm:block transition-all shadow-lg shadow-brand-600/20"
          >
            Orçamento
          </motion.a>

          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            type="button"
            whileTap={{ scale: 0.9 }}
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-800 dark:focus:ring-gray-600"
            aria-controls="navbar-sticky"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full md:hidden overflow-hidden"
            >
              <ul className="flex flex-col p-4 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50/80 dark:bg-gray-900/80">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
                <li className="mt-2">
                  <a
                    href="https://wa.me/5511986503343?text=Ol%C3%A1!%20Vim%20pelo%20link%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20com%20drone."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-white bg-brand-600 hover:bg-brand-700 font-medium rounded-lg text-sm px-4 py-2 text-center transition-colors"
                  >
                    Orçamento
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-brand-600 md:p-0 md:dark:hover:text-brand-400 dark:text-white dark:hover:bg-gray-800 dark:hover:text-white md:dark:hover:bg-transparent transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}