"use client";

import { motion } from "framer-motion";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footer";

export default function RefundPolicyPage() {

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
            md:text-[150px]
            font-bold
            leading-[0.9]
            tracking-[-4px]
            md:tracking-[-8px]
            "
          >

            REFUND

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

            This Refund & Cancellation Policy (“Policy”) governs all purchases, projects, subscriptions, retainers, consultations, and digital services provided by BrandBazzar (“Company”, “we”, “our”, “us”).
            By purchasing any service from BrandBazzar, the client (“Client”, “you”, “your”) acknowledges and agrees to this Policy in full.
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

                Refund Type

              </p>

              <h3 className="
              text-2xl
              md:text-3xl
              font-bold
              ">

                Non-Refundable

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
              title: "1. Nature of Digital Services",
              content: `
BrandBazzar provides digital services including but not limited to:

• Branding & Identity Design  
• Website Design & Development  
• SEO Services  
• Social Media Marketing  
• Paid Advertising  
• Performance Marketing
• Video Editing & Motion Graphics  
• Content Creation  
• Consulting & Strategy  
• AI & Automation Services  

Due to the custom, digital, creative, and intellectual nature of these services, all work involves time, expertise, research, strategy, software costs, and resource allocation.

Therefore, payments made to BrandBazzar are generally NON-REFUNDABLE.
              `,
            },

            {
              title: "2. Strict No Refund Policy",
              content: `
All payments made to BrandBazzar, including but not limited to:

• Advance payments  
• Deposits  
• Retainers  
• Monthly subscriptions  
• Consultation fees  
• Project milestone payments  
• Marketing budgets  
• Setup fees  

are final and non-refundable once work has commenced.

No refunds shall be provided for:

• Change of mind  
• Business closure  
• Delayed client response  
• Dissatisfaction based on personal preference  
• Lack of expected sales or profits  
• Platform algorithm changes  
• Competitor activity  
• Market conditions
              `,
            },

            {
              title: "3. No Guaranteed Results",
              content: `
BrandBazzar does NOT guarantee:

• Specific sales  
• Revenue increases  
• Search engine rankings  
• Virality  
• Follower growth  
• Leads or conversions  
• Ad performance  
• Business profitability  

Marketing performance depends on numerous external factors outside our control.

All services are provided on a best-effort and professional-service basis.
              `,
            },

            {
              title: "4. Project Commencement",
              content: `
A project shall be considered officially started once any of the following occurs:

• Initial strategy work begins  
• Research or planning starts  
• Design drafts are created  
• Communication/workflow setup occurs 
• Team resources are allocated  
• Client onboarding is completed

Once a project has started, refunds shall not be issued under any circumstances except where legally required.
              `,
            },

            {
              title: "5. Client Delays & Non-Responsiveness",
              content: `
Clients are responsible for providing:

• Timely feedback  
• Required content/assets  
• Approvals  
• Account access  
• Accurate information  

BrandBazzar shall not be liable for delays caused by client inactivity.

No refunds or compensation shall be issued for project delays caused by the Client.
              `,
            },

            {
              title: "6. Cancellation Policy",
              content: `
Clients may request cancellation of recurring services with prior written notice.

However:

• Current billing cycles remain payable  
• Work completed before cancellation remains chargeable  
• Retainers already billed are non-refundable
• Reserved production/design/development hours remain billable

BrandBazzar reserves the right to terminate services at its discretion in cases involving:

• Abuse
• Harassment
• Non-payment
• Fraudulent activity
• Unethical business practices

              `,
            },

            {
              title: "7. Third-Party Costs & Advertising Spend",
              content: `
Any payments made toward third-party services are strictly non-refundable, including:

• Google Ads  
• Meta Ads  
• YouTube Ads
• Hosting services  
• Domain purchases  
• Software subscriptions  
• Platform fees
• API Costs

BrandBazzar is not responsible for losses incurred through third-party platforms.
              `,
            },

            {
              title: "8. Intellectual Property & Ownership",
              content: `
                All concepts, drafts, strategies, designs, content, source files, creative assets, and marketing materials remain the intellectual property of BrandBazzar until full payment is received.

Unpaid work may not be used, reproduced, modified, or distributed by the Client.
              `,
            },

            {
              title: "9. Chargebacks & Payment Disputes",
              content: `
Clients agree not to initiate chargebacks or payment disputes without first attempting resolution directly with BrandBazzar.

Fraudulent chargebacks may result in:

• Immediate service termination
• Legal recovery proceedings
• Collection actions
• Additional administrative/legal fees

BrandBazzar reserves the right to provide all communication records, invoices, contracts, and proof of work to payment processors or legal authorities.
              `,
            },

            {
              title: "10. Limitation of Liability",
              content: `
Under no circumstances shall BrandBazzar be liable for:

• Indirect damages  
• Loss of profits
• Business interruption
• Data loss 
• Platform suspensions 
• Algorithm updates
• Revenue decline
• Marketing performance fluctuations

Total liability shall never exceed the amount paid directly to BrandBazzar for the disputed service.

              `,
            },

            {
              title: "11. Policy Updates",
              content: `

BrandBazzar reserves the right to modify this Refund & Cancellation Policy at any time without prior notice.

Updated versions shall become effective immediately upon publication on this website.
              `,
            },

            {
              title: "12. Contact Information",
              content: `
For billing or policy-related inquiries:

BrandBazzar
Email: 
By using our services, you acknowledge that you have read, understood, and agreed to this Refund & Cancellation Policy.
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

      < Footer />

    </main>

  );

}