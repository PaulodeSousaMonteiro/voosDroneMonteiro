import { motion } from 'framer-motion';
import { Video, Home, Sparkles, MapPin, Wrench } from 'lucide-react';

const services = [
  {
    title: 'Filmagem Cinematográfica',
    description: 'Vídeos aéreos com movimentos suaves e enquadramentos precisos. Perfeito para produções audiovisuais, clipes e documentários.',
    icon: Video,
  },
  {
    title: 'Imóveis & Construção',
    description: 'Fotos e vídeos que valorizam cada empreendimento. Mostre o entorno, o diferencial e o potencial real da propriedade.',
    icon: Home,
  },
  {
    title: 'Eventos & Casamentos',
    description: 'Registre os melhores momentos por um ângulo que ninguém esquece. Cerimônias e festas vistas do alto como nunca antes.',
    icon: Sparkles,
  },
  {
    title: 'Turismo & Destinos',
    description: 'Revele a beleza de cidades, praias e atrações. Conteúdo aéreo que encanta e converte.',
    icon: MapPin,
  },
  {
    title: 'Inspeção Técnica',
    description: 'Telhados, torres e estruturas de difícil acesso inspecionados com segurança e precisão.',
    icon: Wrench,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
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

export function Services() {
  return (
    <section id="servicos" className="py-16 md:py-32 bg-gray-50/50 dark:bg-surface-dark border-y border-gray-200/50 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-sm font-semibold text-brand-600 dark:text-brand-400 tracking-[0.2em] uppercase mb-3 md:mb-4">Nossos Serviços</h2>
          <h3 className="text-2xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white tracking-tight">
            O que podemos capturar para você
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className="group bg-white dark:bg-gray-900/50 p-6 md:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-900/30 dark:to-brand-800/20 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:from-brand-100 group-hover:to-brand-50 dark:group-hover:from-brand-900/50 dark:group-hover:to-brand-800/30 transition-all"
              >
                <service.icon className="w-6 h-6 md:w-7 md:h-7 text-brand-600 dark:text-brand-400" />
              </motion.div>
              <h4 className="text-lg md:text-xl font-heading font-bold text-gray-900 dark:text-white mb-2 md:mb-3">{service.title}</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}