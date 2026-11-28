import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-commerce Experience",
    category: "Web Development",
    description: "A modern shopping experience designed for a fashion brand.",
    imageUrl: "https://res.cloudinary.com/ewgadrui/image/upload/v1795855242/shutter-speed-BQ9usyzHx_w-unsplash_kysgmi.jpg",
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    category: "UI/UX Design",
    description: "A clean and intuitive dashboard for managing business data.",
    imageUrl: "https://res.cloudinary.com/ewgadrui/image/upload/v1795856198/luke-chesser-JKUTrJ4vK00-unsplash_ddyaja.jpg",
  },
  {
    id: 3,
    title: "Brand Identity",
    category: "Branding",
    description: "A fresh visual identity for a growing creative business.",
    imageUrl: "https://res.cloudinary.com/ewgadrui/image/upload/v1795856065/ux-indonesia-qC2n6RQU4Vw-unsplash_tzpjo9.jpg",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="px-10 py-12 scroll-mt-18">
      <div className="max-w-7xl mx-auto">


        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-blue-600 font-semibold mb-3">
              OUR PORTFOLIO
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Selected Works
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl">
              A collection of projects that reflect our creativity,
              strategy, and passion for great design.
            </p>
          </div>

          <a
            href="#contact"
            className="flex items-center gap-2 text-blue-600 font-semibold"
          >
            Start a Project
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group">

              <div
                className="h-72 rounded-2xl flex items-center justify-center relative overflow-hidden"
              >
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />

                <div className="absolute top-2 right-2 bg-white rounded-full p-2 text-gray-600 hover:cursor-pointer">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="mt-5">
                <p className="text-blue-600 text-md font-semibold">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold text-gray-900 mt-2">
                  {project.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {project.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}