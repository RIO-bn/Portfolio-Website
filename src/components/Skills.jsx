import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function Skills() {
  // Split skills into two categories
  const group1 = [
    { name: "React", level: "Intermediate", percent: 85 },
    { name: "TailwindCSS", level: "Intermediate", percent: 60 },
    { name: "JavaScript", level: "Intermediate", percent: 85 },
    { name: "Java", level: "Intermediate", percent: 85 },
    { name: "C, C++", level: "Intermediate", percent: 50 },
  ];

  const group2 = [
    { name: "Python", level: "Intermediate", percent: 85 },
    { name: "SQL", level: "Intermediate", percent: 65 },
    { name: "Laravel", level: "High", percent: 50 },
    { name: "YOLO Ultralytics", level: "Intermediate", percent: 50 },
    { name: "Streamlit", level: "Intermediate", percent: 85 },
    { name: "Docker", level: "Beginner", percent: 50 },
  ];

  const renderSkills = (skills) => (
    <div className="grid md:grid-cols-2 gap-6">
      {skills.map((skill, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.02 }}
          className="p-6 rounded-2xl bg-gray-800 shadow-md"
        >
          <div className="flex justify-between mb-2">
            <h3 className="font-semibold">{skill.name}</h3>
            <span className="text-sm text-gray-400">{skill.level}</span>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${skill.percent}%` }}
              transition={{ duration: 1 }}
              className="h-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
            ></motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section className="py-20 ">
      {/* GPA */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold">Skills & Academic</h2>
        <p className="text-gray-400 mt-2">Current GPA</p>
        <span className="text-4xl font-extrabold text-orange-400">
          <CountUp start={0} end={3.68} duration={3} decimals={2} />
        </span>
          <h2 className="text-3xl font-bold mt-4">University</h2>
        <p className="text-gray-200 mt-3">Binus University</p>
              <h2 className="text-3xl font-bold mt-4">Degree</h2>
        <p className="text-gray-200 mt-3">Computer Science </p>
      </div>

      {/* Skills */}
      <div className="max-w-5xl mx-auto space-y-12 px-6">
        <div>
          <h3 className="text-xl font-semibold mb-6">Frontend & Programming</h3>
          {renderSkills(group1)}
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-6">Backend, AI & Tools</h3>
          {renderSkills(group2)}
        </div>
      </div>
    </section>
  );
}
