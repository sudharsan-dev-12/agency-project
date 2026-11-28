import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";

const Hero = () =>{
    return (
    <section id="home" className="max-w-7xl mx-auto pt-8 pb-12 px-10 scroll-mt-18">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent font-semibold mb-6 rounded-full text-lg">
            Your next digital partner
          </p>

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            We Build Digital Experiences That Matter.
          </h1>

          <p className="text-gray-500 text-lg mt-6 leading-relaxed">
            We help ambitious brands grow through thoughtful design,
            innovative technology, and creative digital solutions.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#portfolio"
              className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition flex items-center gap-2"
            >
              Explore Our Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="border border-gray-300 text-gray-800 px-6 py-3 rounded-full hover:bg-gray-200 transition"
            >
              {`Let's Talk`}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative h-100 overflow-hidden rounded-3xl">
         <Image
        src="https://res.cloudinary.com/ewgadrui/image/upload/v1795850498/premium_photo-1670213989516-449ccda46fdb_yjhimf.avif"
        alt="image"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        />
         </div>

          <div className="absolute -bottom-5 -left-5 bg-white shadow-lg rounded-xl p-4">
            <p className="text-sm text-gray-500">Our focus</p>
            <p className="font-bold text-gray-900">Design + Technology</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero