import { Briefcase, BookOpen, Users, Target, Award, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  { icon: Briefcase, title: "Real-Time Projects", desc: "Work on live industry projects, not just theory." },
  { icon: BookOpen, title: "Industry Curriculum", desc: "Courses designed with current market requirements." },
  { icon: Lightbulb, title: "Practical Sessions", desc: "80% hands-on practice over theoretical lectures." },
  { icon: Users, title: "Small Batch Size", desc: "Personalized attention with limited students per batch." },
  { icon: Target, title: "Placement Guidance", desc: "Interview prep, resume building & job referrals." },
  { icon: Award, title: "Certification", desc: "Industry-recognized certificate upon completion." },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Why TestPro Academy</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
            Why Students Choose Us
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            We focus on making you industry-ready from day one with practical, project-based training.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-6 border border-border hover:border-secondary/40 transition-colors group"
            >
              <div className="w-11 h-11 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                <item.icon className="h-5 w-5 text-secondary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
