import React from "react";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const categories = [
  "Programming Language",
  "Framework & Stack",
  "Markup & Styling",
  "Tool & IDE",
];

const Tech = () => {
  return (
    <div className="flex flex-col items-center w-full gap-12">
      {categories.map((category) => {
        const techs = technologies.filter((t) => t.category === category);
        if (techs.length === 0) return null;
        return (
          <div key={category} className="w-full">
            <h3 className="text-white text-xl font-bold mb-6 text-center tracking-wide">
              {category}
            </h3>
            <div className="flex flex-row flex-wrap justify-center gap-10">
              {techs.map((technology) => (
                <div className="w-28 h-28" key={technology.name}>
                  <BallCanvas icon={technology.icon} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SectionWrapper(Tech, "");
