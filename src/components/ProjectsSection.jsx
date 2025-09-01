import { ArrowRight, Github } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "./ui/dialog";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "NGO data project",
    description: "Structuring and modernizing of organization data.",
    details:"A real life project that structured and modernize data collection, storage and analysis and visualization for an international NGO making the already existing structure more efficient, effective and sustainable to carry on for more years.",
    image: "/projects/project1.png",
    tags: ["biquery", "advance exel", "Sql"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Data/analytical engineering",
    description:
      "Competitor analytics dashboard with engineering, modelling, visualization and deployment for stakeholder.",
    details:
      "Built with TypeScript and Next.js, this dashboard uses D3.js for complex data visualizations and supports real-time filtering.",
    image: "/projects/project2.png",
    tags: ["Python", "Python", "dbt cloud", "Airflow", "GCP - cloud storage biqquery"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Data for fintech operation",
    description:
      "Full-featured e-commerce platform with user authentication and payment processing.",
    details:
      "This platform integrates Stripe for payments, Node.js for backend APIs, and React for a seamless user experience.",
    image: "/projects/project3.png",
    tags: ["Power Bi", "Metabse", "Sql", "Clickhouse"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    {/* View Details Modal */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <button className="text-foreground/80 hover:text-primary transition-colors duration-300 text-sm font-medium underline">
                          View Details
                        </button>
                      </DialogTrigger>

                      <DialogContent
                        className="
                          w-full h-full max-w-full rounded-none 
                          sm:rounded-lg sm:max-w-3xl sm:h-auto
                          p-0 overflow-hidden
                        "
                      >
                        <motion.div
                          initial={{ y: "100%" }}
                          animate={{ y: 0 }}
                          exit={{ y: "100%" }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="w-full h-full bg-background sm:rounded-lg sm:h-auto sm:p-6 p-4"
                        >
                          <DialogHeader>
                            <DialogTitle>{project.title}</DialogTitle>
                            <DialogDescription>
                              {project.description}
                            </DialogDescription>
                          </DialogHeader>

                          <div className="mt-4 space-y-3 overflow-y-auto max-h-[70vh] sm:max-h-[80vh] pr-2">
                            <p>
                              <strong>How it was built:</strong>{" "}
                              {project.details ??
                                "Details will be added soon."}
                            </p>
                            <img
                              src={project.image}
                              alt={project.title}
                              className="rounded-lg shadow-md w-full max-h-[300px] object-cover"
                            />
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                className="text-primary underline block"
                              >
                                Live Demo
                              </a>
                            )}
                          </div>
                        </motion.div>
                      </DialogContent>
                    </Dialog>

                    {/* Github Link */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/machadop1407"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
