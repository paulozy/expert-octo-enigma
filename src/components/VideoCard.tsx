'use client'

import { motion } from 'framer-motion'

interface VideoCardProps {
  id: string
  title: string
  description: string
  videoUrl: string
  thumbnail?: string
  tags: string[]
  isReel?: boolean
}

type EmbedInfo =
  | { kind: 'iframe'; src: string }
  | { kind: 'video'; src: string }

const getEmbedInfo = (url: string): EmbedInfo => {
  const instagram = url.match(/instagram\.com\/(p|reel|tv)\/([^/?]+)/)
  if (instagram) {
    return {
      kind: 'iframe',
      src: `https://www.instagram.com/${instagram[1]}/${instagram[2]}/embed`,
    }
  }

  const youtube = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([^&?/]+)/
  )
  if (youtube) {
    return { kind: 'iframe', src: `https://www.youtube.com/embed/${youtube[1]}` }
  }

  const vimeo = url.match(/vimeo\.com\/(\d+)/)
  if (vimeo) {
    return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}` }
  }

  return { kind: 'video', src: url }
}

export const VideoCard = ({
  title,
  description,
  videoUrl,
  thumbnail,
  tags,
  isReel = true,
}: Omit<VideoCardProps, 'id'>) => {
  const embed = getEmbedInfo(videoUrl)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
    >
      <div
        className={`relative overflow-hidden bg-black ${
          isReel ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {embed.kind === 'iframe' ? (
          <iframe
            src={embed.src}
            className="w-full h-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
            title={title}
          />
        ) : (
          <video
            src={embed.src}
            poster={thumbnail}
            controls
            playsInline
            className="w-full h-full object-cover"
          />
        )}

        {isReel && (
          <div className="absolute top-3 right-3 z-20 bg-gradient-to-r from-pink-500 to-red-500 px-3 py-1 rounded-full text-xs font-semibold pointer-events-none">
            REEL
          </div>
        )}
      </div>

      <div className="p-5 space-y-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-blue-400 transition-all">
            {title}
          </h3>
          <p className="text-sm text-white/60 line-clamp-2">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
