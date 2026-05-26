'use client'

import { motion } from 'framer-motion'

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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

  const skills = [
    { category: 'Software', items: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Adobe Photoshop'] },
    { category: 'Técnicas', items: ['Color Grading', 'Motion Graphics', 'VFX', 'Rotoscoping'] },
    { category: 'Especialidades', items: ['Reels Instagram', 'Vídeos Virais', 'Cinematic', 'Storytelling'] },
  ]

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8">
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
            Sobre Mim
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Conheça minha história e experiência na edição de vídeo profissional
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left - Text */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-white">
                Editor de Vídeo Criativo e Inovador
              </h3>
              <p className="text-white/70 leading-relaxed">
                Com mais de 5 anos de experiência em edição de vídeo profissional, criei conteúdo para
                marcas nacionais e internacionais, sempre buscando inovar e surpreender através da
                qualidade cinematográfica.
              </p>
              <p className="text-white/70 leading-relaxed">
                Sou apaixonado por transformar ideias criativas em vídeos que não apenas comunicam, mas
                que inspiram e engajam o público. Cada projeto é uma oportunidade de contar uma história
                única com técnica impecável e criatividade sem limites.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10">
              {[
                { number: '5+', label: 'Anos Exp.' },
                { number: '150+', label: 'Projetos' },
                { number: '10M+', label: 'Alcance' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-2xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-xs text-white/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Skills */}
          <motion.div variants={itemVariants} className="space-y-6">
            {skills.map((skillGroup) => (
              <div
                key={skillGroup.category}
                className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <h4 className="font-display text-lg font-bold text-white mb-4">
                  {skillGroup.category}
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {skillGroup.items.map((item) => (
                    <motion.div
                      key={item}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-400 to-blue-400" />
                      <span className="text-white/70 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
