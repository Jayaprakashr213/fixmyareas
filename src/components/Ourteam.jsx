import bjpLogo from "../assets/images/bjpicon.png";
import localrep from "../assets/images/localrep.png";
const OurTeam = () => {
  const team = [
    {
      type: "image",
      icon: bjpLogo,
      title: "Bharatiya Janata Party",
      subtitle: "Governance Partner",
      desc: "Providing leadership, vision, and administrative support to strengthen civic infrastructure."
    },
    {
      type: "image",
      icon: localrep,
      title: "Local Representative",
      subtitle: "Area In-charge",
      desc: "Acts as the bridge between citizens and authorities to ensure timely issue resolution."
    },
    {
      type: "icon",
      icon: "🙋‍♂️",
      title: "People",
      subtitle: "Citizens & Volunteers",
      desc: "Active citizens who raise issues, track progress, and drive real change in their communities."
    }
  ];

  return (
    <section id="our-team" className="py-28 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Our <span className="text-green-600">Team</span>
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-14">
          A collaborative effort between leadership, representatives, and people
          to make civic problem-solving transparent and effective.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {team.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-center mb-6">
                {item.type === "image" ? (
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-16 h-16 object-contain"
                  />
                ) : (
                  <div className="text-5xl">{item.icon}</div>
                )}
              </div>

              <h3 className="text-xl font-semibold">{item.title}</h3>

              <p className="text-green-600 font-medium mt-1">
                {item.subtitle}
              </p>

              <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
