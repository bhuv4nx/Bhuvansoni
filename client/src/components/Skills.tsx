import { FileSpreadsheet, BarChart3, Award, Calculator, TrendingUp, Database, FileText } from "lucide-react";

export default function Skills() {
  const mainSkills = [
    {
      icon: FileSpreadsheet,
      title: "Microsoft Excel",
      description: "Advanced VLOOKUP functions, pivot tables, macros automation, complex financial formulas, and comprehensive data analysis for business intelligence.",
      tags: ["VLOOKUP", "Pivot Tables", "Macros"],
    },
    {
      icon: BarChart3,
      title: "Power BI",
      description: "Interactive dashboard creation using DAX functions, advanced data visualization, business intelligence reporting, and KPI tracking for data-driven decision making.",
      tags: ["DAX", "Dashboards"],
    },
    {
      icon: Award,
      title: "US CMA",
      description: "Pursuing Certified Management Accountant certification focusing on financial planning, analysis, control, and decision support for management.",
      tags: ["In Progress"],
    },
  ];

  const coreCompetencies = [
    { icon: Calculator, title: "Financial Analysis" },
    { icon: TrendingUp, title: "Budget Planning" },
    { icon: Database, title: "Data Management" },
    { icon: FileText, title: "Financial Reporting" },
  ];

  return (
    <section id="skills" className="py-20" data-testid="skills-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="skills-title">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-300" data-testid="skills-subtitle">
            Specialized expertise in financial analysis and business intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {mainSkills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={index}
                className="bg-dark-primary rounded-xl p-8 border border-dark-secondary section-transition hover-lift click-animation"
                data-testid={`skill-card-${index}`}
              >
                <div className="text-center space-y-4">
                  <div className="text-4xl mb-4">
                    <IconComponent className="w-12 h-12 mx-auto text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-semibold" data-testid={`skill-title-${index}`}>
                    {skill.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed" data-testid={`skill-description-${index}`}>
                    {skill.description}
                  </p>
                  <div className="flex justify-center space-x-2 mt-4">
                    {skill.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 rounded-full text-sm ${
                          tag === "In Progress"
                            ? "bg-gradient-to-b from-black to-purple-600 text-white"
                            : "bg-dark-secondary"
                        }`}
                        data-testid={`skill-tag-${index}-${tagIndex}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Core Competencies */}
        <div className="mt-16 bg-dark-primary rounded-2xl p-8 border border-dark-secondary">
          <h3 className="text-2xl font-semibold text-center mb-8" data-testid="core-competencies-title">
            Core Competencies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {coreCompetencies.map((competency, index) => {
              const IconComponent = competency.icon;
              return (
                <div
                  key={index}
                  className="text-center p-4 bg-dark-secondary rounded-lg click-animation"
                  data-testid={`competency-${index}`}
                >
                  <IconComponent className="w-8 h-8 text-purple-400 mb-2 mx-auto" />
                  <p className="text-sm font-medium">{competency.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
