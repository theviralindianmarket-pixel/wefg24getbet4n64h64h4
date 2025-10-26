import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Clock, 
  Target, 
  Flame, 
  TrendingUp, 
  BookOpen,
  Plus,
  ChevronRight,
  Sparkles,
  Trophy,
  Zap
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import type { Learner, LearningJourney } from "@shared/schema";
import avatar1 from "@assets/generated_images/Learner_testimonial_avatar_1_41151c16.png";
import avatar2 from "@assets/generated_images/Learner_testimonial_avatar_2_5d16c4fe.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const quotes = [
  "The journey of a thousand miles begins with a single step.",
  "Education is the most powerful weapon which you can use to change the world.",
  "Live as if you were to die tomorrow. Learn as if you were to live forever.",
  "An investment in knowledge pays the best interest.",
];

const DEFAULT_LEARNER_ID = "default";

const badgeIcons: Record<number, { icon: any; text: string }> = {
  0: { icon: Flame, text: "Hot" },
  1: { icon: BookOpen, text: "In Progress" },
  2: { icon: Trophy, text: "Almost Done" },
  3: { icon: Sparkles, text: "New" }
};

const recommendations = [
  {
    title: "Advanced TypeScript",
    relevance: 95,
    time: "12 hours",
    category: "Frontend"
  },
  {
    title: "System Design",
    relevance: 88,
    time: "8 hours",
    category: "Architecture"
  },
  {
    title: "GraphQL Mastery",
    relevance: 82,
    time: "10 hours",
    category: "Backend"
  }
];

const progressData = [
  { name: "Completed", value: 68, fill: "hsl(var(--primary))" },
  { name: "Remaining", value: 32, fill: "hsl(var(--muted))" }
];

export default function Dashboard() {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  const { data: learners } = useQuery<Learner[]>({
    queryKey: ["/api/learners"],
  });

  const currentLearner = learners?.[0];

  const { data: learningJourneys, isLoading: journeysLoading } = useQuery<LearningJourney[]>({
    queryKey: ["/api/learners", currentLearner?.id, "journeys"],
    enabled: !!currentLearner,
  });

  const { data: allLearners } = useQuery<Learner[]>({
    queryKey: ["/api/learners"],
  });

  const topLearners = allLearners
    ?.sort((a, b) => b.points - a.points)
    .slice(0, 3)
    .map((learner, index) => ({
      name: learner.name,
      points: learner.points,
      skills: ["React", "Node.js"],
      avatar: index % 2 === 0 ? avatar1 : avatar2,
      country: learner.country || "Unknown"
    })) || [];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Greeting Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2" data-testid="text-greeting">
            Welcome back, {currentLearner?.name || "Learner"}
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-progress-summary">
            You're {currentLearner?.progressPercentage || 0}% through your current learning goals
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <Card className="hover-elevate transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="text-total-hours">{currentLearner?.totalHours || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">+12 this week</p>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-skills-unlocked">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skills Unlocked</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" data-testid="text-skills-unlocked">{currentLearner?.skillsUnlocked || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">+3 new this month</p>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-current-streak">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
              <Flame className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent" data-testid="text-current-streak">{currentLearner?.currentStreak || 0} days</div>
              <p className="text-xs text-muted-foreground mt-1">Keep it up!</p>
            </CardContent>
          </Card>

          <Card className="hover-elevate transition-all" data-testid="card-overall-progress">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success" data-testid="text-overall-progress">{currentLearner?.progressPercentage || 0}%</div>
              <p className="text-xs text-muted-foreground mt-1">On track</p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Progress Chart */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={progressData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {progressData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-center mt-4">
                  <div className="text-4xl font-bold">{currentLearner?.progressPercentage || 0}%</div>
                  <p className="text-sm text-muted-foreground">of your goals completed</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quote of the Day */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="h-full bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Quote of the Day
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center h-32">
                <p className="text-xl font-medium text-center italic" data-testid="text-quote">
                  "{randomQuote}"
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Learning Journey Timeline */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Your Learning Journey</h2>
            <Button variant="outline" size="sm" className="gap-2" data-testid="button-view-all-journeys">
              View All <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <ScrollArea className="w-full">
            <div className="flex gap-4 pb-4">
              {journeysLoading && <div className="text-muted-foreground">Loading journeys...</div>}
              {learningJourneys?.map((journey, index) => {
                const badgeIcon = badgeIcons[index % Object.keys(badgeIcons).length];
                const BadgeIconComponent = badgeIcon.icon;
                
                return (
                  <Card
                    key={journey.id}
                    className="min-w-[320px] hover-elevate active-elevate-2 transition-all cursor-pointer"
                    data-testid={`card-journey-${journey.id}`}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg">{journey.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold">{journey.completionPercentage}%</span>
                        </div>
                        <Progress value={journey.completionPercentage} />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {journey.skillTags?.map((skill) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Badge variant="outline" className="text-xs gap-1">
                          <BadgeIconComponent className="h-3 w-3" />
                          {badgeIcon.text}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </motion.div>

        {/* Recommendations and Community */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recommendations */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Recommended for You</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg hover-elevate border transition-all"
                    data-testid={`item-recommendation-${index}`}
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">{rec.title}</h4>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{rec.time}</span>
                        <Badge variant="secondary" className="text-xs">
                          {rec.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-sm font-semibold text-primary">
                        {rec.relevance}% match
                      </div>
                      <Button size="sm" variant="outline" data-testid={`button-add-path-${index}`}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Community Highlights */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Top Learners This Week</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topLearners.map((learner, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-3 rounded-lg hover-elevate transition-all"
                    data-testid={`item-top-learner-${index}`}
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/20 text-primary font-bold">
                      #{index + 1}
                    </div>
                    <Avatar>
                      <AvatarImage src={learner.avatar} />
                      <AvatarFallback>{learner.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-semibold flex items-center gap-2">
                        {learner.name}
                        <span className="text-lg">{learner.country}</span>
                      </div>
                      <div className="flex gap-1 mt-1">
                        {learner.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-accent">{learner.points}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
