import React from "react";
import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { SendIcon } from "lucide-react";

const SubmitForm = () => {
  const [state, handleSubmit] = useForm("mdkzadne");
  if (state.succeeded) {
    return <p className="text-green-300 font-semibold text-lg bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-lg shadow-white-500/20 text-center flex justify-self-center">Thanks you. Your form has been Submitted Successfully</p>;
  }
  return (
    <>
      <motion.div
        initial={{
          opacity: 0,
          x: 30,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        viewport={{
          once: true,
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all text-white"
                placeholder="Your name"
                name="name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all text-white"
                placeholder="Your email"
                name="email"
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
              />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all text-white"
              placeholder="Subject"
              name="subject"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all text-white resize-none"
              placeholder="Your message"
              name="message"
            ></textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="w-full px-6 py-3.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl text-white font-medium hover:from-cyan-500 hover:to-purple-600 transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
          >
            Send Message
            <SendIcon size={18} />
          </motion.button>
        </form>
      </motion.div>
    </>
  );
};

export default SubmitForm;
