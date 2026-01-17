import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const DroneShowcase = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    // Drone transformations
    const scale = useTransform(scrollYProgress, [0, 0.4], [0.5, 1.2])
    const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])
    const rotate = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0, -5, 0])
    const yDrone = useTransform(scrollYProgress, [0, 1], [0, -50])

    // Callout 1: Precision
    const callout1Opacity = useTransform(scrollYProgress, [0.15, 0.25, 0.35], [0, 1, 0])
    const callout1X = useTransform(scrollYProgress, [0.15, 0.25, 0.35], [-50, 0, 50])

    // Callout 2: AI
    const callout2Opacity = useTransform(scrollYProgress, [0.45, 0.55, 0.65], [0, 1, 0])
    const callout2X = useTransform(scrollYProgress, [0.45, 0.55, 0.65], [50, 0, -50])

    // Callout 3: Vision
    const callout3Opacity = useTransform(scrollYProgress, [0.75, 0.85, 0.95], [0, 1, 0])
    const callout3Y = useTransform(scrollYProgress, [0.75, 0.85, 0.95], [50, 0, -50])

    return (
        <section ref={containerRef} className="relative h-[400vh] bg-slate-900 overflow-visible">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Background Glow */}
                <motion.div
                    style={{ opacity }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-agri-green/20 via-transparent to-transparent pointer-events-none"
                />

                {/* The Drone */}
                <motion.div
                    style={{
                        scale,
                        opacity,
                        rotate,
                        y: yDrone
                    }}
                    className="relative z-20 w-full max-w-4xl px-4"
                >
                    <img
                        src="/drone-showcase.png"
                        alt="Advanced Agriculture Drone"
                        className="w-full h-auto drop-shadow-[0_0_50px_rgba(34,197,94,0.3)]"
                    />
                </motion.div>

                {/* Callouts */}
                <div className="absolute inset-0 z-30 pointer-events-none">
                    {/* Feature 1 */}
                    <motion.div
                        style={{ opacity: callout1Opacity, x: callout1X }}
                        className="absolute left-[10%] top-[30%] max-w-xs"
                    >
                        <h3 className="text-agri-green text-3xl font-black uppercase tracking-tighter mb-2">Ultra Precision</h3>
                        <p className="text-slate-300 text-lg font-medium leading-tight">Millimeter-accurate spraying technology for maximum yield and zero waste.</p>
                    </motion.div>

                    {/* Feature 2 */}
                    <motion.div
                        style={{ opacity: callout2Opacity, x: callout2X }}
                        className="absolute right-[10%] top-[50%] text-right max-w-xs"
                    >
                        <h3 className="text-emerald-400 text-3xl font-black uppercase tracking-tighter mb-2">AI Guidance</h3>
                        <p className="text-slate-300 text-lg font-medium leading-tight">Autonomous pathfinding with real-time obstacle avoidance and terrain mapping.</p>
                    </motion.div>

                    {/* Feature 3 */}
                    <motion.div
                        style={{ opacity: callout3Opacity, y: callout3Y }}
                        className="absolute left-1/2 -translate-x-1/2 bottom-[20%] text-center max-w-md"
                    >
                        <h3 className="text-white text-3xl font-black uppercase tracking-tighter mb-2">4K Multispectral</h3>
                        <p className="text-slate-300 text-lg font-medium leading-tight">Identify crop stress and nutrient deficiencies before they're visible to the eye.</p>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                    <span className="text-agri-green text-xs font-bold uppercase tracking-widest mb-2">Scroll to explore</span>
                    <div className="w-px h-12 bg-gradient-to-b from-agri-green to-transparent" />
                </motion.div>
            </div>
        </section>
    )
}

export default DroneShowcase
