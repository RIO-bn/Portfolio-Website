import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin } from "lucide-react";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_1",
        "template_0vh7hce",
        form.current,
        "bwjLJRfAXID8zdYky"
      )
      .then(
        () => {
          setStatus("✅ Email sent successfully!");
          form.current.reset();
        },
        () => {
          setStatus("❌ Failed to send email. Try again.");
        }
      );
  };

  return (
    <section className="py-16 px-6 lg:px-20 bg-black text-white">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <Linkedin className="w-6 h-6 text-blue-400" />
            <a
              href="https://www.linkedin.com/in/rio-limnardy-a47288325/"
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-blue-300"    
            >
              linkedin.com/in/rio-limnardy-a47288325
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <Mail className="w-6 h-6 text-blue-400" />
            <span>rionaldho1773@gmail.com | rionaldho.limnardy@binus.ac.id</span>
          </div>
          <div className="flex items-center space-x-4">
            <Phone className="w-6 h-6 text-blue-400" />
            <span>+62 877 0100 5375</span>
          </div>
        </div>

        {/* Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-gray-900 border border-gray-700 rounded-2xl p-6 space-y-4"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 text-white"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition"
          >
            Send Message
          </button>
          {status && <p className="text-center mt-2 text-sm">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
