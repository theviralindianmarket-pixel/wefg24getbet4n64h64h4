import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/theme-provider";
import { Download, Save, Target, Zap, Moon, Sun } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const learningGoals = [
  "Frontend Development",
  "Backend Development",
  "Full Stack",
  "UI/UX Design",
  "Data Science",
  "Machine Learning",
  "DevOps",
  "Mobile Development",
];

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [selectedGoals, setSelectedGoals] = useState(["Frontend Development", "Full Stack"]);
  const [learningPace, setLearningPace] = useState("casual");
  const [notifications, setNotifications] = useState({
    dailyReminders: true,
    milestones: true,
    community: false,
    weeklyDigest: true,
  });

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal)
        ? prev.filter((g) => g !== goal)
        : [...prev, goal]
    );
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-lg text-muted-foreground">
            Customize your learning experience
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Learning Goals */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Learning Goals
                </CardTitle>
                <CardDescription>
                  Select the skills and topics you're interested in learning
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {learningGoals.map((goal) => (
                    <Badge
                      key={goal}
                      variant={selectedGoals.includes(goal) ? "default" : "outline"}
                      className="cursor-pointer hover-elevate active-elevate-2 transition-all px-4 py-2"
                      onClick={() => toggleGoal(goal)}
                      data-testid={`badge-goal-${goal.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {goal}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Learning Pace */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Learning Pace
                </CardTitle>
                <CardDescription>
                  Choose how intensively you want to learn
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={learningPace} onValueChange={setLearningPace}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-4 rounded-lg border hover-elevate transition-all">
                      <RadioGroupItem value="casual" id="casual" data-testid="radio-casual" />
                      <Label htmlFor="casual" className="flex-1 cursor-pointer">
                        <div className="font-semibold">Casual</div>
                        <div className="text-sm text-muted-foreground">
                          Learn at your own pace, 1-2 hours per week
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-4 rounded-lg border hover-elevate transition-all">
                      <RadioGroupItem value="moderate" id="moderate" data-testid="radio-moderate" />
                      <Label htmlFor="moderate" className="flex-1 cursor-pointer">
                        <div className="font-semibold">Moderate</div>
                        <div className="text-sm text-muted-foreground">
                          Consistent learning, 3-5 hours per week
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-4 rounded-lg border hover-elevate transition-all">
                      <RadioGroupItem value="intense" id="intense" data-testid="radio-intense" />
                      <Label htmlFor="intense" className="flex-1 cursor-pointer">
                        <div className="font-semibold">Intense</div>
                        <div className="text-sm text-muted-foreground">
                          Deep focus, 6+ hours per week
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </motion.div>

          {/* Theme */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>
                  Customize how Upnise looks on your device
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {theme === "light" ? (
                      <Sun className="h-5 w-5 text-accent" />
                    ) : (
                      <Moon className="h-5 w-5 text-primary" />
                    )}
                    <div>
                      <div className="font-medium">Theme</div>
                      <div className="text-sm text-muted-foreground">
                        Currently: {theme === "light" ? "Light" : "Dark"}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant={theme === "light" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTheme("light")}
                      data-testid="button-theme-light"
                    >
                      Light
                    </Button>
                    <Button
                      variant={theme === "dark" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTheme("dark")}
                      data-testid="button-theme-dark"
                    >
                      Dark
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  Manage how and when you receive updates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Daily Reminders</div>
                    <div className="text-sm text-muted-foreground">
                      Get reminded to continue your learning streak
                    </div>
                  </div>
                  <Switch
                    checked={notifications.dailyReminders}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, dailyReminders: checked })
                    }
                    data-testid="switch-daily-reminders"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Milestone Achievements</div>
                    <div className="text-sm text-muted-foreground">
                      Celebrate when you unlock new skills and badges
                    </div>
                  </div>
                  <Switch
                    checked={notifications.milestones}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, milestones: checked })
                    }
                    data-testid="switch-milestones"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Community Updates</div>
                    <div className="text-sm text-muted-foreground">
                      Get notified about posts and interactions
                    </div>
                  </div>
                  <Switch
                    checked={notifications.community}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, community: checked })
                    }
                    data-testid="switch-community"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Weekly Digest</div>
                    <div className="text-sm text-muted-foreground">
                      Summary of your weekly progress and insights
                    </div>
                  </div>
                  <Switch
                    checked={notifications.weeklyDigest}
                    onCheckedChange={(checked) =>
                      setNotifications({ ...notifications, weeklyDigest: checked })
                    }
                    data-testid="switch-weekly-digest"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Export Profile */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Export Learning Profile</CardTitle>
                <CardDescription>
                  Download your learning journey as a professional resume
                </CardDescription>
              </CardHeader>
              <CardContent className="flex gap-3">
                <Button variant="outline" className="gap-2" data-testid="button-export-pdf">
                  <Download className="h-4 w-4" />
                  Export as PDF
                </Button>
                <Button variant="outline" className="gap-2" data-testid="button-copy-link">
                  Copy Shareable Link
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Save Settings */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.6 }}
            className="flex justify-end gap-3"
          >
            <Button variant="outline" data-testid="button-cancel">Cancel</Button>
            <Button className="gap-2" data-testid="button-save-settings">
              <Save className="h-4 w-4" />
              Save Settings
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
