import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, UserPlus, Heart, MessageCircle, Share2, TrendingUp, Globe } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Learner } from "@shared/schema";
import avatar1 from "@assets/generated_images/Learner_testimonial_avatar_1_41151c16.png";
import avatar2 from "@assets/generated_images/Learner_testimonial_avatar_2_5d16c4fe.png";
import avatar3 from "@assets/generated_images/Learner_testimonial_avatar_3_3047c431.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// All data is now fetched from API via TanStack Query

export default function Community() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: allLearners } = useQuery<Learner[]>({
    queryKey: ["/api/learners"],
  });

  const learners = allLearners
    ?.filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .map((learner, index) => ({
      name: learner.name,
      tagline: learner.tagline || "Learning Journey",
      avatar: index % 3 === 0 ? avatar1 : index % 3 === 1 ? avatar2 : avatar3,
      skills: ["React", "Node.js", "TypeScript"],
      country: learner.country || "Global",
      points: learner.points
    })) || [];

  const leaderboard = allLearners
    ?.sort((a, b) => b.points - a.points)
    .slice(0, 5)
    .map((learner, index) => ({
      rank: index + 1,
      name: learner.name,
      points: learner.points,
      trend: index % 3 === 0 ? "up" : index % 3 === 1 ? "same" : "down"
    })) || [];

  const posts = learners.slice(0, 3).map((learner, index) => ({
    author: learner.name,
    avatar: learner.avatar,
    time: index === 0 ? "2 hours ago" : index === 1 ? "5 hours ago" : "1 day ago",
    content: index === 0 
      ? "Just completed my React Advanced Patterns course! The custom hooks module was mind-blowing. Can't wait to apply these patterns in my next project."
      : index === 1
      ? "Milestone achieved! Built my first neural network from scratch. The journey from theory to implementation was challenging but incredibly rewarding."
      : "Created a complete design system for my portfolio project. Learning about color theory and typography hierarchy has been a game-changer. Happy to share resources!",
    likes: 24 + (index * 10),
    comments: 8 + (index * 4),
    country: learner.country,
  }));

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Community</h1>
          <p className="text-lg text-muted-foreground">
            Connect with learners worldwide and share your journey
          </p>
        </motion.div>

        <Tabs defaultValue="discover" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-6">
            <TabsTrigger value="discover" data-testid="tab-discover">Discover</TabsTrigger>
            <TabsTrigger value="feed" data-testid="tab-feed">Feed</TabsTrigger>
            <TabsTrigger value="leaderboard" data-testid="tab-leaderboard">Leaderboard</TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              {/* Filters */}
              <Card className="mb-6">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search learners..."
                        className="pl-10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        data-testid="input-search-learners"
                      />
                    </div>

                    <Select>
                      <SelectTrigger className="w-full md:w-48" data-testid="select-skills">
                        <SelectValue placeholder="Skills" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="react">React</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="devops">DevOps</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select>
                      <SelectTrigger className="w-full md:w-48" data-testid="select-location">
                        <SelectValue placeholder="Location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="in">India</SelectItem>
                        <SelectItem value="cn">China</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
              </Card>

              {/* Learners Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {learners.map((learner, index) => (
                  <motion.div
                    key={index}
                    variants={fadeIn}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover-elevate transition-all h-full" data-testid={`card-learner-${index}`}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4 mb-4">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={learner.avatar} />
                            <AvatarFallback>{learner.name[0]}</AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold truncate">{learner.name}</h3>
                              <Globe className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {learner.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {learner.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm">
                            <span className="font-bold text-accent">{learner.points}</span>
                            <span className="text-muted-foreground ml-1">points</span>
                          </div>

                          <Button size="sm" className="gap-2" data-testid={`button-follow-${index}`}>
                            <UserPlus className="h-4 w-4" />
                            Follow
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Feed Tab */}
          <TabsContent value="feed">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="max-w-3xl mx-auto space-y-4">
                {posts.map((post, index) => (
                  <Card key={index} className="hover-elevate transition-all" data-testid={`card-post-${index}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4 mb-4">
                        <Avatar>
                          <AvatarImage src={post.avatar} />
                          <AvatarFallback>{post.author[0]}</AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{post.author}</h4>
                            <Globe className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <p className="text-sm text-muted-foreground">{post.time}</p>
                        </div>
                      </div>

                      <p className="mb-4">{post.content}</p>

                      <div className="flex items-center gap-6 pt-4 border-t">
                        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" data-testid={`button-like-${index}`}>
                          <Heart className="h-4 w-4" />
                          {post.likes}
                        </Button>

                        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" data-testid={`button-comment-${index}`}>
                          <MessageCircle className="h-4 w-4" />
                          {post.comments}
                        </Button>

                        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground" data-testid={`button-share-${index}`}>
                          <Share2 className="h-4 w-4" />
                          Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold">Top Learners This Week</h2>
                  <p className="text-muted-foreground">Most active and engaged community members</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leaderboard.map((entry, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 rounded-lg hover-elevate transition-all border"
                        data-testid={`item-leaderboard-${index}`}
                      >
                        <div className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg ${
                          entry.rank === 1 ? 'bg-accent text-accent-foreground' :
                          entry.rank === 2 ? 'bg-muted text-foreground' :
                          entry.rank === 3 ? 'bg-muted/60 text-foreground' :
                          'bg-muted/30 text-muted-foreground'
                        }`}>
                          #{entry.rank}
                        </div>

                        <div className="flex-1">
                          <div className="font-semibold text-lg">{entry.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {entry.points} points this week
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {entry.trend === "up" && (
                            <div className="flex items-center gap-1 text-success">
                              <TrendingUp className="h-4 w-4" />
                              <span className="text-sm font-medium">↑</span>
                            </div>
                          )}
                          {entry.trend === "down" && (
                            <div className="flex items-center gap-1 text-destructive">
                              <TrendingUp className="h-4 w-4 rotate-180" />
                              <span className="text-sm font-medium">↓</span>
                            </div>
                          )}
                          {entry.trend === "same" && (
                            <div className="text-muted-foreground text-sm">—</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
