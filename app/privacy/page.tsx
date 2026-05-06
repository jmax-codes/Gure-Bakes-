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

export default function PrivacyPolicy() {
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
              Privacy<br/>Policy.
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
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">1. Information We Collect</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                When you visit Gure Bakes, we may collect personal information such as your name, email address, phone number, and physical address when you make a purchase, sign up for our newsletter, or contact us. We also automatically collect certain device information like your IP address, browser type, and time zone through cookies.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">2. How We Use Your Data</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                The information we collect is primarily used to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices/order confirmations). Additionally, we use this order information to communicate with you and occasionally provide you with targeted advertisements or marketing communications.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">3. Sharing Information</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                We share your Personal Information with third parties to help us use your Personal Information, as described above. We may also share your Personal Information to comply with applicable laws and regulations, to respond to a subpoena, search warrant or other lawful request for information we receive, or to otherwise protect our rights.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">4. Data Security</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                We take reasonable precautions and follow industry best practices to make sure your personal information is not inappropriately lost, misused, accessed, disclosed, altered or destroyed. While no method of transmission over the Internet is 100% secure, we follow all PCI-DSS requirements and implement additional generally accepted industry standards.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">5. Your Rights</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                If you are a European resident, you have the right to access personal information we hold about you and to ask that your personal information be corrected, updated, or deleted. If you would like to exercise this right, please contact us through the contact information below.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl md:text-5xl text-gure-darkbrown">Contact Us</h2>
              <p className="text-lg leading-relaxed opacity-80 font-medium">
                For more information about our privacy practices, if you have questions, or if you would like to make a complaint, please contact us by e-mail at <a href="mailto:hello@gurebakes.id" className="underline hover:text-gure-gold transition-colors">hello@gurebakes.id</a> or by mail using the address provided on our contact page.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
      
      <Footer />
    </main>
  );
}
