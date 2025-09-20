import React from 'react'
import { motion } from 'motion/react'

const Button = () => {
    return (
        <div className='h-screen w-full [perspective:1000px] [transform-style:preserve-3d] bg-zinc-700 flex items-center justify-center'
            style={{ backgroundImage: "radial-gradient(circle at center,rgba(0,0,0,0.1),rgba(0,0,0,0.05) 1px,transparent 50%)", backgroundSize: "10px 10px" }}>
            <motion.button
                whileHover={{
                    scale: 1.05,
                    rotateX: 25,
                    rotateY: 5,
                    boxShadow: "0 20px 30px rgba(0,0,0,0.2)"
                }}
                transition={{
                    duration: 0.3,
                }}
                style={{ translateZ: 100 }}
                className='group px-4 relative py-2 rounded-md bg-zinc-900 text-2xl text-neutral-400'>Subscribe
                <span className='absolute opacity-0 group-hover:opacity-100 transition duration-200 h-px inset-x-0 bottom-0 bg-gradient-to-r from-transparent via-cyan-200 to-transparent w-3/4 mx-auto'></span>
                <span className='absolute h-[4px] opacity-0  inset-x-0 bottom-px group-hover:opacity-100 transition duration-200 blur-md bg-gradient-to-r from-transparent via-cyan-200 to-transparent w-full'></span>
            </motion.button>

            {/* Card */}
        </div>
    )
}

export default Button