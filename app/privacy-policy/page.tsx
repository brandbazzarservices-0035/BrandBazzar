"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footer";

export default function PrivacyPolicyPage() {

  return (

    <main className="bg-black text-white min-h-screen overflow-hidden relative">

      {/* NAVBAR */}
      <Navbar />

      {/* BG GLOW */}
      <div className="
      absolute
      top-[-250px]
      left-[-250px]
      w-[600px]
      h-[600px]
      bg-purple-700/20
      rounded-full
      blur-[180px]
      " />

      <div className="
      absolute
      bottom-[-250px]
      right-[-250px]
      w-[600px]
      h-[600px]
      bg-zinc-700/20
      rounded-full
      blur-[180px]
      " />

      {/* HERO */}
      <section
        className="
        relative
        z-10
        pt-36
        md:pt-44
        pb-24
        md:pb-32
        px-4
        md:px-6
        overflow-hidden
        "
      >

        {/* BIG GLOW */}
        <div
          className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[700px]
          h-[700px]
          bg-purple-600/20
          rounded-full
          blur-[180px]
          "
        />

        {/* GRID EFFECT */}
        <div className="
        absolute
        inset-0
        opacity-[0.03]
        bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)]
        bg-[size:80px_80px]
        " />

        <div
          className="
          max-w-7xl
          mx-auto
          relative
          z-10
          "
        >

          {/* TOP LABEL */}
          <motion.div

            initial={{
              opacity: 0,
              y: 30,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.8,
            }}

            className="
            flex
            items-center
            justify-center
            "
          >

            <div
              className="
              px-5
              py-2
              rounded-full
              border
              border-purple-500/20
              bg-purple-500/10
              backdrop-blur-xl
              text-purple-300
              uppercase
              tracking-[5px]
              text-[10px]
              md:text-xs
              "
            >

              BrandBazzar Legal

            </div>

          </motion.div>

          {/* MAIN TITLE */}
          <motion.h1

            initial={{
              opacity: 0,
              scale: 0.9,
            }}

            animate={{
              opacity: 1,
              scale: 1,
            }}

            transition={{
              duration: 1,
            }}

            className="
            mt-10
            text-center
            text-[55px]
            sm:text-[90px]
            md:text-[150px]
            font-bold
            leading-[0.9]
            tracking-[-4px]
            md:tracking-[-8px]
            "
          >

            PRIVACY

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

              POLICY

            </span>

          </motion.h1>

          {/* DESC */}
          <motion.p

            initial={{
              opacity: 0,
              y: 20,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: 0.3,
              duration: 0.8,
            }}

            className="
            max-w-3xl
            mx-auto
            text-center
            text-zinc-400
            text-sm
            sm:text-lg
            md:text-xl
            leading-relaxed
            mt-10
            "
          >

            Welcome to BrandBazzar. Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website and digital services.


          </motion.p>

          {/* INFO BOXES */}
          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: 0.5,
              duration: 1,
            }}

            className="
            mt-16
            grid
            grid-cols-1
            md:grid-cols-3
            gap-5
            "
          >

            {/* BOX */}
            <div
              className="
              rounded-[30px]
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              p-6
              text-center
              "
            >

              <p className="
              text-purple-400
              uppercase
              tracking-[4px]
              text-[10px]
              mb-3
              ">

                Updated

              </p>

              <h3 className="
              text-2xl
              md:text-3xl
              font-bold
              ">

                May 2026

              </h3>

            </div>

            {/* BOX */}
            <div
              className="
              rounded-[30px]
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              p-6
              text-center
              "
            >

              <p className="
              text-purple-400
              uppercase
              tracking-[4px]
              text-[10px]
              mb-3
              ">

                Protection

              </p>

              <h3 className="
              text-2xl
              md:text-3xl
              font-bold
              ">

                Secure Data

              </h3>

            </div>

            {/* BOX */}
            <div
              className="
              rounded-[30px]
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              p-6
              text-center
              "
            >

              <p className="
              text-purple-400
              uppercase
              tracking-[4px]
              text-[10px]
              mb-3
              ">

                Platform

              </p>

              <h3 className="
              text-2xl
              md:text-3xl
              font-bold
              ">

                BrandBazzar

              </h3>

            </div>

          </motion.div>

        </div>

      </section>

      {/* POLICY CONTENT */}
      {/* POLICY CONTENT */}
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
    max-w-5xl
    mx-auto
    space-y-8
    "
  >

    {[
      {
        title: "1. Information We Collect",
        content: `
We may collect the following information:

• Name and contact information 
• Email address 
• Phone number  
• Business information 
• Website usage data
• IP address and browser details
• Marketing and communication preferences

We only collect information necessary to provide our services and improve user experience.
        `,
      },

      {
        title: "2. How We Use Your Information",
        content: `
BrandBazzar may use your information to:

• Provide digital marketing services 
• Respond to inquiries and support requests  
• Improve website performance and user experience  
• Send updates, offers, and marketing communications  
• Analyze website traffic and engagement
• Maintain security and prevent fraud 

        `,
      },

      {
        title: "3. Cookies & Tracking Technologies",
        content: `
Our website may use cookies, analytics tools, and tracking technologies to improve performance, understand user behavior, and personalize experiences.

By using our website, you consent to the use of cookies in accordance with this policy.
        `,
      },

      {
        title: "4. Data Protection ",
        content: `
We implement industry-standard security measures to protect your personal information from unauthorized access, misuse, or disclosure.

However, no online platform or transmission method is 100% secure.
        `,
      },

      {
        title: "5. Third-Party Services",
        content: `
We may use trusted third-party platforms including:

• Google Analytics  
• Meta Ads  
• Payment gateways  
• CRM systems  
• Email marketing tools  

These services may collect information according to their own privacy policies.
        `,
      },

      {
        title: "6. Sharing of Information",
        content: `
BrandBazzar does not sell, rent, or trade your personal information to third parties.

We may share information only when:

• Required by law  
• To provide requested services  
• Necessary to provide our services 
• Protecting legal rights and security
        `,
      },

      {
        title: "7. Your Rights",
        content: `
You may request to:

• Access your data
• Update or correct information 
• Delete your information
• Opt out of marketing communications  

To make any request, contact us directly
        `,
      },

      {
        title: "8. Intellectual Property",
        content: `
All content, branding, visuals, strategies, and digital assets on this website are the intellectual property of BrandBazzar unless otherwise stated.

Unauthorized copying or reproduction is prohibited.
        `,
      },

      {
        title: "9. External Links",
        content: `
Our website may contain links to external websites. We are not responsible for the privacy practices or content of third-party sites.
        `,
      },

      {
        title: "10. Changes to This  Policy",
        content: `
BrandBazzar reserves the right to update or modify this Privacy Policy at any time without prior notice.

Updated versions will be posted on this page.
        `,
      },

      {
        title: "11. Contact Information",
        content: `
For questions regarding this Privacy Policy or your personal data, please contact:

BrandBazzar
Email:

By using this website, you agree to this Privacy Policy and our terms of use.
        `,
      },

    ].map((item, index) => (

      <motion.div

        key={index}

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
          duration: 0.8,
          delay: index * 0.05,
        }}

        className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-2xl
        p-7
        md:p-10
        group
        hover:border-purple-500/30
        transition
        duration-500
        "
      >

        {/* HOVER GLOW */}
        <div className="
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition
        duration-500
        bg-purple-600/5
        " />

        {/* TOP LINE */}
        <div className="
        absolute
        top-0
        left-0
        h-[2px]
        w-full
        bg-gradient-to-r
        from-purple-500
        to-transparent
        opacity-60
        " />

        {/* NUMBER */}
        <div
          className="
          absolute
          top-6
          right-6
          text-[70px]
          font-black
          text-white/[0.03]
          leading-none
          "
        >
          {(index + 1).toString().padStart(2, "0")}
        </div>

        {/* TITLE */}
        <h2
          className="
          relative
          z-10
          text-[24px]
          md:text-[36px]
          font-bold
          leading-tight
          max-w-3xl
          "
        >

          {item.title}

        </h2>

        {/* CONTENT */}
        <p
          className="
          relative
          z-10
          mt-6
          text-zinc-400
          text-[15px]
          md:text-[17px]
          leading-[1.9]
          whitespace-pre-line
          "
        >

          {item.content}

        </p>

      </motion.div>

    ))}

  </div>

</section>

      < Footer/>

    </main>

  );

}