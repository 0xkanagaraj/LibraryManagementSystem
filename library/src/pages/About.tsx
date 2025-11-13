import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Github } from "lucide-react";

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Project Lead & Frontend Developer",
    description: "Computer Science major specializing in web development and UI/UX design.",
    email: "sarah.j@university.edu",
  },
  {
    name: "Michael Chen",
    role: "Backend Developer",
    description: "Software Engineering student focused on database management and API development.",
    email: "michael.c@university.edu",
  },
  {
    name: "Emily Rodriguez",
    role: "UI/UX Designer",
    description: "Design & Technology student passionate about creating intuitive user experiences.",
    email: "emily.r@university.edu",
  },
  {
    name: "David Patel",
    role: "Full Stack Developer",
    description: "Computer Science student with expertise in both frontend and backend technologies.",
    email: "david.p@university.edu",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-12">
        {/* Project Overview */}
        <div className="max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold mb-4 text-center">About LibraryHub</h1>
          <p className="text-lg text-muted-foreground text-center mb-8">
            A College Group Project
          </p>
          
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                LibraryHub is a comprehensive library management system designed to modernize the way 
                educational institutions manage their book collections. This project aims to provide 
                an intuitive, user-friendly platform that makes it easy for students and faculty to 
                browse, search, and borrow books.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Developed as part of our Software Engineering coursework, this project demonstrates 
                our understanding of full-stack web development, database management, and user 
                experience design principles.
              </p>
              <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                <h3 className="font-semibold mb-2">Key Features</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Real-time book availability tracking</li>
                  <li>Advanced search and filtering capabilities</li>
                  <li>User-friendly interface for all age groups</li>
                  <li>Responsive design for mobile and desktop</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-2 text-center">Meet Our Team</h2>
          <p className="text-muted-foreground text-center mb-8">
            The students behind LibraryHub
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                      <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                      <p className="text-sm text-muted-foreground mb-3">{member.description}</p>
                      <div className="flex items-center gap-3">
                        <a 
                          href={`mailto:${member.email}`}
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="Email"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                        <a 
                          href="#"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="LinkedIn"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                        <a 
                          href="#"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="GitHub"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Project Info */}
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Project Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Course</p>
                  <p className="font-semibold">Software Engineering</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Semester</p>
                  <p className="font-semibold">Fall 2024</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Institution</p>
                  <p className="font-semibold">University Name</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-muted-foreground">
                  This project is part of our academic curriculum and demonstrates our collaborative 
                  development skills and technical knowledge.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t py-8 mt-12">
        <div className="container text-center text-muted-foreground">
          <p>&copy; 2024 LibraryHub. A College Group Project.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
