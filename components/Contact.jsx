"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="bg-gray-50 px-10 py-12 scroll-mt-18">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

        
        <div>
          <p className="text-blue-600 font-semibold mb-3 text-lg">
            Connect Our Team
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Have a Project in Mind?
          </h2>

          <p className="text-gray-500 mt-6 leading-relaxed">
            {`Let's discuss your ideas and turn them into something
            extraordinary. We'd love to hear from you.`}
          </p>

          <div className="mt-10">
            <p className="text-gray-500 text-sm">Email us at</p>
            <p className="text-xl font-semibold text-gray-900 mt-2">
              hello@123.com
            </p>
          </div>
        </div>

        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">

          {submitted ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-bold text-green-600">
                Message Submitted!
              </h3>

              <p className="text-gray-500 mt-3">
                {`Your message has been noted.`}
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="text-blue-600 mt-6 font-medium"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-md font-semibold mb-2 text-gray-600">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 text-gray-500"
                />
              </div>

              <div>
                <label className="block text-md font-semibold mb-2 text-gray-600">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 text-gray-500"
                />
              </div>

              <div>
                <label className="block text-md font-semibold mb-2 text-gray-600">
                  Project Details
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project"
                  rows={5}
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 resize-none text-gray-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition cursor-pointer h-11"
              >
                Send Message
              </button>

            </form>
          )}

        </div>
      </div>
    </section>
  );
}