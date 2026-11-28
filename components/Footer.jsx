import { ArrowUpRight } from "lucide-react";

import {
  SiX,
  SiInstagram,
  SiYoutube,
  SiFacebook,
} from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-950 to-blue-600 text-white px-8 py-8 ">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-8 border-b border-white-800">

          <div>
            <h2 className="text-3xl font-bold">
              Innovation<span className="text-blue-500">Tech</span>
            </h2>

            <p className="text-gray-400 mt-5 leading-relaxed max-w-sm">
              We build creative digital experiences that help
              businesses grow and stand out in the digital world.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <div className="flex">
             <div className="flex flex-col gap-4 text-gray-400 mr-10">
              <a href="#home" className="hover:text-white transition">
                Home
              </a>

              <a href="#services" className="hover:text-white transition">
                Services
              </a>
            </div>
            <div className="flex flex-col gap-4 text-gray-400">
              <a href="#portfolio" className="hover:text-white transition">
                Portfolio
              </a>

              <a href="#contact" className="hover:text-white transition">
                Contact
              </a>
            </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-5">
              Follow Us
            </h3>

            <div className="flex items-center gap-4">

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="p-3 rounded-full bg-gray-800 hover:bg-white transition hover:text-black"
              >
                <SiX size={20}/>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-3 rounded-full bg-gray-800 hover:bg-white transition hover:text-black"
              >
                <SiInstagram size={20} />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-3 rounded-full bg-gray-800 hover:bg-white transition hover:text-black"
              >
                <SiYoutube size={20} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-3 rounded-full bg-gray-800 hover:bg-white transition hover:text-black"
              >
                <SiFacebook size={20} />
              </a>

            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-sm text-gray-500">

          <p className="text-white">
            © {new Date().getFullYear()} InnovationTech. All rights reserved.
          </p>

          <p className="text-white">
            Designed with creativity and passion.
          </p>

        </div>

      </div>

    </footer>
  );
}