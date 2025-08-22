import about from "../assets/about.jpeg"
import { ABOUT } from "../constants"
import {motion} from "framer-motion"

const About = () => {
  return (
    <div className="container mx-auto mb-8 " id="about">
      <h2 className="mb-8 text-center text-3xl tracking-tighter lg:text-4xl">About Us!</h2>
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/2 p-4">
        <img src={about} className="rounded-3xl lg:rotate-3" alt="" />
        </div>
        <div className="w-full px-2 lg:w-1/2">
            <motion.h2 initial={{opacity:0, y:50}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.6, delay:0.2}}  className="text-4xl text-center lg:text-6xl tracking-tighter">{ABOUT.header}</motion.h2>
            <motion.div 
            initial={{opacity:0, y:50}}
            whileInView={{opacity:1, y:0}}
            viewport={{once:true}}
            transition={{duration:0.6, delay:0.4}}
            className="m-8 bg-rose-300 h-2 w-36 mt-1 lg:rotate-3"></motion.div>
            <motion.p
            initial={{opacity:0, y:50}}
            whileInView={{opacity:1, y:0}}
            viewport={{once:true}}
            transition={{duration:0.6, delay:0.6}}
            className="m-8 text-2xl leading-relaxed">{ABOUT.content}</motion.p>
        </div>
      </div>
    </div>
  )
}

export default About
