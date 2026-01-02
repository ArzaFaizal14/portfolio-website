import React from "react";

const Contact = () => {
  const contacts = [
    {
      platform: "Email",
      link: "mailto:email@example.com",
      icon: "📧",
    },
    {
      platform: "GitHub",
      link: "https://github.com/username",
      icon: "💻",
    },
    {
      platform: "LinkedIn",
      link: "https://linkedin.com/in/username",
      icon: "👔",
    },
  ];

  return (
    <section id="contact" className="py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Contact</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {contacts.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <span className="text-4xl mb-4">{item.icon}</span>
              <h3 className="text-xl font-semibold text-gray-800">
                {item.platform}
              </h3>
              <p className="text-gray-500 mt-2">Click to connect</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
