import {Briefcase, Code, User} from "lucide-react";

export const AboutSection = () => {
    return(
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="container mx=auto max-w-5xl">
                <h2 className="text-3xl md:tet-4xl font-bold mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">

                  <h3 className="text-2xl font-semibold">Computer Engineer Specializing in Machine Learning & AI</h3>

                  <p className="text-muted-foreground ">
         I'm a Computer Engineering student currently working as a Machine Learning and Python Intern.
I develop data-driven solutions, explore ML algorithms, and build projects using Python, Pandas, and scikit-learn.


                  </p >
                  <p className="text-muted-foreground ">
                      I'm passionate about applying ML techniques to data-driven projects and growing as a future AI engineer.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                      <a href="#contact" className="cosmic-button">
                          {" "}
                          Get In Touch
                      </a>


                        <a href="" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">

                          Download CV
                      </a>
                  </div>

              </div>

              <div className="grid grid-cols-1  gap-6">
                  <div className="gradient-border p-6 card-hover">
                      <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-primary/10">
                              <Code className="h-6 w-6 text-primary"/>
                          </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Machine Learning</h4>
                                    <p className="text-muted-foreground">
                                        {" "}
                                        Creating smart, data-driven applications with Machine Learning and Python.
                                    </p>

                                </div>
                      </div>
                  </div>
                  <div className="gradient-border p-6 card-hover">
                      <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-primary/10">
                              <User className="h-6 w-6 text-primary"/>
                          </div>
                              <div className="text-left">
                                  <h4 className="font-semibold text-lg">Web Development</h4>
                                  <p className="text-muted-foreground">
                                      {" "}
                                      Building responsive and user-friendly websites using modern web technologies.
                                  </p>

                              </div>
                      </div>
                  </div>
                  <div className="gradient-border p-6 card-hover">
                      <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-primary/10">
                              <Briefcase className="h-6 w-6 text-primary"/>
                          </div>

                          <div className="text-left">
                                <h4 className="font-semibold text-lg">Project Management</h4>
                                <p className="text-muted-foreground">
                                    {" "}
                                  Managing and developing machine learning projects from data preprocessing to model deployment using Python.
                                </p>

                            </div>
                      </div>
                  </div>


              </div>
          </div>
            </div>

        </section>
    )
}