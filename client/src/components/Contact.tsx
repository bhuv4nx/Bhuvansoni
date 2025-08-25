import { Mail, Phone, MapPin, Linkedin, FileText, Users, Target, Briefcase } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "Bhuvansoni011@gmail.com",
      href: "mailto:Bhuvansoni011@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8000259851",
      href: "tel:+918000259851",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Jaipur, Rajasthan",
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Bhuvan-Soni-011",
      href: "https://linkedin.com/in/Bhuvan-Soni-011",
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/Bhuvan-Soni-011",
      label: "LinkedIn: Bhuvan-Soni-011",
    },
    {
      icon: FileText,
      href: "#",
      label: "Resume",
    },
  ];

  const focusAreas = [
    {
      icon: Users,
      title: "Internship Opportunities",
      description: "Seeking internships in financial analysis, data visualization, and business intelligence roles. Connect with me on LinkedIn to discuss opportunities."
    },
    {
      icon: Target,
      title: "Professional Development",
      description: "Open to collaborations on Excel modeling projects and Power BI dashboard development. Follow my LinkedIn for updates on projects."
    },
    {
      icon: Briefcase,
      title: "Career Opportunities",
      description: "Interested in entry-level positions in finance, accounting, and data analysis sectors. Reach out via LinkedIn for professional networking."
    }
  ];

  return (
    <section id="contact" className="py-20" data-testid="contact-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="contact-title">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300" data-testid="contact-subtitle">
            Ready to connect and explore opportunities
          </p>
        </div>

        <div className="space-y-8">
          {/* Professional Focus Areas */}
          <div className="bg-dark-primary rounded-2xl p-8 md:p-12 border border-dark-secondary section-transition hover-lift click-animation">
            <h3 className="text-2xl font-semibold mb-8 text-center" data-testid="focus-areas-title">
              Professional Focus Areas
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {focusAreas.map((area, index) => {
                const IconComponent = area.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-6 bg-dark-secondary rounded-lg click-animation"
                    data-testid={`focus-area-${index}`}
                  >
                    <IconComponent className="w-12 h-12 text-purple-400 mb-4 mx-auto" />
                    <h4 className="text-lg font-medium mb-2">{area.title}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{area.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-dark-primary rounded-2xl p-8 md:p-12 border border-dark-secondary section-transition hover-lift click-animation">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6" data-testid="contact-info-title">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((info, index) => {
                      const IconComponent = info.icon;
                      const content = (
                        <div className="flex items-center space-x-4" data-testid={`contact-info-${index}`}>
                          <div className="w-12 h-12 bg-dark-secondary rounded-lg flex items-center justify-center">
                            <IconComponent className="w-5 h-5 text-purple-400" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-300">{info.label}</p>
                            <p className="font-medium">{info.value}</p>
                          </div>
                        </div>
                      );

                      return info.href ? (
                        <a
                          key={index}
                          href={info.href}
                          className="block hover:opacity-80 transition-opacity"
                        >
                          {content}
                        </a>
                      ) : (
                        <div key={index}>{content}</div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4" data-testid="social-profiles-title">
                    Professional Profiles
                  </h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((link, index) => {
                      const IconComponent = link.icon;
                      return (
                        <a
                          key={index}
                          href={link.href}
                          className="w-12 h-12 bg-dark-secondary hover:bg-gradient-to-b hover:from-black hover:to-purple-600 rounded-lg flex items-center justify-center transition-colors"
                          aria-label={link.label}
                          data-testid={`social-link-${index}`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-2xl font-semibold mb-4" data-testid="connect-title">
                    Let's Connect
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    I'm always interested in discussing opportunities in finance, data analysis, and business intelligence. 
                    Connect with me on LinkedIn or reach out through the contact information above.
                  </p>
                  <div className="text-center">
                    <span className="inline-block text-6xl mb-4">💼</span>
                    <p className="gradient-text font-semibold text-lg">
                      Open to Internships & Opportunities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
