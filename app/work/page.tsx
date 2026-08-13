"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footer";

const projects = [

  {
    title: "Luxury Fashion Brand",
    category: "Brand Identity",
    year: "2026",
  },

  {
    title: "Modern SaaS Website",
    category: "Web Design",
    year: "2026",
  },

  {
    title: "AI Startup Experience",
    category: "UI/UX Design",
    year: "2025",
  },

  {
    title: "Premium Real Estate",
    category: "Digital Marketing",
    year: "2025",
  },

];

export default function WorkPage() {

  return (

    <main className="bg-black text-white min-h-screen overflow-hidden relative">

      {/* NAVBAR */}
      <Navbar />

      {/* BG GLOW */}
      <div className="
      fixed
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
      " />

      <div className="
      fixed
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
      " />

      {/* HERO */}
      <section className="
      pt-32
      md:pt-40
      pb-16
      md:pb-24
      px-5
      md:px-6
      text-center
      relative
      z-10
      ">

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
          Selected Projects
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
          md:text-[180px]
          font-bold
          leading-none
          tracking-[-3px]
          md:tracking-[-8px]
          "

        >
          Our
          <span className="text-zinc-700">
            Work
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
            delay: 0.6,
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
          We create immersive digital experiences,
          futuristic websites and luxury brand identities
          for modern businesses worldwide.
        </motion.p>

      </section>

      {/* PROJECTS */}
      <section className="
      relative
      z-10
      px-4
      md:px-6
      pb-20
      md:pb-32
      ">

        <div className="
        max-w-7xl
        mx-auto
        grid
        grid-cols-1
        md:grid-cols-2
        gap-5
        md:gap-8
        ">

          {projects.map((project, index) => (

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
              md:rounded-[40px]
              overflow-hidden
              hover:border-purple-500/30
              transition
              "

            >

              {/* IMAGE */}
              <div className="
              relative
              h-[260px]
              sm:h-[340px]
              md:h-[400px]
              overflow-hidden
              ">

                <img

                  src={`https://picsum.photos/800/800?random=${index}`}

                  alt={project.title}

                  className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  transition
                  duration-700
                  "

                />

                <div className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black
                via-black/20
                to-transparent
                " />

              </div>

              {/* CONTENT */}
              <div className="
              absolute
              bottom-0
              left-0
              p-5
              sm:p-7
              md:p-10
              ">

                <p className="
                uppercase
                tracking-[4px]
                md:tracking-[6px]
                text-purple-400
                text-[10px]
                md:text-xs
                mb-3
                md:mb-4
                ">

                  {project.category}

                </p>

                <h2 className="
                text-[26px]
                sm:text-[34px]
                md:text-4xl
                font-bold
                leading-tight
                ">

                  {project.title}

                </h2>

                <p className="
                text-zinc-400
                mt-2
                md:mt-4
                text-sm
                md:text-base
                ">

                  {project.year}

                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </section>
      {/* CASE STUDY */}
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

  <div
    className="
    max-w-7xl
    mx-auto
    "
  >

    {/* TITLE */}
    <div className="mb-16 md:mb-24 text-center">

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

        className="
        uppercase
        tracking-[12px]
        text-purple-400
        text-sm
        mb-6
        "
      >

        Featured Case Study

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

        className="
        text-[50px]
        md:text-[100px]
        font-bold
        leading-none
        tracking-[-5px]
        "
      >

        Growth
        <span className="text-zinc-700">
          Results
        </span>

      </motion.h2>

    </div>

    {/* CARD */}
    <motion.div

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
      }}

      className="
      relative
      overflow-hidden
      rounded-[40px]
      border
      border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      p-8
      md:p-14
      "
    >

      {/* GLOW */}
      <div
        className="
        absolute
        top-0
        right-0
        w-[300px]
        h-[300px]
        bg-purple-600/10
        rounded-full
        blur-[120px]
        "
      />

      <div
        className="
        relative
        z-10
        grid
        lg:grid-cols-2
        gap-14
        items-center
        "
      >

        {/* LEFT */}
        <div>

          <p
            className="
            uppercase
            tracking-[6px]
            text-purple-400
            text-xs
            mb-5
            "
          >

            Luxury Fashion Brand

          </p>

          <h3
            className="
            text-[40px]
            md:text-[70px]
            font-bold
            leading-none
            tracking-[-3px]
            "
          >

            From Local
            <br />
            To Global

          </h3>

          <p
            className="
            mt-8
            text-zinc-400
            text-lg
            leading-relaxed
            "
          >

            We redesigned the brand identity,
            optimized the customer journey and
            created a premium digital experience
            that significantly increased traffic,
            engagement and conversions.

          </p>

        </div>

        {/* RIGHT STATS */}
        <div
          className="
          grid
          grid-cols-2
          gap-5
          "
        >

          {[
            {
              value: "+220%",
              label: "Traffic Growth",
            },

            {
              value: "+180%",
              label: "Lead Generation",
            },

            {
              value: "+140%",
              label: "Conversions",
            },

            {
              value: "+90%",
              label: "Brand Reach",
            },

          ].map((item, index) => (

            <div

              key={index}

              className="
              rounded-[28px]
              border
              border-white/10
              bg-white/[0.03]
              p-8
              text-center
              "
            >

              <h4
                className="
                text-4xl
                md:text-5xl
                font-bold
                text-purple-400
                "
              >

                {item.value}

              </h4>

              <p
                className="
                text-zinc-400
                mt-3
                text-sm
                "
              >

                {item.label}

              </p>

            </div>

          ))}

        </div>

      </div>

    </motion.div>

  </div>

</section>
{/* TESTIMONIALS */}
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

  <div className="max-w-7xl mx-auto">

    {/* TITLE */}
    <div className="text-center mb-16">

      <p
        className="
        uppercase
        tracking-[12px]
        text-purple-400
        text-sm
        mb-6
        "
      >
        Client Feedback
      </p>

      <h2
        className="
        text-[50px]
        md:text-[100px]
        font-bold
        leading-none
        tracking-[-5px]
        "
      >
        What Clients
        <span className="text-zinc-700">
          Say
        </span>
      </h2>

    </div>

    <div
      className="
      grid
      md:grid-cols-3
      gap-6
      "
    >

      {[
        {
          text: "BrandBazzar completely transformed our online presence and doubled our lead generation.",
          name: "Michael Carter",
          role: "CEO",
        },

        {
          text: "The design quality, strategy and execution were beyond our expectations.",
          name: "Sarah Wilson",
          role: "Marketing Director",
        },

        {
          text: "Professional team, premium work and outstanding communication throughout the project.",
          name: "James Brown",
          role: "Founder",
        },

      ].map((item, index) => (

        <div

          key={index}

          className="
          rounded-[32px]
          border
          border-white/10
          bg-white/[0.03]
          backdrop-blur-xl
          p-8
          hover:border-purple-500/30
          transition
          "
        >

          <div className="
          text-purple-400
          text-5xl
          mb-6
          ">
            "
          </div>

          <p className="
          text-zinc-300
          leading-relaxed
          text-lg
          ">
            {item.text}
          </p>

          <div className="mt-8">

            <h4 className="font-bold text-xl">
              {item.name}
            </h4>

            <p className="text-zinc-500">
              {item.role}
            </p>

          </div>

        </div>

      ))}

    </div>

  </div>

</section>
{/* INDUSTRIES */}
<section className="relative z-10 px-4 md:px-6 pb-24">

<div className="max-w-7xl mx-auto">

<div className="text-center mb-16">

<p className="uppercase tracking-[10px] text-purple-400 text-sm mb-5">
Industries We Serve
</p>

<h2 className="text-[50px] md:text-[100px] font-bold tracking-[-5px]">
Our
<span className="text-zinc-700"> Expertise</span>
</h2>

</div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-5">

{[
"E-Commerce",
"Real Estate",
"SaaS",
"Healthcare",
"Education",
"Finance",
"Startups",
"Luxury Brands",
].map((item,index)=>(

<div
key={index}
className="
rounded-[28px]
border
border-white/10
bg-white/[0.03]
p-8
text-center
hover:border-purple-500/30
transition
"
>

<h3 className="text-xl font-bold">
{item}
</h3>

</div>

))}

</div>

</div>

</section>
<Footer />

    </main>

  );
}