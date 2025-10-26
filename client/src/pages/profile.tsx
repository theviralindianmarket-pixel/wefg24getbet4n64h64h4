import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Share2,
  Edit,
  Github,
  ExternalLink,
  Award,
  Calendar,
  BookOpen,
  Sparkles,
  Flame,
  Star,
  Users as UsersIcon,
  Zap
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Learner, Milestone, Achievement, Skill } from "@shared/schema";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import avatar1 from "@assets/generated_images/Learner_testimonial_avatar_1_41151c16.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const defaultSkillMatrixData = [
  { skill: "Frontend", value: 85 },
  { skill: "Backend", value: 70 },
  { skill: "Design", value: 60 },
  { skill: "DevOps", value: 45 },
  { skill: "Communication", value: 80 },
];

const milestones = [
  {
    skill: "React Hooks & Context",
    source: "Advanced React Course",
    date: "2025-01-15",
    reflection: "Mastered state management patterns and custom hooks. Built a complex dashboard application.",
    category: "Technical"
  },
  {
    skill: "System Design Principles",
    source: "System Design Interview Prep",
    date: "2024-12-20",
    reflection: "Learned scalability patterns, load balancing, and distributed systems concepts.",
    category: "Technical"
  },
  {
    skill: "UI/UX Best Practices",
    source: "Design Systems Workshop",
    date: "2024-11-10",
    reflection: "Understood accessibility, responsive design, and user-centered design principles.",
    category: "Creative"
  },
];

const achievementIcons: Record<string, any> = {
  "streak": Flame,
  "skills": Star,
  "community": UsersIcon,
  "speed": Zap,
};

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "Built a full-stack analytics dashboard with real-time data visualization using React and Node.js",
    thumbnail: null,
    githubUrl: "https://github.com/example/ecommerce-dashboard",
    demoUrl: "https://demo.example.com"
  },
  {
    title: "Learning Management System",
    description: "Developed a platform for course management with video streaming and progress tracking",
    thumbnail: null,
    githubUrl: "https://github.com/example/lms",
    demoUrl: null
  },
];

const testimonials = [
  {
    quote: "An incredible mentor who helped me understand complex React patterns.",
    author: "Sarah Chen",
    relationship: "Fellow Learner"
  },
  {
    quote: "Always willing to share knowledge and provide constructive feedback.",
    author: "Mike Johnson",
    relationship: "Study Partner"
  },
];

export default function Profile() {
  const { data: learners } = useQuery<Learner[]>({
    queryKey: ["/api/learners"],
  });

  const currentLearner = learners?.[0];

  const { data: skills } = useQuery<Skill[]>({
    queryKey: ["/api/learners", currentLearner?.id, "skills"],
    enabled: !!currentLearner,
  });

  const { data: milestones } = useQuery<Milestone[]>({
    queryKey: ["/api/learners", currentLearner?.id, "milestones"],
    enabled: !!currentLearner,
  });

  const { data: achievements } = useQuery<Achievement[]>({
    queryKey: ["/api/learners", currentLearner?.id, "achievements"],
    enabled: !!currentLearner,
  });

  const skillMatrixData = skills?.map(skill => ({
    skill: skill.skillName,
    value: skill.proficiency
  })) || defaultSkillMatrixData;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={avatar1} />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2" data-testid="text-profile-name">
                    {currentLearner?.name || "Learner"}
                  </h1>
                  <p className="text-lg text-muted-foreground mb-4" data-testid="text-profile-tagline">
                    {currentLearner?.tagline || "Learning Journey in Progress"}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" className="gap-2" data-testid="button-share-profile">
                      <Share2 className="h-4 w-4" />
                      Share Profile
                    </Button>
                    <Button variant="outline" className="gap-2" data-testid="button-edit-profile">
                      <Edit className="h-4 w-4" />
                      Edit Profile
                    </Button>
                  </div>
                </div>

                <div className="flex gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">{currentLearner?.totalHours || 0}</div>
                    <div className="text-sm text-muted-foreground">Hours</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">{currentLearner?.skillsUnlocked || 0}</div>
                    <div className="text-sm text-muted-foreground">Skills</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-success">{currentLearner?.currentStreak || 0}</div>
                    <div className="text-sm text-muted-foreground">Streak</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Skill Matrix */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle>Skill Matrix</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={skillMatrixData}>
                      <PolarGrid strokeDasharray="3 3" />
                      <PolarAngleAxis dataKey="skill" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar
                        name="Proficiency"
                        dataKey="value"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.6}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
                  {skillMatrixData.map((skill) => (
                    <div key={skill.skill} className="text-center">
                      <div className="text-sm font-medium mb-1">{skill.skill}</div>
                      <div className="text-2xl font-bold text-primary">{skill.value}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements?.slice(0, 4).map((achievement, index) => {
                  const IconComponent = achievementIcons[achievement.badgeType] || Star;
                  return (
                    <div
                      key={achievement.id}
                      className="p-3 rounded-lg border hover-elevate transition-all"
                      data-testid={`item-achievement-${index}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-primary">
                          <IconComponent className="h-8 w-8" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-sm mb-1">
                            {achievement.title}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {achievement.description}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Learning Journey Summary */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Learning Journey
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {milestones?.map((milestone, index) => (
                  <div key={milestone.id} className="relative pl-8 pb-8 border-l-2 border-primary/30 last:pb-0" data-testid={`milestone-${index}`}>
                    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>

                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{milestone.skillLearned}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(milestone.completionDate).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                      </div>
                      <Badge variant="secondary">{milestone.category}</Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      Learned through: <span className="font-medium text-foreground">{milestone.howLearned}</span>
                    </p>

                    {milestone.reflectionNotes && (
                      <p className="text-sm italic">
                        "{milestone.reflectionNotes}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border hover-elevate transition-all"
                    data-testid={`project-${index}`}
                  >
                    <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.description}
                    </p>

                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <Button variant="outline" size="sm" className="gap-2" data-testid={`button-github-${index}`}>
                          <Github className="h-4 w-4" />
                          GitHub
                        </Button>
                      )}
                      {project.demoUrl && (
                        <Button variant="outline" size="sm" className="gap-2" data-testid={`button-demo-${index}`}>
                          <ExternalLink className="h-4 w-4" />
                          Demo
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Testimonials & Endorsements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="p-4 rounded-lg bg-muted/30" data-testid={`testimonial-${index}`}>
                    <p className="text-sm italic mb-3">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-2">
                      <div>
                        <div className="font-semibold text-sm">{testimonial.author}</div>
                        <div className="text-xs text-muted-foreground">{testimonial.relationship}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              <div className="text-center">
                <Button variant="outline" className="gap-2" data-testid="button-invite-friends">
                  <Sparkles className="h-4 w-4" />
                  Invite Friends to Upnise
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
