'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface KittyMascotProps {
  targetRef?: React.RefObject<HTMLElement>
  message?: string
  show: boolean
  onClose?: () => void
}

export default function KittyMascot({ targetRef, message, show, onClose }: KittyMascotProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [targetPosition, setTargetPosition] = useState<{ x: number; y: number } | null>(null)

  // Обновляем позицию котика, если есть цель
  useEffect(() => {
    if (targetRef?.current && show) {
      const rect = targetRef.current.getBoundingClientRect()
      setTargetPosition({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      })
    }
  }, [targetRef, show])

  // Анимация "дыхания" котика
  const breatheVariants = {
    idle: {
      scale: [1, 1.02, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  // Анимация появления
  const enterVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.5 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 200,
      },
    },
    exit: {
      opacity: 0,
      y: 50,
      scale: 0.5,
      transition: { duration: 0.3 },
    },
  }

  // Анимация указывающей лапки
  const pawVariants = {
    idle: { rotate: [0, 5, 0, -5, 0], transition: { duration: 2, repeat: Infinity } },
    pointing: { rotate: [0, 15, 0, -10, 0], transition: { duration: 0.8, repeat: Infinity } },
  }

  // Анимация хвоста
  const tailVariants = {
    idle: { rotate: [0, 10, -5, 10, 0], transition: { duration: 3, repeat: Infinity } },
    excited: { rotate: [0, 20, -10, 20, 0], transition: { duration: 0.5, repeat: Infinity } },
  }

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Пузырь с сообщением */}
          {message && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              className="fixed bottom-32 right-4 md:right-8 z-50"
            >
              <div className="bg-white rounded-2xl shadow-lg border-2 border-primary-400 px-4 py-3 relative">
                <p className="text-sm text-gray-700 font-medium">{message}</p>
                {/* Стрелочка к коту */}
                <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r-2 border-b-2 border-primary-400 rotate-45" />
              </div>
            </motion.div>
          )}

          {/* Котик */}
          <motion.div
            variants={enterVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed bottom-4 right-4 md:right-8 z-50 cursor-pointer"
            onClick={onClose}
          >
            <motion.div
              variants={breatheVariants}
              animate="idle"
              className="relative"
            >
              {/* Тело котика (SVG) */}
              <svg
                width="100"
                height="120"
                viewBox="0 0 100 120"
                className="drop-shadow-lg"
              >
                {/* Хвост */}
                <motion.path
                  d="M 75 80 Q 95 70 90 50 Q 88 40 82 45"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="8"
                  strokeLinecap="round"
                  variants={targetPosition ? tailVariants.excited : tailVariants.idle}
                  animate={targetPosition ? 'excited' : 'idle'}
                />

                {/* Левая лапка (указывающая) */}
                <motion.g
                  variants={pawVariants}
                  animate={targetPosition ? 'pointing' : 'idle'}
                  origin={[30, 70]}
                >
                  <ellipse cx="30" cy="75" rx="8" ry="10" fill="#f97316" />
                  <ellipse cx="30" cy="75" rx="5" ry="7" fill="#fdba74" />
                </motion.g>

                {/* Правая лапка */}
                <ellipse cx="70" cy="85" rx="8" ry="10" fill="#f97316" />
                <ellipse cx="70" cy="85" rx="5" ry="7" fill="#fdba74" />

                {/* Тело */}
                <ellipse cx="50" cy="75" rx="25" ry="30" fill="#f97316" />
                <ellipse cx="50" cy="78" rx="18" ry="22" fill="#fdba74" />

                {/* Полоски на теле */}
                <path d="M 40 65 Q 50 68 60 65" stroke="#ea580c" strokeWidth="2" fill="none" />
                <path d="M 38 75 Q 50 78 62 75" stroke="#ea580c" strokeWidth="2" fill="none" />
                <path d="M 42 85 Q 50 88 58 85" stroke="#ea580c" strokeWidth="2" fill="none" />

                {/* Голова */}
                <ellipse cx="50" cy="40" rx="28" ry="25" fill="#f97316" />

                {/* Уши */}
                <path d="M 28 25 L 20 5 L 42 20 Z" fill="#f97316" />
                <path d="M 72 25 L 80 5 L 58 20 Z" fill="#f97316" />
                <path d="M 28 25 L 22 12 L 38 22 Z" fill="#fdba74" />
                <path d="M 72 25 L 78 12 L 62 22 Z" fill="#fdba74" />

                {/* Полоски на лбу */}
                <path d="M 40 20 L 50 25 L 60 20" stroke="#ea580c" strokeWidth="2" fill="none" />
                <path d="M 42 15 L 50 18 L 58 15" stroke="#ea580c" strokeWidth="2" fill="none" />

                {/* Глаза */}
                <ellipse cx="40" cy="38" rx="6" ry="8" fill="white" />
                <ellipse cx="60" cy="38" rx="6" ry="8" fill="white" />
                <ellipse cx="40" cy="38" rx="3" ry="5" fill="#1f2937" />
                <ellipse cx="60" cy="38" rx="3" ry="5" fill="#1f2937" />
                <circle cx="41" cy="36" r="1.5" fill="white" />
                <circle cx="61" cy="36" r="1.5" fill="white" />

                {/* Нос */}
                <ellipse cx="50" cy="48" rx="4" ry="3" fill="#fb7185" />

                {/* Рот */}
                <path d="M 45 52 Q 50 56 55 52" stroke="#1f2937" strokeWidth="2" fill="none" />

                {/* Усы */}
                <line x1="20" y1="48" x2="35" y2="50" stroke="#1f2937" strokeWidth="1.5" />
                <line x1="20" y1="52" x2="35" y2="52" stroke="#1f2937" strokeWidth="1.5" />
                <line x1="20" y1="56" x2="35" y2="54" stroke="#1f2937" strokeWidth="1.5" />
                <line x1="80" y1="48" x2="65" y2="50" stroke="#1f2937" strokeWidth="1.5" />
                <line x1="80" y1="52" x2="65" y2="52" stroke="#1f2937" strokeWidth="1.5" />
                <line x1="80" y1="56" x2="65" y2="54" stroke="#1f2937" strokeWidth="1.5" />

                {/* Щёчки */}
                <ellipse cx="28" cy="48" rx="5" ry="3" fill="#fca5a5" opacity="0.6" />
                <ellipse cx="72" cy="48" rx="5" ry="3" fill="#fca5a5" opacity="0.6" />
              </svg>

              {/* Блик/звёздочки при наведении */}
              <motion.div
                className="absolute -top-4 -right-4"
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 1, rotate: 360 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-2xl">✨</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Линия указателя к цели */}
          {targetPosition && (
            <svg className="fixed inset-0 pointer-events-none z-40">
              <motion.line
                x1={position.x + 50}
                y1={position.y + 80}
                x2={targetPosition.x}
                y2={targetPosition.y - 30}
                stroke="#f97316"
                strokeWidth="3"
                strokeDasharray="5,5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="100"
                  to="0"
                  dur="1s"
                  repeatCount="indefinite"
                />
              </motion.line>
              {/* Стрелочка на конце линии */}
              <motion.polygon
                points={`${targetPosition.x},${targetPosition.y - 30} ${targetPosition.x - 8},${targetPosition.y - 45} ${targetPosition.x + 8},${targetPosition.y - 45}`}
                fill="#f97316"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            </svg>
          )}
        </>
      )}
    </AnimatePresence>
  )
}
