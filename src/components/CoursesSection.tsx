import CourseCard from "./CourseCard";
import { motion } from "framer-motion";

const courses = [
  {
    title: "Manual Testing Masterclass",
    description: "Complete manual testing course covering fundamentals to advanced concepts with real-time project experience.",
    duration: "8 Weeks",
    mode: "Online / Offline",
    topics: [
      "Fundamentals of Software Testing",
      "SDLC & STLC",
      "Test Case Writing & Execution",
      "Defect Life Cycle",
      "Hands-on ALM (Quality Center)",
      "Jira for Bug Tracking",
      "Real-time Project Exposure",
      "Interview Preparation & Resume Support",
    ],
  },
];

const CoursesSection = () => {
  return (
    <section id="courses" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Our Courses</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
            Industry-Ready Training Programs
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Practical, hands-on courses designed to get you job-ready in the software testing industry.
          </p>
        </motion.div>

        <div className="max-w-xl mx-auto">
          {courses.map((course, i) => (
            <CourseCard key={course.title} {...course} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
