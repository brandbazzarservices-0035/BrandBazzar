"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {

  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  /* ACTIVE PAGE */
  const [activePage, setActivePage] = useState("");

  useEffect(() => {

    setActivePage(window.location.pathname);

  }, []);

  /* BODY SCROLL LOCK */
  useEffect(() => {

    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

  }, [open]);

  return (

    <motion.nav

      initial={{
        opacity: 0,
        y: -30,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.8,
      }}

      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      border-b
      border-purple-500/10
      bg-gradient-to-r
      from-[#140018]/90
      via-[#0b0010]/90
      to-[#1b0024]/90
      backdrop-blur-2xl
      shadow-[0_0_40px_rgba(168,85,247,0.12)]
      "

    >

      {/* NAV CONTAINER */}
      <div className="
      h-[72px]
      md:h-[90px]
      px-5
      sm:px-7
      md:px-10
      flex
      items-center
      justify-between
      ">

        {/* LOGO */}
       <Link
  href="/"
  className="
  relative
  z-[100]
  flex
  items-center
  "
>

  <img
  src="/logo.svg"
  alt="BrandBazzar Logo"
  className="
   h-[38px]
    sm:h-[42px]
    md:h-[70px]
    w-[220px]
    sm:w-[280px]
    md:w-[380px]
    lg:w-[250px]
    object-contain
  "
/>

</Link>

        {/* DESKTOP NAV */}
        <div className="
        hidden
        lg:flex
        items-center
        gap-10
        uppercase
        text-[13px]
        tracking-[0.18em]
        text-white/70
        ">

          {/* HOME */}
          <Link
            href="/"
            className={`
            transition
            duration-300
            hover:text-purple-400

            ${activePage === "/"
              ? "text-purple-400"
              : "text-white/70"
            }
            `}
          >
            Home
          </Link>

          {/* SERVICES */}
          <Link
            href="/service"
            className={`
            transition
            duration-300
            hover:text-purple-400

            ${activePage === "/service"
              ? "text-purple-400"
              : "text-white/70"
            }
            `}
          >
            Services
          </Link>

          {/* WORK */}
          <Link
            href="/work"
            className={`
            transition
            duration-300
            hover:text-purple-400

            ${activePage === "/work"
              ? "text-purple-400"
              : "text-white/70"
            }
            `}
          >
            Work
          </Link>

          {/* MORE */}
          <div className="relative">

            <button

              onClick={() => setMoreOpen(!moreOpen)}

              className={`
              flex
              items-center
              gap-2
              transition
              duration-300
              hover:text-purple-400

              ${
                activePage === "/privacy-policy" ||
                activePage === "/refund-policy" ||
                activePage === "/terms-condition" ||
                activePage === "/contact"

                ? "text-purple-400"

                : "text-white/70"
              }
              `}

            >

              MORE

              <ChevronDown
                size={16}
                className={`
                transition
                duration-300
                ${moreOpen ? "rotate-180" : ""}
                `}
              />

            </button>

            <AnimatePresence>

              {moreOpen && (

                <motion.div

                  initial={{
                    opacity: 0,
                    y: 10,
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                    y: 10,
                  }}

                  transition={{
                    duration: 0.2,
                  }}

                  className="
                  absolute
                  top-[45px]
                  right-0
                  w-[270px]
                  rounded-3xl
                  border
                  border-purple-500/10
                  bg-[#120016]/95
                  backdrop-blur-2xl
                  p-3
                  flex
                  flex-col
                  gap-2
                  shadow-[0_0_60px_rgba(168,85,247,0.15)]
                  "

                >

                  {[
                    {
                      name: "Privacy Policy",
                      link: "/privacy-policy",
                    },
                    {
                      name: "Refund Policy",
                      link: "/refund-policy",
                    },
                    {
                      name: "Terms & Condition",
                      link: "/terms-condition",
                    },
                    {
                      name: "Contact",
                      link: "/contact",
                    },
                  ].map((item) => (

                    <Link
                      key={item.name}
                      href={item.link}
                      className="
                      px-5
                      py-4
                      rounded-2xl
                      hover:bg-purple-500/10
                      hover:text-purple-300
                      transition
                      "
                    >
                      {item.name}
                    </Link>

                  ))}

                </motion.div>

              )}

            </AnimatePresence>

          </div>

        </div>

        {/* DESKTOP BUTTON */}
        <button
          className="
          hidden
          lg:flex
          items-center
          justify-center
          h-[52px]
          px-7
          rounded-full
          border
          border-purple-500/20
          bg-purple-500/10
          hover:bg-purple-600
          text-white
          transition
          duration-300
          shadow-[0_0_30px_rgba(168,85,247,0.2)]
          "
        >
          Let’s Talk
        </button>

        {/* MOBILE BUTTON */}
        <button

          onClick={() => setOpen(!open)}

          className="
          lg:hidden
          relative
          z-[100]
          w-[44px]
          h-[44px]
          rounded-full
          border
          border-purple-500/20
          bg-purple-500/10
          text-white
          flex
          items-center
          justify-center
          active:scale-95
          transition
          "

        >

          <AnimatePresence mode="wait">

            {open ? <X size={20} /> : <Menu size={20} />}

          </AnimatePresence>

        </button>

      </div>

    </motion.nav>

  );
}