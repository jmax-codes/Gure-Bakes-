'use client';
import { motion } from 'motion/react';
import Footer from '../components/Footer';
import { useRouter } from 'next/navigation';

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function TermsOfService() {
  const router = useRouter();
  return (
    <main className="w-full min-h-screen bg-gure-cream text-gure-darkbrown font-sans flex flex-col selection:bg-gure-gold selection:text-white relative">
      <div className="absolute top-12 left-8 md:top-16 md:left-12 z-50">
        <button onClick={() => router.back()} className="font-sans font-bold text-xs tracking-widest uppercase hover:text-gure-gold transition-colors flex items-center gap-2 cursor-pointer">
          <span className="text-lg leading-none mb-1">←</span> BACK
        </button>
      </div>
      
      <div className="flex-1 w-full flex flex-col items-center pt-48 pb-32">
        <div className="w-full max-w-5xl px-8 flex flex-col items-start">
          
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="mb-24 w-full"
          >
            <motion.h6 variants={fadeUp} className="text-sm font-bold tracking-[4px] uppercase text-gure-caramel mb-6">
              Legal Information
            </motion.h6>
            <motion.h1 variants={fadeUp} className="font-serif text-[60px] md:text-[120px] leading-[0.9] tracking-tighter uppercase mb-12">
              Terms of<br/>Service.
            </motion.h1>
            <motion.div variants={fadeUp} className="w-full h-[1px] bg-gure-brown opacity-20"></motion.div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="w-full max-w-3xl flex flex-col gap-16"
          >
            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">1. Acceptance of Terms</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by the following terms and conditions ("Terms of Service", "Terms"), including those additional terms and conditions and policies referenced herein and/or available by hyperlink.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">2. Online Store Terms</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence, or that you are the age of majority in your state or province of residence and you have given us your consent to allow any of your minor dependents to use this site.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">3. Products and Pricing</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time. Certain products or services may be available exclusively online through the website.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">4. Accuracy of Billing</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order. In the event that we make a change to or cancel an order, we may attempt to notify you by contacting the e-mail and/or billing address/phone number provided at the time the order was made.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">5. Prohibited Uses</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                In addition to other prohibitions as set forth in the Terms of Service, you are prohibited from using the site or its content: (a) for any unlawful purpose; (b) to solicit others to perform or participate in any unlawful acts; (c) to violate any international, federal, provincial or state regulations, rules, laws, or local ordinances.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">Contact Information</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                Questions about the Terms of Service should be sent to us at <a href="mailto:hello@gurebakes.id" className="underline hover:text-gure-gold transition-colors">hello@gurebakes.id</a>.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
      
      <Footer />
    </main>
  );
}
