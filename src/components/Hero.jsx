import { motion } from "framer-motion";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import myPhoto from "../assets/myphoto.jpg";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto">
      <div className="w-full flex justify-center mt-20">
        <img
          src={myPhoto}
          alt="My Profile"
          className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
        />
      </div>
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 pb-10`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#915EFF]">Roshan</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 mb-12 text-white-100`}>
            Bridging innovation with technology:{" "}
            <br className="sm:block hidden" />
            Full-stack apps and real-time solutions
          </p>
        </div>
      </div>

      {/* Spacer to push 3D animation down */}
      <div className="h-16"></div>

      {/* 3D Animation Section */}
      <ComputersCanvas />

      <div className="absolute xs:bottom-4 bottom-20 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
