"use client";

import { motion } from "motion/react";
import { Palette, Code, Lightbulb, ArrowUpRight } from "lucide-react";

const services = [
  {
    id: 1,
    title: "UI/UX Design",
    description:
      "We create beautiful and user-friendly designs that make digital experiences enjoyable.",
    icon: Palette,
    color: "text-blue-500",
  },
  {
    id: 2,
    title: "Web Development",
    description:
      "We build fast, responsive, and scalable websites using modern technologies.",
    icon: Code,
    color: "text-orange-500",
  },
  {
    id: 3,
    title: "Branding & Strategy",
    description:
      "We help businesses build strong identities and connect with their audiences.",
    icon: Lightbulb,
    color: "text-green-500",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-gray-50 px-10 py-12 scroll-mt-18"
    >
      <div className="max-w-7xl mx-auto">

          <p className="text-blue-600 font-semibold mb-3">
            WHAT WE DO
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Services That Help Your Business Grow
          </h2>

          <p className="text-gray-500 mt-4 max-w-3xl">
            From creative ideas to technical execution, we provide
            everything you need to build a strong digital presence.
          </p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            const slug = service.title
              .toLowerCase()
              .replaceAll(" ", "-");

            return (
              <motion.div
                key={service.id}
                variants={{
                  hidden: {
                    opacity: 0,
                    x: 100,
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: {
                      duration: 1,
                      ease: "easeOut",
                    },
                  }
                }}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                  transition: {
                    duration: 0.5,
                  },
                }}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300 mt-5"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                >
                  <Icon size={28} className={service.color} />
                </motion.div>
    
                <h3 className="text-xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="text-gray-500 mt-3 leading-relaxed">
                  {service.description}
                </p>

                <a
                  href={`#services/service=${slug}`}
                  className="mt-6 text-blue-600 flex items-center gap-2"
                >
                  Learn More
                  <ArrowUpRight size={18} />
                </a>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}