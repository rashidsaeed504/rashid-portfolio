import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const About = () => {
  // Safe window height check for SSR
  const [vh, setVh] = useState(
    typeof window !== "undefined" ? window.innerHeight : 800
  );

  useEffect(() => {
    const updateVh = () => setVh(window.innerHeight);
    updateVh(); // Set on mount
    window.addEventListener("resize", updateVh);
    return () => window.removeEventListener("resize", updateVh);
  }, []);

  const { scrollY } = useScroll();

  // Scroll mapping: 
  // As the user scrolls from 0 to 100vh (the Hero height), 
  // the text precisely fades in and slides up. We stagger the start/end points.

  // Section 1: Context Label
  const y1 = useTransform(scrollY, [0, vh * 0.4], [80, 0]);
  const opacity1 = useTransform(scrollY, [0, vh * 0.3], [0, 1]);

  // Section 2: Education
  const y2 = useTransform(scrollY, [vh * 0.1, vh * 0.5], [80, 0]);
  const opacity2 = useTransform(scrollY, [vh * 0.1, vh * 0.4], [0, 1]);

  // Section 3: Experience
  const y3 = useTransform(scrollY, [vh * 0.2, vh * 0.6], [80, 0]);
  const opacity3 = useTransform(scrollY, [vh * 0.2, vh * 0.5], [0, 1]);

  // Section 4: Focus
  const y4 = useTransform(scrollY, [vh * 0.3, vh * 0.7], [80, 0]);
  const opacity4 = useTransform(scrollY, [vh * 0.3, vh * 0.6], [0, 1]);

  return (
    <section className="min-h-screen w-full bg-white text-black font-sans px-4 sm:px-6 md:px-12 lg:px-16 py-12 md:py-16 overflow-x-hidden flex items-start md:items-center justify-center relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-8 lg:gap-x-12 w-full max-w-[1600px] mx-auto">

        {/* Left Column: Context Label */}
        <motion.div
          className="md:col-span-3 lg:col-span-3 pt-2 md:sticky md:top-24"
          style={{ y: y1, opacity: opacity1 }}
        >
          <h2 className="font-sans text-xs md:text-sm font-bold uppercase tracking-widest text-black/60">
            Background & Data
          </h2>
        </motion.div>

        {/* Right Column: The Data List */}
        <div className="md:col-span-9 lg:col-span-9 flex flex-col gap-8 md:gap-10 lg:gap-12 w-full">

          {/* 01. EDUCATION */}
          <motion.div style={{ y: y2, opacity: opacity2 }} className="flex flex-col gap-3">
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide opacity-100 mb-1">
              01. Education
            </h3>
            <div className="flex flex-col gap-4">
              <div>
                <p className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug md:leading-tight tracking-tight">
                  Govt. Awami Colony High School, Lahore.
                </p>
                <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-black/60 leading-snug md:leading-tight tracking-tight mt-1">
                  Matric - Computer Science (2020 – 2021)
                </p>
              </div>
              <div>
                <p className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug md:leading-tight tracking-tight">
                  Govt. College of Science, Lahore.
                </p>
                <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-black/60 leading-snug md:leading-tight tracking-tight mt-1">
                  FA - Simple (2024 – 2025)
                </p>
              </div>
            </div>
          </motion.div>

          {/* 02. EXPERIENCE */}
          <motion.div style={{ y: y3, opacity: opacity3 }} className="flex flex-col gap-3">
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide opacity-100 mb-1">
              02. Experience
            </h3>

            <div className="flex flex-col gap-6">
              {/* Job 1 */}
              <div>
                <p className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug md:leading-tight tracking-tight">
                  Al-Fatah 
                </p>
                <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-black/60 leading-snug md:leading-tight tracking-tight mt-1">
                  Ecommerce Cashier - Manage Ecommerce Orders & Foodpanda  (2025 – 2026)
                </p>
              </div>

              {/* Job 2 */}
              <div>
                <p className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug md:leading-tight tracking-tight">
                  Freelancing Agency 
                </p>
                <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-black/60 leading-snug md:leading-tight tracking-tight mt-1">
                  Shopify Developer - Manage Ecommerce Stores & Websites (2023 – 2024)
                </p>
              </div>
              {/* Job 3 */}
              <div>
                <p className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug md:leading-tight tracking-tight">
                  FTK Technologies  
                </p>
                <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-black/60 leading-snug md:leading-tight tracking-tight mt-1">
                  Social Media Manager & Customer Service Representative (2021 – 2022)
                </p>
              </div>
            </div>
          </motion.div>

          {/* 03. FOCUS */}
          <motion.div style={{ y: y4, opacity: opacity4 }} className="flex flex-col gap-3">
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide opacity-100 mb-1">
              03. Focus
            </h3>
            <ul className="flex flex-col gap-2">
              <li className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug md:leading-tight tracking-tight">
                Full Stack Web Development & Design
              </li>
              <li className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-snug md:leading-tight tracking-tight">
                Artificial Intelligence
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;