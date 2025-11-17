import React from "react";

const Contact = () => {
  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column: Doctor Info */}
          <div className="lg:w-1/2 flex flex-col justify-start gap-6">
            <h2 className="text-4xl font-extrabold text-gray-900">
              Contact Information
            </h2>
            <p className="text-gray-600 text-lg">
              Reach out for appointments, inquiries, or online counseling support.
            </p>

            <div className="space-y-4 text-gray-700 text-lg">
              <div>
                <span className="font-semibold">Name: </span>Dr. Lesia Yuurivna
              </div>
              <div>
                <span className="font-semibold">Specialization: </span>
                Psychotherapist & Neuropsychologist
              </div>
              <div>
                <span className="font-semibold">Location: </span>
                Chiang Mai, Thailand
              </div>
              <div>
                <span className="font-semibold">Email: </span>
                <a
                  href="mailto:lesia.yuurivna@gmail.com"
                  className="text-emerald-600 hover:underline"
                >
                  lesia.yuurivna@gmail.com
                </a>
              </div>
              <div>
                <span className="font-semibold">Availability: </span>
                Worldwide online practice
              </div>
              <div>
                <span className="font-semibold">Experience: </span>10+ years
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:w-1/2 bg-gray-50 rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Send a Message
            </h3>
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="John Doe"
                  className="w-full p-3 text-gray-900 rounded-lg border border-gray-300  bg-white focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="name@example.com"
                  className="w-full p-3 text-gray-900 rounded-lg border border-gray-300  bg-white focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full p-3 text-gray-900 rounded-lg border border-gray-300 bg-white focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 text-white font-medium bg-emerald-600 hover:bg-emerald-700 rounded-lg focus:ring-4 focus:ring-emerald-300 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
