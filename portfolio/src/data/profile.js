/*
 * Personal details shown on the Home page and in the footer.
 * Edit content here — the components only handle layout.
 */
export const profile = {
  name: "Rishank Singh",
  firstName: "Rishank",
  photo: "/rishank.jpeg",
  photoAlt: "Rishank - Full Stack Developer & IoT Enthusiast",
  status: "Open to Opportunities",
  motto: "Always learning. Always building. Always improving.",

  // Small tags under the bio on the Home page
  coreSkills: ["React.js", "Node.js", "MongoDB", "Express.js", "C++ (DSA)", "IoT & Arduino"],

  // Rendered as a JavaScript object inside the "developer.js" terminal
  developerObject: {
    name: "Rishank",
    current: "B.Tech Computer Science",
    skills: ["React", "Node.js", "MongoDB", "Express", "IoT", "C++"],
    passion: "Exploring technology & building products with it",
  },

  // Stat cards on the Home page
  highlights: [
    { value: "9.2", label: "First-Year CGPA", caption: "Strong Academic Record" },
    { value: "94,662", label: "JEE Main Rank", caption: "Top Percentile" },
    { value: "MERN Stack", label: "Full-Stack Dev", caption: "Interactive Web Apps" },
    { value: "C++ & IoT", label: "Problem Solving", caption: "Hardware & Data Structures" },
  ],
};
