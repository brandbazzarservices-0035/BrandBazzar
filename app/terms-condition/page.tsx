"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/component/Navbar";

export default function TermsConditionPage() {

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

        {/* GRID */}
        <div className="
        absolute
        inset-0
        opacity-[0.03]
        bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)]
        bg-[size:80px_80px]
        " />

        {/* CENTER GLOW */}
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

        <div
          className="
          max-w-7xl
          mx-auto
          relative
          z-10
          "
        >

          {/* LABEL */}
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

          {/* TITLE */}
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
            md:text-[110px]
            font-bold
            leading-[0.9]
            tracking-[-4px]
            md:tracking-[-8px]
            "
          >

            TERMS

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

              & CONDITIONS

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

            Welcome to BrandBazzar. These Terms & Conditions (“Terms”) govern your access to and use of our website, services, content, and digital platforms operated by BrandBazzar (“Company”, “we”, “our”, “us”).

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

                Agreement

              </p>

              <h3 className="
              text-2xl
              md:text-3xl
              font-bold
              ">

                Legal Terms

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

      {/* TERMS CONTENT */}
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
              title: "1. Services",
              content: `
BrandBazzar provides digital and creative services including but not limited to:

• Branding & Identity Design  
• Website Design & Development  
• SEO Services  
• Social Media Marketing  
• Paid Advertising  
• Performance Marketing  
• Motion Graphics & Video Editing  
• Content Creation  
• Consulting & Strategy  
• AI Automation & Digital Solutions  

We reserve the right to modify, suspend, or discontinue any service without prior notice.
              `,
            },

            {
              title: "2. Eligibility",
              content: `
By using our website or services, you confirm that:

• You are at least 18 years old or legally authorized  
• You have the legal authority to enter agreements  
• You will provide accurate and complete information
              `,
            },

            {
              title: "3. Payments & Billing",
              content: `
All invoices, retainers, deposits, subscriptions, and service fees must be paid according to agreed payment terms.

Failure to make timely payments may result in:

• Service suspension  
• Project delays  
• Termination of agreements  
• Additional late fees or legal recovery actions  

All payments are subject to our Refund & Cancellation Policy.
              `,
            },

            {
              title: "4. No Guaranteed Results",
              content: `
BrandBazzar does not guarantee:

• Specific sales  
• Revenue growth  
• Search engine rankings  
• Viral performance  
• Lead generation  
• Advertising results  
• Follower growth  
• Business profitability  

Digital marketing performance depends on external factors beyond our control.
              `,
            },

            {
              title: "5. Client Responsibilities",
              content: `
Clients agree to:

• Provide accurate project information  
• Submit content/assets on time  
• Maintain professional communication  
• Provide approvals and account access  
• Cooperate throughout the project process  

Delays caused by the Client may affect project timelines.
              `,
            },

            {
              title: "6. Intellectual Property Rights",
              content: `
Unless otherwise agreed in writing:

• All concepts, strategies, designs, code, visuals, and creative assets remain the intellectual property of BrandBazzar until full payment is received.  
• Unauthorized copying, resale, or redistribution is prohibited.  

BrandBazzar reserves the right to showcase completed work in portfolios and marketing materials unless restricted through written agreement.
              `,
            },

            {
              title: "7. Third-Party Platforms",
              content: `
BrandBazzar may utilize third-party platforms including:

• Google  
• Meta  
• YouTube  
• Shopify  
• Hosting providers  
• Analytics tools  
• AI software  

We are not responsible for :

• Platform outages
• Account suspensions
• Policy violations  
• Algorithm updates
• Third-party service failures
              `,
            },

            {
              title: "8. Confidentiality",
              content: `
Both parties agree to maintain confidentiality regarding sensitive business, technical, and marketing information shared during projects.

Confidential information shall not be disclosed to unauthorized third parties unless required by law.
              `,
            },

            {
              title: "9. Prohibited Activities",
              content: `
Users may not:

• Misuse the website or services  
• Attempt unauthorized access  
• Upload malicious software  
• Engage in fraudulent activity  
• Use BrandBazzar services for illegal purposes  
• Copy or exploit website content without permission  

Violation may result in service termination and legal action.
              `,
            },

            {
              title: "10. Limitation of Liability",
              content: `
To the maximum extent permitted by law, BrandBazzar shall not be liable for:

• Indirect or consequential damages  
• Loss of profits or revenue  
• Business interruption  
• Data loss  
• Advertising losses  
• Search ranking fluctuations
• Platform restrictions or bans  

Total liability shall never exceed the amount paid by the Client for the disputed service.
              `,
            },

            {
              title: "11. Indemnification",
              content: `
Clients agree to indemnify and hold harmless BrandBazzar, its team, partners, and affiliates from claims, damages, disputes, or legal expenses arising from:

• Client-provided content  
• Copyright violations  
• Business practices
• False advertising claims  
• Illegal business activities
              `,
            },

            {
              title: "12. Termination",
              content: `
BrandBazzar reserves the right to suspend or terminate services immediately without refund if:

• Payments are overdue  
• Abuse or harassment occurs  
• Fraudulent activity is detected  
• Terms are violated
              `,
            },

            {
              title: "13. Governing Law",
              content: `
These Terms shall be governed and interpreted in accordance with the laws applicable in India.

Any disputes arising under these Terms shall be subject to the jurisdiction of competent courts.
              `,
            },

            {
              title: "14. Modifications",
              content: `
BrandBazzar reserves the right to update or modify these Terms at any time without prior notice.

Continued use of our services constitutes acceptance of updated Terms.
              `,
            },

            {
              title: "15. Contact Information",
              content: `
For legal, billing, or support-related inquiries:

BrandBazzar
Email:

By using this website and our services, you confirm that you have read, understood, and agreed to these Terms & Conditions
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

              whileHover={{
                y: -6,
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
              hover:shadow-[0_0_50px_rgba(168,85,247,0.08)]
              transition
              duration-500
              "
            >

              {/* GLOW */}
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

      {/* FOOTER */}
      <footer className="
      relative
      z-10
      border-t
      border-white/10
      px-4
      md:px-6
      py-10
      ">

        <div className="
        max-w-7xl
        mx-auto
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        gap-6
        ">

          <div>

            <h3 className="
            text-2xl
            font-bold
            ">

              BrandBazzar

            </h3>

            <p className="
            text-zinc-500
            mt-2
            text-sm
            ">

              Premium digital experiences for modern brands.

            </p>

          </div>

          <div className="
          flex
          items-center
          gap-6
          text-sm
          text-zinc-400
          ">

            <a href="/privacy-policy" className="hover:text-purple-400 transition">
              Privacy Policy
            </a>

            <a href="/refund-policy" className="hover:text-purple-400 transition">
              Refund Policy
            </a>

            <a href="/terms-condition" className="hover:text-purple-400 transition">
              Terms & Conditions
            </a>

          </div>

        </div>

      </footer>

    </main>

  );

}