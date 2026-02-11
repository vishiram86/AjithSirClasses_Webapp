import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, Clock, Users, Monitor, ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const courseModules = [
  "Introduction to Software Testing",
  "Software Development Life Cycle (SDLC)",
  "Software Testing Life Cycle (STLC)",
  "Test Case Design Techniques",
  "Test Case Writing & Execution",
  "Defect Life Cycle Management",
  "ALM (Quality Center) - Hands-on",
  "Jira for Bug Tracking - Hands-on",
  "Real-Time Project Work",
  "Interview Preparation & Mock Interviews",
  "Resume Building & Job Referrals",
];

const details = [
  { icon: Clock, label: "Duration", value: "8 Weeks (Weekend/Weekday batches)" },
  { icon: Monitor, label: "Mode", value: "Online & Offline available" },
  { icon: Users, label: "Batch Size", value: "Max 15 students" },
  { icon: BookOpen, label: "Tools Covered", value: "ALM (Quality Center), Jira" },
];

const CourseDetails = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Course Details</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Manual Testing Masterclass
            </h1>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              A comprehensive program designed for freshers, non-IT graduates, and career switchers 
              who want to build a strong foundation in manual software testing with real-time project experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {details.map((d) => (
                <div key={d.label} className="bg-card rounded-lg border border-border p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-md bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <d.icon className="h-4 w-4 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{d.label}</p>
                    <p className="text-sm font-medium text-card-foreground">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="font-display text-xl font-bold text-foreground mb-4">Course Curriculum</h2>
            <div className="space-y-3 mb-10">
              {courseModules.map((mod, i) => (
                <motion.div
                  key={mod}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 bg-card rounded-lg border border-border p-3"
                >
                  <div className="w-7 h-7 rounded-full bg-secondary/10 flex items-center justify-center text-xs font-bold text-secondary flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-sm text-card-foreground">{mod}</span>
                </motion.div>
              ))}
            </div>

            <div className="bg-muted/50 rounded-xl p-6 border border-border mb-10">
              <h3 className="font-display font-semibold text-foreground mb-2">Who Can Join?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {["Fresh graduates from any stream", "Non-IT professionals looking to switch careers", "Working professionals seeking QA roles", "Anyone interested in software quality assurance"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                  Enroll Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="gap-2">
                  Book Free Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CourseDetails;
