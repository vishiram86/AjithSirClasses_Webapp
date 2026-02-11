import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface CourseCardProps {
  title: string;
  description: string;
  duration: string;
  topics: string[];
  mode: string;
  index?: number;
}

const CourseCard = ({ title, description, duration, topics, mode, index = 0 }: CourseCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 group"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
          <span className="text-secondary text-xl font-bold font-display">QA</span>
        </div>
        <div>
          <h3 className="font-display font-bold text-lg text-card-foreground">{title}</h3>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {duration}</span>
            <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {mode}</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-5">{description}</p>

      <ul className="space-y-2 mb-6">
        {topics.map((topic) => (
          <li key={topic} className="flex items-start gap-2 text-sm text-card-foreground">
            <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0 mt-0.5" />
            <span>{topic}</span>
          </li>
        ))}
      </ul>

      <Link to="/courses/manual-testing">
        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
          View Details <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </motion.div>
  );
};

export default CourseCard;
