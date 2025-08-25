export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center pt-20"
      data-testid="hero-section"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold" data-testid="hero-title">
              <span className="gradient-text">Bhuvan</span>
              <span className="text-white"> Soni</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light" data-testid="hero-subtitle">
              US CMA Candidate & Financial Analyst
            </p>
            <p className="text-lg text-gray-400" data-testid="hero-location">
              Jaipur, Rajasthan
            </p>
          </div>

          <div className="bg-dark-primary rounded-2xl p-8 md:p-12 border border-dark-secondary section-transition hover-lift">
            <div className="max-w-4xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-semibold mb-8" data-testid="about-title">
                About Me
              </h2>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="space-y-4">
                  <h3 className="text-xl font-medium gradient-text" data-testid="academic-background-title">
                    Academic Background
                  </h3>
                  <p className="text-gray-300 leading-relaxed" data-testid="academic-background-text">
                    Currently pursuing US CMA (Certified Management Accountant) certification with focus on strategic financial management.
                    Also studying Bachelor of Commerce (B.Com) at SS JAIN SUBODH PG COLLEGE (2025-2028) to build foundational business knowledge.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-medium gradient-text" data-testid="professional-journey-title">
                    Professional Journey
                  </h3>
                  <p className="text-gray-300 leading-relaxed" data-testid="professional-journey-text">
                    Dedicated to achieving US CMA certification and mastering management accounting principles. 
                    Specialized in advanced Excel modeling, Power BI visualizations, and financial planning & analysis.
                    Passionate about transforming data into strategic business insights and seeking internship opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
