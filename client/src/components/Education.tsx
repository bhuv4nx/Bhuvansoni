import { Calendar, CheckCircle, Star, Award, BarChart3 } from "lucide-react";

export default function Education() {
  const focusAreas = [
    "Financial Accounting & Reporting",
    "Management Accounting",
    "Business Statistics & Analytics",
    "Corporate Finance",
    "Advanced Excel & Power BI",
  ];

  const achievements = [
    "Excellence in Financial Analysis",
    "Advanced Excel Certification",
    "Business Intelligence Projects",
    "US CMA Preparation",
  ];

  const educationItems = [
    {
      icon: Award,
      title: "US CMA",
      subtitle: "Certified Management Accountant",
      status: "In Process",
      institution: "Institute of Management Accountants (IMA)"
    },
    {
      icon: BarChart3,
      title: "Bachelor of Commerce (B.Com)",
      subtitle: "Finance & Accounting", 
      status: "In Process",
      institution: "SS JAIN SUBODH PG COLLEGE"
    },
  ];

  const certifications = [
    {
      icon: BarChart3,
      title: "Power BI Specialist",
      subtitle: "Business Intelligence & Analytics",
    },
  ];

  return (
    <section id="education" className="py-20" data-testid="education-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="education-title">
            Education
          </h2>
          <p className="text-xl text-gray-300" data-testid="education-subtitle">
            Academic foundation and professional development
          </p>
        </div>

        <div className="space-y-8">
          {/* Education Items */}
          {educationItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="bg-dark-primary rounded-2xl p-8 md:p-12 border border-dark-secondary section-transition hover-lift click-animation" data-testid={`education-item-${index}`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <IconComponent className="w-6 h-6 text-purple-400" />
                      <h3 className="text-2xl md:text-3xl font-semibold" data-testid={`education-title-${index}`}>
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-lg text-gray-300 font-medium" data-testid={`education-institution-${index}`}>
                      {item.institution}
                    </p>
                    <p className="text-gray-300" data-testid={`education-subtitle-${index}`}>
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="text-right mt-4 md:mt-0">
                    <div className="inline-flex items-center px-4 py-2 bg-dark-secondary rounded-full">
                      <span className="text-gray-300" data-testid={`education-status-${index}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Academic Focus */}
          <div className="bg-dark-primary rounded-2xl p-8 md:p-12 border border-dark-secondary section-transition hover-lift click-animation">

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xl font-medium gradient-text" data-testid="focus-areas-title">
                  Core Focus Areas
                </h4>
                <ul className="space-y-2 text-gray-300">
                  {focusAreas.map((area, index) => (
                    <li key={index} className="flex items-center" data-testid={`focus-area-${index}`}>
                      <CheckCircle className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-medium gradient-text" data-testid="achievements-title">
                  Key Achievements
                </h4>
                <ul className="space-y-2 text-gray-300">
                  {achievements.map((achievement, index) => (
                    <li key={index} className="flex items-center" data-testid={`achievement-${index}`}>
                      <Star className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
