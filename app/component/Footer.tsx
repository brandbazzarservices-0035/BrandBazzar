"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {

  return (

    <footer className="relative pt-24 pb-10 bg-black overflow-hidden border-t border-zinc-900">

      {/* BG GLOW */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-700/20 blur-[180px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-zinc-700/20 blur-[180px] rounded-full" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:70px_70px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 md:gap-10">

          {/* BRAND */}
          <div className="lg:col-span-2">

            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
              }}
            >

              {/* MINI TAG */}
              <div className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                border
                border-purple-500/20
                bg-purple-500/10
                text-purple-300
                text-xs
                tracking-[0.25em]
                uppercase
                mb-8
              ">
                ● Premium Digital Agency
              </div>

              <img
  src="/logo.svg"
  alt="BrandBazzar Logo"
  className="
  w-[220px]
  sm:w-[320px]
  md:w-[500px]
  h-auto
  object-contain
  block
  "
/>

              <p className="
                max-w-2xl
                mt-8
                text-zinc-400
                text-sm
                sm:text-lg
                md:text-xl
                leading-relaxed
              ">
                We create futuristic digital experiences,
                immersive branding systems and modern
                websites crafted for ambitious businesses.
              </p>

            </motion.div>

          </div>

          {/* SERVICES */}
          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              delay: 0.2,
              duration: 1,
            }}

          >

            <h3 className="
              text-white
              text-[22px]
              font-semibold
              mb-8
              tracking-[-1px]
            ">
              Services
            </h3>

            <div className="flex flex-col gap-5">

              {[
                "Brand Identity",
                "Web Design",
                "SEO Growth",
                "Social Media",
                "Motion Graphics",
              ].map((item, index) => (

                <Link
                  key={index}
                  href="/service"
                  className="
                    text-zinc-400
                    hover:text-purple-400
                    transition
                    duration-300
                    text-sm
                    sm:text-base
                  "
                >
                  {item}
                </Link>

              ))}

            </div>

          </motion.div>

          {/* LEGAL */}
          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              delay: 0.35,
              duration: 1,
            }}

          >

            <h3 className="
              text-white
              text-[22px]
              font-semibold
              mb-8
              tracking-[-1px]
            ">
              Legal
            </h3>

            <div className="flex flex-col gap-5">

              <Link
                href="/privacy-policy"
                className="
                text-zinc-400
                hover:text-purple-400
                transition
                duration-300
                text-sm
                sm:text-base
                "
              >
                Privacy Policy
              </Link>

              <Link
                href="/refund-policy"
                className="
                text-zinc-400
                hover:text-purple-400
                transition
                duration-300
                text-sm
                sm:text-base
                "
              >
                Refund Policy
              </Link>

              <Link
                href="/terms-condition"
                className="
                text-zinc-400
                hover:text-purple-400
                transition
                duration-300
                text-sm
                sm:text-base
                "
              >
                Terms & Conditions
              </Link>

            </div>

          </motion.div>

          {/* CONTACT */}
          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              delay: 0.5,
              duration: 1,
            }}

          >

            <h3 className="
              text-white
              text-[22px]
              font-semibold
              mb-8
              tracking-[-1px]
            ">
              Contact
            </h3>

            <div className="flex flex-col gap-5">

              <a
                href="#"
                className="
                text-zinc-400
                hover:text-purple-400
                transition
                duration-300
                text-sm
                sm:text-base
                "
              >
                brandbazzar.services@gmail.com
              </a>

              <a
                href="#"
                className="
                text-zinc-400
                hover:text-purple-400
                transition
                duration-300
                text-sm
                sm:text-base
                "
              >
                C - 821 Siddhivinayak Tower Makarba , Ahmedabad , India 
              </a>

              <a
                href="#"
                className="
                text-zinc-400
                hover:text-purple-400
                transition
                duration-300
                text-sm
                sm:text-base
                "
              >
                +91 9213657360
              </a>

            </div>

          </motion.div>

        </div>

        {/* SOCIALS */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.5,
            duration: 1,
          }}
          className="
            flex
            flex-wrap
            items-center
            justify-center
            gap-4
            md:gap-6
            mt-20
          "
        >

          {[
            "Instagram",
            "Facebook",
            "Twitter",
            "LinkedIn",
            "YouTube",
          ].map((social, index) => (

            <motion.a
              key={index}
              href="#"
              whileHover={{
                scale: 1.08,
                borderColor: "#A855F7",
              }}
              className="
                px-6
                md:px-8
                py-4
                rounded-full
                border
                border-zinc-800
                bg-white/[0.03]
                backdrop-blur-xl
                text-zinc-300
                text-sm
                sm:text-base
                transition
              "
            >
              {social}
            </motion.a>

          ))}

        </motion.div>

        {/* BOTTOM */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.7,
            duration: 1,
          }}
          className="
            border-t
            border-zinc-900
            mt-20
            pt-8
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-5
          "
        >

          <p className="
            text-zinc-500
            text-sm
            text-center
          ">
            © 2026 BrandBazzar. All rights reserved.
          </p>

          <div className="
            flex
            items-center
            gap-6
            text-zinc-500
            text-sm
          ">

            <Link
              href="/privacy-policy"
              className="hover:text-purple-400 transition"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-condition"
              className="hover:text-purple-400 transition"
            >
              Terms & Condition
            </Link>

          </div>

        </motion.div>

      </div>

    </footer>

  );

}