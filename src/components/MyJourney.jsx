
import React from "react";
import {
  FaCode,
  FaHeadphones,
  FaBriefcase,
  FaGraduationCap,
  FaLaptopCode,
  FaMusic,
  FaLightbulb,
  FaArrowRight,
} from "react-icons/fa";

const MyJourney = () => {
  const experiences = [
    {
      icon: <FaGraduationCap />,
      date: "December 2024",
      title: "Full Stack Web Development Graduate",
      company: "HyperionDev",
      description:
        "Completed an intensive Full Stack Web Development bootcamp, developing practical skills in JavaScript, React, Node.js, Express and MongoDB. Built projects that strengthened my understanding of frontend and backend development.",
      color: "text-blue-400",
    },
    {
      icon: <FaBriefcase />,
      date: "March 2026 – October 2026",
      title: "Customer Support Representative",
      company: "WNS",
      description:
        "Worked in an international customer support environment supporting Farmers Insurance customers. Handled policy and billing enquiries, processed payments, assisted with vehicle changes and cancellations, and developed stronger communication, problem-solving and customer service skills.",
      color: "text-purple-400",
    },
    {
      icon: <FaLaptopCode />,
      date: "2025 – Present",
      title: "Independent Web Developer",
      company: "Freelance Projects",
      description:
        "Worked on personal and freelance web development projects, building responsive websites and full-stack applications. Gained practical experience with the MERN stack, authentication, APIs, database management and modern frontend development.",
      color: "text-green-400",
    },
    {
      icon: <FaMusic />,
      date: "Ongoing",
      title: "Music Producer",
      company: "Vinkid Beatz",
      description:
        "Outside of development, I am passionate about music production. Under the name Vinkid Beatz, I create instrumental music, explore different sounds and genres, and work towards building my own presence in the music industry.",
      color: "text-yellow-400",
    },
  ];

  const interests = [
    {
      icon: <FaCode />,
      title: "Technology",
      description:
        "Exploring modern web technologies, building applications and continuously improving my development skills.",
    },
    {
      icon: <FaHeadphones />,
      title: "Music Production",
      description:
        "Creating Amapiano, Deep House and other sounds through creativity, experimentation and sound design.",
    },
    {
      icon: <FaLightbulb />,
      title: "Continuous Learning",
      description:
        "Learning new skills, solving problems and challenging myself to become better professionally and personally.",
    },
  ];

  return (
    <section
      id="my-journey"
      className="relative px-4 py-20 bg-gray-100 dark:bg-zinc-950 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em] text-sm font-semibold mb-3">
            Beyond The Code
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-5">
            My Journey
          </h2>

          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Every experience has contributed to the person I am today.
            From technology and professional environments to music and
            creativity, here's a little more about my journey.
          </p>
        </div>

        {/* Personal Introduction */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 md:p-12 shadow-xl mb-20">
          <div className="grid md:grid-cols-5 gap-8 items-center">

            <div className="md:col-span-3">
              <span className="text-blue-500 font-semibold text-sm uppercase tracking-widest">
                A little about me
              </span>

              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-3 mb-5">
                I'm more than just a developer.
              </h3>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                I'm Alvin Zondi, a developer and creative based in Cape Town,
                South Africa. My journey has been shaped by curiosity,
                determination and a passion for creating things.
              </p>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                My interest in technology led me into web development,
                where I discovered how much I enjoy turning ideas into
                functional digital experiences. Since completing my
                HyperionDev training, I've continued building projects
                and developing my skills across the frontend and backend.
              </p>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Working in customer support at WNS also taught me valuable
                lessons about communication, patience, teamwork and
                handling real-world problems. These are experiences I
                carry into everything I do.
              </p>
            </div>

            <div className="md:col-span-2 flex justify-center">
              <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full border-4 border-blue-500/30 flex items-center justify-center">
                <div className="absolute inset-3 rounded-full border border-blue-500/40"></div>

                <FaCode className="text-blue-500 text-7xl" />

                <span className="absolute -bottom-3 bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
                  Developer & Creative
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            My Experience & Milestones
          </h3>

          <div className="relative max-w-4xl mx-auto">

            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-blue-500/40"></div>

            {experiences.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row mb-10 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="md:w-1/2 md:px-10 pl-14">
                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-transform duration-300">

                    <div className={`text-2xl mb-4 ${item.color}`}>
                      {item.icon}
                    </div>

                    <span className="text-blue-500 text-sm font-semibold">
                      {item.date}
                    </span>

                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mt-2">
                      {item.title}
                    </h4>

                    <p className="text-gray-500 dark:text-gray-400 font-medium mb-4">
                      {item.company}
                    </p>

                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Icon */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center border-4 border-gray-100 dark:border-zinc-950 z-10">
                  {item.icon}
                </div>

                <div className="hidden md:block md:w-1/2"></div>
              </div>
            ))}

          </div>
        </div>

        {/* Personal Interests */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            What Drives Me
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {interests.map((interest, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center shadow-md hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-blue-500 text-4xl flex justify-center mb-5">
                  {interest.icon}
                </div>

                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {interest.title}
                </h4>

                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                  {interest.description}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* Closing Statement */}
        <div className="text-center mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Always building. Always learning.
          </h3>

          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
            I'm excited about the opportunities ahead, the people I'll meet
            and the things I'll create along the way.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold transition-colors shadow-lg"
          >
            Let's Connect <FaArrowRight />
          </a>
        </div>

      </div>
    </section>
  );
};

export default MyJourney;
