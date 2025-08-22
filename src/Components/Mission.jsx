import React from 'react'
import video from '../assets/mission.mp4'
import { MISSION } from '../constants'
import {motion} from "framer-motion"

const Mission = () => {
  return (
    <div className='container mx-auto mb-8 text-center'>
      <h2 className='text-3xl mb-8 lg:text-4xl tracking-tighter'>Our Mission</h2>
      <div className='relative flex items-center justify-center'>
                <motion.video 
                initial={{opacity:0}}
                whileInView={{opacity:1}}
                viewport={{once:true}}
                transition={{duration:1}}
                muted autoPlay loop playsInline src={video} className='w-full rounded-3xl'></motion.video>
            <motion.div
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            viewport={{once:true}}
            transition={{duration:0.5, delay:0.5}}
            className='w-full h-full absolute bg-black/40 rounded-3xl  flex items-center justify-center'>
                <motion.p 
                initial={{opacity:0, y:20}}
                whileInView={{opacity:1, y:0}}
                viewport={{once:true}}
                transition={{duration:1, delay:0.5}}
                className='relative max-w-lg  tracking-tighter lg:text-3xl '>{MISSION}</motion.p>
            </motion.div>
      </div>
    </div>
  )
}

export default Mission
