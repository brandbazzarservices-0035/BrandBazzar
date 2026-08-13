"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footer";

const services = [
  {
    title: "Brand Identity",
    description:
      "Luxury branding systems crafted for visionary startups and modern businesses.",
  },

  {
    title: "Web Design",
    description:
      "Premium futuristic websites with immersive UI/UX and modern interactions.",
  },

  {
    title: "Digital Marketing",
    description:
      "Strategic campaigns designed to scale brands and maximize online growth.",
  },

  {
    title: "UI/UX Experience",
    description:
      "Minimal, cinematic and high-converting digital experiences for users.",
  },

  {
    title: "Motion Graphics",
    description:
      "Luxury animations, cinematic visuals and premium brand storytelling.",
  },

  {
    title: "Social Media",
    description:
      "Creative content systems and growth-focused social media management.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-hidden relative">
      {/* NAVBAR */}
      <Navbar />

      {/* BG GLOW */}
      <div
        className="
      absolute
      top-[-120px]
      left-[-120px]
      md:top-[-200px]
      md:left-[-200px]
      w-[250px]
      h-[250px]
      md:w-[500px]
      md:h-[500px]
      bg-purple-600/20
      rounded-full
      blur-[100px]
      md:blur-[140px]
      "
      />

      <div
        className="
      absolute
      bottom-[-120px]
      right-[-120px]
      md:bottom-[-200px]
      md:right-[-200px]
      w-[250px]
      h-[250px]
      md:w-[500px]
      md:h-[500px]
      bg-zinc-700/20
      rounded-full
      blur-[100px]
      md:blur-[140px]
      "
      />

      {/* HERO */}
      <section
        className="
      relative
      z-10
      pt-32
      md:pt-40
      pb-16
      md:pb-24
      px-5
      md:px-6
      text-center
      "
      >
        <motion.p
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="
          uppercase
          tracking-[6px]
          md:tracking-[12px]
          text-purple-400
          text-[10px]
          md:text-sm
          mb-6
          md:mb-8
          "
        >
          Premium Solutions
        </motion.p>

        <motion.h1
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1.2,
          }}
          className="
          text-[48px]
          sm:text-[70px]
          md:text-[70px]
          font-bold
          leading-none
          tracking-[-3px]
          md:tracking-[-8px]
          "
        >
          Digital Services Designed
          <span className="text-zinc-700">
            <br />
            For Online Growth
          </span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
          }}
          className="
          max-w-3xl
          mx-auto
          text-zinc-400
          text-[15px]
          sm:text-[18px]
          md:text-xl
          mt-6
          md:mt-10
          leading-relaxed
          px-2
          "
        >
          We provide SEO optimization, social media marketing, website
          development, branding, performance marketing, paid ads, content
          creation, and digital growth strategies for ambitious businesses
          worldwide.
        </motion.p>
      </section>

      {/* SERVICES GRID */}
      <section
        className="
      relative
      z-10
      px-4
      md:px-6
      pb-20
      md:pb-32
      "
      >
        <div
          className="
        max-w-7xl
        mx-auto
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-5
        md:gap-8
        "
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                delay: index * 0.1,
              }}
              viewport={{
                once: true,
              }}
              className="
              group
              relative
              bg-white/5
              border
              border-white/10
              rounded-[24px]
              md:rounded-[35px]
              p-6
              sm:p-8
              md:p-10
              overflow-hidden
              hover:border-purple-500/30
              transition
              duration-500
              "
            >
              {/* HOVER GLOW */}
              <div
                className="
              absolute
              inset-0
              opacity-0
              group-hover:opacity-100
              transition
              duration-500
              bg-purple-600/5
              "
              />

              {/* NUMBER */}
              <div
                className="
              text-zinc-700
              text-4xl
              sm:text-5xl
              md:text-6xl
              font-bold
              mb-8
              md:mb-12
              "
              >
                0{index + 1}
              </div>

              {/* TITLE */}
              <h2
                className="
              text-[28px]
              sm:text-[34px]
              md:text-4xl
              font-bold
              leading-tight
              relative
              z-10
              "
              >
                {service.title}
              </h2>

              {/* DESC */}
              <p
                className="
              text-zinc-400
              text-[15px]
              sm:text-[17px]
              md:text-lg
              leading-relaxed
              mt-5
              md:mt-6
              relative
              z-10
              "
              >
                {service.description}
              </p>

              {/* BUTTON */}
              <button
                className="
              mt-8
              md:mt-10
              px-6
              md:px-8
              py-3
              md:py-4
              rounded-full
              border
              border-white/10
              hover:bg-purple-600
              transition
              relative
              z-10
              text-sm
              md:text-base
              "
              >
                Explore Service
              </button>
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= PROCESS SECTION ================= */}

      <section
        className="
relative
z-10
px-4
md:px-6
pb-24
md:pb-40
"
      >
        {/* TITLE */}
        <div
          className="
    max-w-7xl
    mx-auto
    mb-16
    md:mb-24
    "
        >
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
            className="
      uppercase
      tracking-[6px]
      md:tracking-[12px]
      text-purple-400
      text-[10px]
      md:text-sm
      mb-5
      md:mb-7
      "
          >
            Our Process
          </motion.p>

          <motion.h2
            initial={{
              opacity: 0,
              y: 50,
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
            className="
      text-[42px]
      sm:text-[65px]
      md:text-[70px]
      font-bold
      leading-none
      tracking-[-3px]
      md:tracking-[-6px]
      "
          >
            How We Build
            <span className="text-zinc-700"> Digital Growth</span>
          </motion.h2>
        </div>

        {/* PROCESS CARDS */}
        <div
          className="
    max-w-7xl
    mx-auto
    grid
    grid-cols-1
    md:grid-cols-2
    gap-5
    md:gap-7
    "
        >
          {[
            {
              number: "01",
              step: "Discovery",
              title: "Brand & Market Research",
              desc: "We analyze your brand, audience, competitors, and digital presence to create a strong foundation for long-term online growth.",
            },

            {
              number: "02",
              step: "Strategy",
              title: "Growth-Focused Digital Strategy",
              desc: "We create data-driven branding, SEO, content marketing, and performance strategies designed to increase visibility, engagement, and conversions.",
            },

            {
              number: "03",
              step: "Design",
              title: "Premium Design & User Experience",
              desc: "Modern website design, cinematic visuals, branding systems, and high-converting digital experiences crafted for today’s audience.",
            },

            {
              number: "04",
              step: "Launch",
              title: "Launch, Scale & Optimize",
              desc: "We test, optimize, and launch your digital campaigns, websites, and marketing systems to help your business grow faster online.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 80,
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
                delay: index * 0.1,
              }}
              className="
        relative
        overflow-hidden
        rounded-[28px]
        md:rounded-[36px]
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-xl
        p-7
        sm:p-8
        md:p-10
        group
        hover:border-purple-500/30
        transition
        duration-500
        min-h-[320px]
        flex
        flex-col
        justify-between
        "
            >
              {/* GLOW */}
              <div
                className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition
          duration-500
          bg-purple-600/5
          "
              />

              {/* NUMBER */}
              <div
                className="
          text-[60px]
          md:text-[85px]
          font-bold
          text-zinc-800
          leading-none
          mb-6
          relative
          z-10
          "
              >
                {item.number}
              </div>

              {/* CONTENT */}
              <div className="relative z-10">
                {/* STEP */}
                <p
                  className="
            uppercase
            tracking-[4px]
            text-purple-400
            text-[11px]
            mb-4
            "
                >
                  {item.step}
                </p>

                {/* TITLE */}
                <h3
                  className="
            text-[28px]
            md:text-[36px]
            font-bold
            leading-tight
            "
                >
                  {item.title}
                </h3>

                {/* DESC */}
                <p
                  className="
            mt-5
            text-zinc-400
            text-[15px]
            md:text-[17px]
            leading-relaxed
            "
                >
                  {item.desc}
                </p>
              </div>

              {/* LINE */}
              <div
                className="
          mt-10
          h-[1px]
          w-full
          bg-gradient-to-r
          from-purple-500/40
          to-transparent
          relative
          z-10
          "
              />
            </motion.div>
          ))}
        </div>
      </section>
      {/* ================= WHY CHOOSE US ================= */}

      <section
        className="
relative
z-10
px-4
md:px-6
pb-24
md:pb-40
overflow-hidden
"
      >
        {/* BG GLOW */}
        <div
          className="
  absolute
  top-[-150px]
  left-[-150px]
  w-[400px]
  h-[400px]
  bg-purple-700/10
  blur-[140px]
  rounded-full
  "
        />

        <div
          className="
  absolute
  bottom-[-150px]
  right-[-150px]
  w-[400px]
  h-[400px]
  bg-zinc-700/10
  blur-[140px]
  rounded-full
  "
        />

        {/* TITLE */}
        <div
          className="
    max-w-7xl
    mx-auto
    mb-16
    md:mb-24
    text-center
    relative
    z-10
    "
        >
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
            className="
      uppercase
      tracking-[6px]
      md:tracking-[12px]
      text-purple-400
      text-[10px]
      md:text-sm
      mb-5
      md:mb-7
      "
          >
            WHY BRANDS CHOOSE US
          </motion.p>

          <motion.h2
            initial={{
              opacity: 0,
              y: 50,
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
            className="
      text-[42px]
      sm:text-[65px]
      md:text-[78px]
      font-bold
      leading-[0.95]
      tracking-[-3px]
      md:tracking-[-6px]
      "
          >
            Premium Digital
            <br />
            <span
              className="
      bg-gradient-to-r
      from-white
      via-purple-300
      to-purple-500
      bg-clip-text
      text-transparent
      "
            >
              Experiences Built For Growth
            </span>
          </motion.h2>
        </div>

        {/* GRID */}
        <div
          className="
    max-w-7xl
    mx-auto
    grid
    grid-cols-1
    md:grid-cols-2
    gap-5
    md:gap-7
    relative
    z-10
    "
        >
          {[
            {
              title: "Modern UI/UX Systems",
              desc: "Premium website interfaces, cinematic visuals, and modern user experiences designed to increase engagement, trust, and conversions.",
            },

            {
              title: "Fast & Scalable Delivery",
              desc: "Efficient workflows, high-performance development, and fast project execution built for modern businesses and startups.",
            },

            {
              title: "Growth-Driven Strategies",
              desc: "SEO-focused marketing, branding, social media strategies, and performance campaigns designed for visibility and long-term growth.",
            },

            {
              title: "Creative Digital Strategy",
              desc: "We combine branding, content creation, motion design, and digital marketing to build impactful online experiences for modern brands.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 80,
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
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="
        relative
        overflow-hidden
        rounded-[32px]
        md:rounded-[40px]
        border
        border-white/10
        bg-gradient-to-b
        from-white/[0.05]
        to-white/[0.02]
        backdrop-blur-2xl
        p-7
        sm:p-8
        md:p-10
        group
        transition
        duration-500
        hover:border-purple-500/30
        hover:shadow-[0_0_50px_rgba(168,85,247,0.08)]
        "
            >
              {/* CARD GLOW */}
              <div
                className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition
          duration-500
          bg-purple-600/5
          "
              />

              {/* TOP LINE */}
              <div
                className="
          absolute
          top-0
          left-0
          h-[2px]
          w-full
          bg-gradient-to-r
          from-purple-500
          to-transparent
          opacity-70
          "
              />

              {/* ICON */}
              <div
                className="
          relative
          z-10
          w-[74px]
          h-[74px]
          rounded-[24px]
          border
          border-purple-500/20
          bg-purple-500/10
          flex
          items-center
          justify-center
          text-[28px]
          mb-10
          shadow-[0_0_40px_rgba(168,85,247,0.12)]
          group-hover:scale-110
          transition
          duration-500
          "
              >
                ✦
              </div>

              {/* SMALL LABEL */}
              <p
                className="
          uppercase
          tracking-[4px]
          text-purple-400
          text-[11px]
          mb-4
          relative
          z-10
          "
              >
                Brand Advantage
              </p>

              {/* TITLE */}
              <h3
                className="
          text-[28px]
          md:text-[38px]
          font-bold
          leading-[1.05]
          relative
          z-10
          "
              >
                {item.title}
              </h3>

              {/* DESC */}
              <p
                className="
          mt-6
          text-zinc-400
          text-[15px]
          md:text-[17px]
          leading-relaxed
          relative
          z-10
          max-w-xl
          "
              >
                {item.desc}
              </p>

              {/* BOTTOM LINE */}
              <div
                className="
          mt-10
          h-[1px]
          w-full
          bg-gradient-to-r
          from-purple-500/40
          to-transparent
          relative
          z-10
          "
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}

      {/* ================= BIG CTA SECTION ================= */}

      <section
        className="
relative
z-10
px-4
md:px-6
pb-24
md:pb-40
overflow-hidden
"
      >
        {/* GLOW */}
        <div
          className="
  absolute
  top-1/2
  left-1/2
  -translate-x-1/2
  -translate-y-1/2
  w-[500px]
  h-[500px]
  bg-purple-600/20
  rounded-full
  blur-[150px]
  "
        />

        <div
          className="
  max-w-7xl
  mx-auto
  text-center
  relative
  z-10
  "
        >
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
            }}
            className="
      uppercase
      tracking-[6px]
      md:tracking-[12px]
      text-purple-400
      text-[10px]
      md:text-sm
      mb-6
      "
          >
            START YOUR DIGITAL GROWTH
          </motion.p>

          <motion.h2
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1,
            }}
            className="
      text-[48px]
      sm:text-[70px]
      md:text-[80px]
      font-bold
      leading-none
      tracking-[-3px]
      md:tracking-[-8px]
      "
          >
            BUILD A BRAND
            <br />
            <span className="text-zinc-700">PEOPLE REMEMBER</span>
          </motion.h2>

          <motion.p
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
              delay: 0.3,
            }}
            className="
      max-w-3xl
      mx-auto
      text-zinc-400
      text-[15px]
      md:text-xl
      leading-relaxed
      mt-8
      md:mt-10
      "
          >
            From branding and SEO to websites, content creation, and paid
            advertising BrandBazzar helps modern businesses grow faster, stand
            out online, and drive real results.
          </motion.p>

          <motion.a
            href="/contact"
            initial={{
              opacity: 0,
              y: 30,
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
            }}
            className="
      inline-flex
      items-center
      justify-center
      mt-10
      md:mt-14
      h-[60px]
      px-10
      rounded-full
      bg-purple-600
      hover:bg-purple-500
      text-white
      font-semibold
      transition
      shadow-[0_0_60px_rgba(168,85,247,0.4)]
      "
          >
            Start Project
          </motion.a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
