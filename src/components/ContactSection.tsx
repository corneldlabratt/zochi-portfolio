import { motion } from 'framer-motion';
import { AtSignIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import SubmitForm from './SubmitForm';
const ContactSection = () => {
  return (
  <section id="contact" className="py-20 relative">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(120,119,198,0.3),transparent_50%)] pointer-events-none"></div>
    <div className="container mx-auto px-6">
      <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} viewport={{
        once: true
      }} className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto"></div>
        <p className="text-white/70 mt-6 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach
          out and I'll get back to you as soon as possible.
        </p>
      </motion.div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div initial={{
          opacity: 0,
          x: -30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="space-y-8">
          <h3 className="text-2xl font-semibold">
            Let's discuss your project
          </h3>
          <p className="text-white/70 leading-relaxed">
            I'm interested in freelance opportunities. However, if you have other requests or
            questions, don't hesitate to contact me.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                <MapPinIcon size={20} />
              </div>
              <div>
                <h4 className="font-medium">Location</h4>
                <p className="text-white/70">Africa</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                <AtSignIcon size={20} />
              </div>
              <div>
                <h4 className="font-medium">Email</h4>
                <p className="text-white/70">onyekpecornelius20@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                <PhoneIcon size={20} />
              </div>
              <div>
                <h4 className="font-medium">Phone</h4>
                <p className="text-white/70">+234 7066082102</p>
              </div>
            </div>
          </div>
        </motion.div>
        <SubmitForm />
      </div>
    </div>
  </section>
  )
};
export default ContactSection;