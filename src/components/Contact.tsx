'use client'

import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'

const RECIPIENT_EMAIL = 'passareell.y@gmail.com'

const PROJECT_TYPE_LABELS: Record<string, string> = {
  reel: 'Reel Instagram',
  vlog: 'Vlog',
  music: 'Clipe Musical',
  commercial: 'Comercial',
  other: 'Outro',
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error'

export const Contact = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const autoReplyTemplateId = process.env.NEXT_PUBLIC_EMAILJS_AUTO_REPLY_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS env vars não configuradas (.env.local)')
      setStatus('error')
      return
    }

    setStatus('sending')

    const projectLabel = PROJECT_TYPE_LABELS[projectType] ?? 'Não especificado'
    const sharedParams = {
      from_name: name,
      from_email: email,
      reply_to: email,
      project_type: projectLabel,
      message,
    }

    try {
      const sends: Array<Promise<unknown>> = [
        emailjs.send(
          serviceId,
          templateId,
          { ...sharedParams, to_email: RECIPIENT_EMAIL },
          { publicKey }
        ),
      ]

      if (autoReplyTemplateId) {
        sends.push(
          emailjs.send(
            serviceId,
            autoReplyTemplateId,
            { ...sharedParams, to_email: email },
            { publicKey }
          )
        )
      }

      await Promise.all(sends)
      setStatus('success')
      setName('')
      setEmail('')
      setProjectType('')
      setMessage('')
    } catch (err) {
      console.error('Falha ao enviar via EmailJS:', err)
      setStatus('error')
    }
  }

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

  const socialLinks = [
    { icon: '📸', label: 'Instagram', href: 'https://www.instagram.com/luucck__/', color: 'from-pink-500 to-red-500' },
    { icon: '🎬', label: 'YouTube', href: 'https://www.youtube.com/@LuuccK', color: 'from-red-500 to-red-600' }
  ]

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 scroll-mt-20">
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
            Vamos Criar Juntos
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Tem um projeto em mente? Entre em contato comigo para discutir como posso ajudar
          </p>
        </motion.div>

        {/* Contact Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Nome</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Tipo de Projeto</label>
                <select
                  required
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition-all appearance-none cursor-pointer"
                >
                  <option value="" className="bg-dark-900">
                    Selecione um tipo
                  </option>
                  <option value="reel" className="bg-dark-900">
                    Reel Instagram
                  </option>
                  <option value="vlog" className="bg-dark-900">
                    Vlog
                  </option>
                  <option value="music" className="bg-dark-900">
                    Clipe Musical
                  </option>
                  <option value="commercial" className="bg-dark-900">
                    Comercial
                  </option>
                  <option value="other" className="bg-dark-900">
                    Outro
                  </option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Mensagem</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descreva seu projeto..."
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-pink-500/50 focus:bg-white/10 transition-all resize-none"
                />
              </div>
              <motion.button
                whileHover={status === 'sending' ? undefined : { scale: 1.02 }}
                whileTap={status === 'sending' ? undefined : { scale: 0.98 }}
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-blue-500 text-white font-semibold hover:shadow-2xl hover:shadow-pink-500/50 transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar Mensagem'}
              </motion.button>

              {status === 'success' && (
                <p className="text-sm text-green-400 text-center">
                  ✓ Mensagem enviada! Te respondo o quanto antes.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-400 text-center">
                  ✗ Não foi possível enviar. Tente novamente ou me chame no WhatsApp.
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Email */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300">
              <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="text-2xl">📧</span>
                Email
              </h3>
              <a
                href="mailto:passareell.y@gmail.com"
                className="text-pink-400 hover:text-pink-300 transition-colors"
              >
                passareell.y@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300">
              <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="text-2xl">📱</span>
                WhatsApp
              </h3>
              <a
                href="https://wa.me/551111948054176"
                className="text-pink-400 hover:text-pink-300 transition-colors"
              >
                +55 (11) 94805-4176
              </a>
            </div>

            {/* Location */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300">
              <h3 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="text-2xl">📍</span>
                Localização
              </h3>
              <p className="text-white/70">São Paulo, SP - Brasil</p>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-4">Me Siga</h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-lg bg-gradient-to-br ${social.color} text-white font-semibold text-center transition-all hover:shadow-lg`}
                  >
                    <span className="text-2xl mr-2">{social.icon}</span>
                    {social.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/10 pt-8 text-center"
        >
          <p className="text-white/60 text-sm">
            © 2026 luucck. Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-xs mt-2">
            Desenvolvido com ❤️ por <a href="https://github.com/paulozy" target="_blank" className="text-pink-400 hover:text-pink-300 transition-colors">Paulo</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
