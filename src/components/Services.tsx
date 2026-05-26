'use client'

import { motion } from 'framer-motion'

const SERVICES = [
  {
    icon: '🎬',
    title: 'Edição de Reels',
    description: 'Criação de reels virais para Instagram com transições criativas e efeitos incríveis',
    features: ['Transições suaves', 'Efeitos visuais', 'Sincronização de áudio', 'Cores cinéticas'],
  },
  {
    icon: '📸',
    title: 'Motion Graphics',
    description: 'Gráficos animados e texto dinâmico para destacar sua mensagem',
    features: ['Textos animados', 'Gráficos 2D/3D', 'Tipografia dinâmica', 'Efeitos especiais'],
  },
  {
    icon: '🎥',
    title: 'Vídeos Promocionais',
    description: 'Conteúdo promocional para redes sociais e marketing digital',
    features: ['Storytelling', 'Branding', 'Otimização para redes', 'Call-to-action'],
  },
  {
    icon: '🎞️',
    title: 'Color Grading',
    description: 'Tratamento cinematográfico de cores para dar estilo profissional',
    features: ['Correção de cores', 'Lookups customizados', 'Grading cinématico', 'Consistência'],
  },
  {
    icon: '🎙️',
    title: 'Audio Design',
    description: 'Edição de áudio profissional com efeitos e sincronização perfeita',
    features: ['Sincronização', 'Efeitos sonoros', 'Mixagem profissional', 'Normalização'],
  },
]

export const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Meus Serviços
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Ofereco uma ampla gama de serviços de edição de vídeo para atender suas necessidades criativas
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ translateY: -8 }}
              className={`group relative p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 lg:col-span-2 ${
                index === 3 ? 'lg:col-start-2' : ''
              }`}
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-blue-400 transition-all">
                {service.title}
              </h3>
              <p className="text-white/60 text-sm mb-4">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-pink-400 text-lg leading-none mt-0.5">+</span>
                    <span className="text-white/50 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Arrow */}
              <motion.div
                whileHover={{ x: 4 }}
                className="absolute bottom-4 right-4 text-white/30 group-hover:text-white/60 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
