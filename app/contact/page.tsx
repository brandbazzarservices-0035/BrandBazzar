"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/component/Navbar";

export default function ContactPage() {

  return (

    <main className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* NAVBAR COMPONENT */}
      <Navbar />

      {/* BACKGROUND GLOW */}
      <div className="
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
      " />

      <div className="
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
      " />

      {/* CONTACT SECTION */}
      <section className="
      relative
      z-10
      min-h-screen
      flex
      items-center
      justify-center
      px-4
      sm:px-6
      py-28
      md:py-32
      ">

        <div className="
        grid
        lg:grid-cols-2
        gap-14
        md:gap-20
        w-full
        max-w-7xl
        ">

          {/* LEFT SIDE */}
          <motion.div

            initial={{
              opacity: 0,
              x: -80,
            }}

            animate={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 1,
            }}

            className="
            text-center
            lg:text-left
            "

          >

            <p className="
            uppercase
            tracking-[6px]
            md:tracking-[10px]
            text-purple-400
            text-[10px]
            md:text-sm
            mb-5
            md:mb-6
            ">

              Contact Us

            </p>

            <h1 className="
            text-[46px]
            sm:text-[65px]
            md:text-[110px]
            font-bold
            leading-none
            tracking-[-3px]
            md:tracking-[-6px]
            ">

              Let’s Build

              <br />

              <span className="text-zinc-600">
                Something
              </span>

              <br />

              Amazing.

            </h1>

            <p className="
            text-zinc-400
            text-[15px]
            sm:text-[18px]
            md:text-xl
            leading-relaxed
            mt-6
            md:mt-10
            max-w-xl
            mx-auto
            lg:mx-0
            ">

              We create futuristic digital experiences,
              luxury brand identities and high-converting
              websites for modern businesses.

            </p>

            {/* CONTACT INFO */}
            <div className="
            mt-10
            md:mt-14
            space-y-6
            md:space-y-8
            ">

              <div>

                <p className="
                text-zinc-500
                uppercase
                text-[10px]
                md:text-sm
                tracking-[4px]
                md:tracking-[6px]
                mb-2
                ">

                  Email

                </p>

                <h3 className="
                text-[22px]
                md:text-2xl
                font-semibold
                break-all
                ">

                  brandbazzar.services@gmail.com

                </h3>

              </div>

              <div>

                <p className="
                text-zinc-500
                uppercase
                text-[10px]
                md:text-sm
                tracking-[4px]
                md:tracking-[6px]
                mb-2
                ">

                  Phone

                </p>

                <h3 className="
                text-[22px]
                md:text-2xl
                font-semibold
                ">

                  +91 9213657360

                </h3>

              </div>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div

            initial={{
              opacity: 0,
              y: 80,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 1,
              delay: 0.3,
            }}

            className="
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            rounded-[24px]
            md:rounded-[40px]
            p-5
            sm:p-7
            md:p-10
            "

          >

            <h2 className="
            text-[32px]
            md:text-4xl
            font-bold
            mb-8
            md:mb-10
            ">

              Start Your Project

            </h2>

            <form

              className="
              space-y-4
              md:space-y-6
              "

              onSubmit={(e) => {

                e.preventDefault();

                const form = e.target as HTMLFormElement;

                const name = (
                  form.elements.namedItem("name") as HTMLInputElement
                ).value;

                const email = (
                  form.elements.namedItem("email") as HTMLInputElement
                ).value;

                const mobile = (
                  form.elements.namedItem("mobile") as HTMLInputElement
                ).value;

                const company = (
                  form.elements.namedItem("company") as HTMLInputElement
                ).value;

                const project = (
                  form.elements.namedItem("project") as HTMLTextAreaElement
                ).value;

                const message =
`🚀 New BrandBazzar Lead

👤 Name: ${name}

📧 Email: ${email}

📱 Mobile: ${mobile}

🏢 Company: ${company}

📝 Project:
${project}`;

                const whatsappURL =
`https://wa.me/9510948584?text=${encodeURIComponent(message)}`;

                window.open(whatsappURL, "_blank");

              }}

            >

              <div>

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"

                  className="
                  w-full
                  bg-transparent
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  md:px-6
                  py-4
                  md:py-5
                  outline-none
                  focus:border-purple-500
                  transition
                  text-sm
                  md:text-base
                  "
                />

              </div>

              <div>

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"

                  className="
                  w-full
                  bg-transparent
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  md:px-6
                  py-4
                  md:py-5
                  outline-none
                  focus:border-purple-500
                  transition
                  text-sm
                  md:text-base
                  "
                />

              </div>

              <div>

                <input
                  type="number"
                  name="mobile"
                  placeholder="Your Mobile No."

                  className="
                  w-full
                  bg-transparent
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  md:px-6
                  py-4
                  md:py-5
                  outline-none
                  focus:border-purple-500
                  transition
                  text-sm
                  md:text-base
                  "
                />

              </div>

              <div>

                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"

                  className="
                  w-full
                  bg-transparent
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  md:px-6
                  py-4
                  md:py-5
                  outline-none
                  focus:border-purple-500
                  transition
                  text-sm
                  md:text-base
                  "
                />

              </div>

              <div>

                <textarea
                  name="project"
                  placeholder="Tell us about your project..."
                  rows={6}

                  className="
                  w-full
                  bg-transparent
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  md:px-6
                  py-4
                  md:py-5
                  outline-none
                  focus:border-purple-500
                  transition
                  resize-none
                  text-sm
                  md:text-base
                  "
                />

              </div>

              <button

                type="submit"

                className="
                w-full
                py-4
                md:py-5
                rounded-2xl
                bg-purple-600
                hover:bg-purple-500
                transition
                text-base
                md:text-lg
                font-semibold
                shadow-[0_0_60px_rgba(168,85,247,0.4)]
                "

              >

                Send Message

              </button>

            </form>

          </motion.div>

        </div>

      </section>

    </main>

  );
}