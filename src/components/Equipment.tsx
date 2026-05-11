import { motion } from 'framer-motion';
import { Camera, Maximize, Zap, Crosshair } from 'lucide-react';

const features = [
  {
    text: 'Vídeos e fotos de 1080p até 4K e 60fps com estabilização avançada de imagem',
    icon: Camera
  },
  {
    text: 'Campo de visão ultra-wide para panorâmicas impressionantes',
    icon: Maximize
  },
  {
    text: 'Alta velocidade e manobrabilidade em qualquer terreno',
    icon: Zap
  },
  {
    text: 'Ideal para ambientes fechados, internos e espaços complexos',
    icon: Crosshair
  }
];

export function Equipment() {
  return (
    <section id="sobre" className="py-16 md:py-32 overflow-hidden relative bg-white dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm font-semibold text-brand-600 dark:text-brand-400 tracking-[0.2em] uppercase mb-3 md:mb-4 block"
            >
              Sobre o Equipamento
            </motion.span>
            <h3 className="text-2xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-5 md:mb-8 tracking-tight">
              Equipado com os melhores para voos panorâmicos e InDoor do mercado
            </h3>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 mb-6 md:mb-10 leading-relaxed">
              Com drones de alta performance, é possível capturar imagens em locais impossíveis para outros equipamentos — com estabilidade, agilidade e qualidade profissional em cada voo. Mais que um equipamento, é uma perspectiva. Cada projeto é planejado do início ao fim para entregar exatamente a imagem que você precisa.
            </p>

            <ul className="space-y-6">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-900/30 dark:to-brand-800/20 flex items-center justify-center mt-1"
                  >
                    <feature.icon className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                  </motion.div>
                  <p className="ml-5 text-gray-700 dark:text-gray-300 text-lg leading-relaxed group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    {feature.text}
                  </p>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            className="relative mt-10 lg:mt-0"
          >
            <div className="grid grid-cols-2 gap-3 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-3 md:space-y-6 pt-6 md:pt-16"
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-brand-500/10 aspect-[4/3]">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    src="https://picsum.photos/seed/drone1/800/600"
                    alt="Drone DJI em operação"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="space-y-3 md:space-y-6"
              >
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-brand-500/10 aspect-[4/3]">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    src="https://picsum.photos/seed/drone2/800/600"
                    alt="Vista aérea de drone"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
            {/* Decoration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -inset-6 bg-brand-100/50 dark:bg-brand-900/20 rounded-3xl -z-10 blur-3xl"
            ></motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}