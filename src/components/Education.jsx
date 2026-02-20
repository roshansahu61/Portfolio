import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const educationData = [
  {
    title: "B.E. in Information Science and Engineering",
    period: "2021–2025",
    institution: "NITTE Meenakshi Institute of Technology, Karnataka, India.",
    details:
      "CGPA: 7.93/10 — Developed strong foundation in software engineering, data structures, OOP, DBMS, and full-stack development.",
    level: "Bachelor's Degree",
    status: "Completed",
    highlight: true,
  },
  {
    title: "Class XII",
    period: "2019–2020",
    institution: "Oxford Public School, Jharkhand, India",
    details: "Percentage: 78.6%",
    level: "Higher Secondary",
    status: "Completed",
  },
  {
    title: "Class X",
    period: "2017–2018",
    institution: "Vivekananda Vidya Mandir, Jharkhand, India",
    details: "Percentage: 84%",
    level: "Secondary",
    status: "Completed",
  },
];

const Education = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Education.</h2>
      </motion.div>

      <motion.div variants={fadeIn("", "", 0.1, 1)} className="mt-12 relative">
        {/* Timeline line */}
        <div className="hidden lg:block absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-[#915EFF] to-transparent"></div>

        <motion.div className="space-y-8">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={fadeIn("up", "spring", idx * 0.2, 0.75)}
              className={`relative flex items-center ${
                idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } flex-col lg:justify-center`}
            >
              {/* Timeline dot */}
              <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#915EFF] rounded-full border-4 border-primary shadow-lg z-10">
                <div className="absolute inset-1 bg-white rounded-full animate-pulse"></div>
              </div>

              {/* Education Card */}
              <div
                className={`w-full lg:w-5/12 ${
                  idx % 2 === 0 ? "lg:pr-8" : "lg:pl-8"
                }`}
              >
                <div
                  className={`relative bg-tertiary rounded-2xl p-8 shadow-2xl border-l-4 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/25 ${
                    edu.highlight
                      ? "border-[#915EFF] bg-gradient-to-br from-tertiary to-[#915EFF]/10"
                      : "border-secondary/50"
                  }`}
                >
                  {/* Status Badge */}
                  <div className="absolute -top-3 right-4">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        edu.status === "In Progress"
                          ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                          : "bg-green-500/20 text-green-300 border border-green-500/30"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  {/* Level Tag */}
                  <div className="mb-4">
                    <span className="text-xs font-medium text-[#915EFF] bg-[#915EFF]/10 px-2 py-1 rounded-md">
                      {edu.level}
                    </span>
                  </div>

                  {/* Title and Period */}
                  <div className="mb-4">
                    <h3 className="text-white text-xl font-bold mb-2 leading-tight">
                      {edu.title}
                    </h3>
                    <div className="flex items-center gap-2 text-secondary">
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="font-medium">{edu.period}</span>
                    </div>
                  </div>

                  {/* Institution */}
                  <div className="mb-4 flex items-start gap-2">
                    <svg
                      className="w-4 h-4 mt-0.5 text-[#915EFF] flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                        clipRule="evenodd"
                      />
                      <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002 2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                    </svg>
                    <p className="text-secondary font-medium leading-relaxed">
                      {edu.institution}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="flex items-start gap-2">
                    <svg
                      className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <p className="text-secondary leading-relaxed">
                      {edu.details}
                    </p>
                  </div>

                  {/* Decorative element */}
                  <div className="absolute top-4 right-4 opacity-10">
                    <svg
                      className="w-8 h-8 text-[#915EFF]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Mobile timeline dot */}
              <div className="lg:hidden w-6 h-6 bg-[#915EFF] rounded-full border-4 border-primary shadow-lg my-4 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-primary to-transparent pointer-events-none"></div>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Education, "education");
