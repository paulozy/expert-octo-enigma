'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { VideoCard } from './VideoCard'

// Dados de exemplo dos vídeos
const VIDEOS = [
  {
    id: '1',
    title: 'Insane Vayne Dodges',
    description: 'Edição rápida e dinâmica de jogadas incríveis',
    videoUrl: 'https://www.instagram.com/p/DVHpnIXkpTO/',
    thumbnail: '',
    tags: ['Reel', 'League of Legends', 'Edição Rápida'],
    isReel: true,
  },
  {
    id: '2',
    title: 'Fiora Montage',
    description: 'Plays de Fiora contra jogadores de alto nível, com edição cinética',
    videoUrl: 'https://www.instagram.com/reel/DYnH1siSx0a/',
    thumbnail: '',
    tags: ['Reel', 'Engraçado', 'League of Legends'],
    isReel: true,
  },
  {
    id: '3',
    title: 'O plot twist',
    description: 'Botando o mordekaiser pra dançar com plot twist e edição criativa',
    videoUrl: 'https://www.instagram.com/reel/DUoZy7mEqcy/',
    thumbnail: '',
    tags: ['Reel', 'Engraçado', 'League of Legends'],
    isReel: true,
  }
]

const CATEGORIES = [
  'Reels',
  // 'Tudo',
  // 'Vlogs',
  // 'Música', 
  // 'Marketing', 
  // 'Tutorial'
]

export const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('Reels')

  const filteredVideos = VIDEOS.filter((video) => {
    // if (selectedCategory === 'Tudo') return true
    if (selectedCategory === 'Reels') return video.isReel
    // if (selectedCategory === 'Vlogs') return video.tags.includes('Vlog')
    // if (selectedCategory === 'Música') return video.tags.includes('Música')
    // if (selectedCategory === 'Marketing') return video.tags.includes('Marketing')
    // if (selectedCategory === 'Tutorial') return video.tags.includes('Tutorial')
    return false
  })

  return (
    <section id="portfolio" className="relative py-20 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Meus Trabalhos
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Confira uma seleção dos meus melhores projetos de edição de vídeo
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATEGORIES.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all ${selectedCategory === category
                ? 'bg-gradient-to-r from-pink-500 to-blue-500 text-white shadow-lg shadow-pink-500/50'
                : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
              >
                <VideoCard {...video} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-lg border-2 border-white/30 text-white font-semibold hover:bg-white/10 hover:border-white/50 transition-all"
          >
            Ver Todos os Projetos
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
