"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";

const NAV_LINKS = [
  { name: "Home", link: "/" },
  { name: "Services", link: "/service" },
  { name: "Work", link: "/work" },
];

const MORE_LINKS = [
  { name: "Privacy Policy", link: "/privacy-policy" },
  { name: "Refund Policy", link: "/refund-policy" },
  { name: "Terms & Condition", link: "/terms-condition" },
  { name: "Contact", link: "/contact" },
];

export default function Navbar() {

  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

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

  /* CLOSE MOBILE MENU ON ROUTE-LIKE ACTION */
  const closeMobileMenu = () => {
    setOpen(false);
    setMobileMoreOpen(false);
  };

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
            h-[34px]
            w-[190px]
            sm:h-[40px]
            sm:w-[240px]
            md:h-[56px]
            md:w-[300px]
            lg:h-[64px]
            lg:w-[340px]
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

          {NAV_LINKS.map((item) => (

            <Link
              key={item.name}
              href={item.link}
              className={`
              transition
              duration-300
              hover:text-purple-400

              ${activePage === item.link
                ? "text-purple-400"
                : "text-white/70"
              }
              `}
            >
              {item.name}
            </Link>

          ))}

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
                MORE_LINKS.some((item) => item.link === activePage)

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

                  {MORE_LINKS.map((item) => (

                    <Link
                      key={item.name}
                      href={item.link}
                      onClick={() => setMoreOpen(false)}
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
          Let&apos;s Talk
        </button>

        {/* MOBILE BUTTON */}
        <button

          onClick={() => setOpen(!open)}

          aria-label="Toggle menu"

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

            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={20} />
              </motion.span>
            )}

          </AnimatePresence>

        </button>

      </div>

      {/* MOBILE MENU PANEL */}
      <AnimatePresence>

        {open && (

          <motion.div

            initial={{
              opacity: 0,
              height: 0,
            }}

            animate={{
              opacity: 1,
              height: "auto",
            }}

            exit={{
              opacity: 0,
              height: 0,
            }}

            transition={{
              duration: 0.35,
              ease: "easeInOut",
            }}

            className="
            lg:hidden
            overflow-hidden
            border-t
            border-purple-500/10
            bg-[#0b0010]/95
            backdrop-blur-2xl
            "

          >

            <div
              className="
              px-5
              sm:px-7
              py-6
              flex
              flex-col
              gap-2
              max-h-[calc(100vh-72px)]
              overflow-y-auto
              "
            >

              {NAV_LINKS.map((item) => (

                <Link
                  key={item.name}
                  href={item.link}
                  onClick={closeMobileMenu}
                  className={`
                  px-4
                  py-4
                  rounded-2xl
                  uppercase
                  text-[13px]
                  tracking-[0.18em]
                  transition
                  duration-300

                  ${activePage === item.link
                    ? "text-purple-300 bg-purple-500/10"
                    : "text-white/70 hover:bg-purple-500/10 hover:text-purple-300"
                  }
                  `}
                >
                  {item.name}
                </Link>

              ))}

              {/* MOBILE MORE ACCORDION */}
              <div>

                <button

                  onClick={() => setMobileMoreOpen(!mobileMoreOpen)}

                  className={`
                  w-full
                  flex
                  items-center
                  justify-between
                  px-4
                  py-4
                  rounded-2xl
                  uppercase
                  text-[13px]
                  tracking-[0.18em]
                  transition
                  duration-300

                  ${
                    MORE_LINKS.some((item) => item.link === activePage)
                    ? "text-purple-300 bg-purple-500/10"
                    : "text-white/70 hover:bg-purple-500/10 hover:text-purple-300"
                  }
                  `}

                >

                  More

                  <ChevronDown
                    size={16}
                    className={`
                    transition
                    duration-300
                    ${mobileMoreOpen ? "rotate-180" : ""}
                    `}
                  />

                </button>

                <AnimatePresence>

                  {mobileMoreOpen && (

                    <motion.div

                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}

                      className="
                      overflow-hidden
                      flex
                      flex-col
                      gap-1
                      pl-3
                      "

                    >

                      {MORE_LINKS.map((item) => (

                        <Link
                          key={item.name}
                          href={item.link}
                          onClick={closeMobileMenu}
                          className="
                          px-4
                          py-3
                          rounded-2xl
                          text-[13px]
                          text-white/60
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

              {/* MOBILE CTA BUTTON */}
              <button
                onClick={closeMobileMenu}
                className="
                mt-3
                w-full
                h-[52px]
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
                Let&apos;s Talk
              </button>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.nav>

  );
}