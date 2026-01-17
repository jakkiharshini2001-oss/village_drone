import { motion } from 'framer-motion'
import { useEffect } from 'react'

const SplashScreen = ({ onComplete }) => {
    useEffect(() => {
        // Trigger the reveal to start after 1.2s
        // This allows the animation to be visible but overlaps the page entrance
        const timer = setTimeout(onComplete, 1200)
        return () => clearTimeout(timer)
    }, [onComplete])

    return (
        <motion.div
            initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{
                opacity: 0,
                scale: 1.5,
                filter: "blur(40px)",
                transition: { duration: 0.7, ease: "circIn" }
            }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center border-none"
        >
            {/* Logo and Animated Text */}
            <div className="flex flex-col items-center gap-4 md:gap-6 px-4">
                {/* Logo Blink */}
                <motion.img
                    src="/logo.png"
                    alt="Agri Dhara Logo"
                    className="w-20 h-20 md:w-24 md:h-24 object-contain"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{
                        duration: 0.8,
                        repeat: 1,
                        ease: "easeInOut"
                    }}
                />

                {/* Staggered Text Reveal */}
                <div className="flex flex-wrap justify-center gap-1 md:gap-1.5 min-h-[2rem]">
                    {"AGRI DHARA".split("").map((char, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{
                                opacity: [0, 1, 0.5, 0],
                                x: [-10, 0, 0, 10]
                            }}
                            transition={{
                                duration: 1.2,
                                repeat: 1,
                                ease: "easeInOut",
                                delay: index * 0.04 // Left to right stagger
                            }}
                            className={`text-agri-green font-bold text-lg md:text-2xl tracking-[0.1em] md:tracking-[0.15em] uppercase pointer-events-none select-none ${char === " " ? "w-2 md:w-4" : ""}`}
                        >
                            {char}
                        </motion.span>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default SplashScreen
