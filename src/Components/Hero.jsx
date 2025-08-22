import logo from "../assets/logo.png"
import video from "../assets/hero.mp4"
import hero from "../assets/hero.jpeg"
import {motion} from "framer-motion"

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center h-screen">
      <div className="absolute h-full w-full -z-20  inset-0 overflow-hidden">
        <video autoPlay muted loop playsInline poster={logo} className="h-full w-full object-cover" src={video}></video>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-70% to to-black -z-10">
        <div className="relative z-20 flex flex-col justify-end h-screen pb-20 mx-40">
          <motion.img className="w-full p-4" initial={{opacity:0, y:50}} animate={{opacity:1, y:0}} transition={{duration:0.5}} src={logo} alt="" />
          <p className="text-white text-lg p-4 tracking-tighter">Paris</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
