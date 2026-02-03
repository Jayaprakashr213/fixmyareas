const CTASection = () => {
  return (
    <section className="relative py-24 bg-gradient-to-r from-orange-500 via-white to-green-600 overflow-hidden">
      {/* Soft overlay */}
      <div className="absolute inset-0 bg-white/80"></div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
          Your Voice Can <span className="text-green-600">Impact Your Area</span>
        </h2>

        <p className="mt-5 text-lg text-gray-700 max-w-2xl mx-auto">
          Report civic issues instantly, track progress transparently,
          and help build better communities together.
        </p>

       {/* Buttons */}
<div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
  <div className="relative">
    <button
      disabled
      className="px-8 py-4 bg-green-600/70 text-white rounded-xl font-semibold text-lg shadow-lg cursor-not-allowed"
    >
      📲 Download the App
    </button>

    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
      Coming Soon
    </span>
  </div>

  <div className="relative">
    <button
      disabled
      className="px-8 py-4 bg-white text-green-700 border-2 border-green-600/70 rounded-xl font-semibold text-lg shadow-md cursor-not-allowed"
    >
      🛠 Report an Issue
    </button>

    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
      Coming Soon
    </span>
  </div>
</div>

        {/* Trust line */}
        <p className="mt-8 text-sm text-gray-600">
          Trusted by <span className="font-semibold">1,000+ citizens</span> •
          Transparent • Accountable • Fast Resolution
        </p>
      </div>
    </section>
  );
};

export default CTASection;
