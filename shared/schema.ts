import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Learner/User table
export const learners = pgTable("learners", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline"),
  avatar: text("avatar"),
  country: text("country"),
  learningGoal: text("learning_goal"),
  learningPace: text("learning_pace").default("casual"),
  totalHours: integer("total_hours").default(0),
  skillsUnlocked: integer("skills_unlocked").default(0),
  currentStreak: integer("current_streak").default(0),
  progressPercentage: integer("progress_percentage").default(0),
  points: integer("points").default(0),
});

// Learning Journey/Course
export const learningJourneys = pgTable("learning_journeys", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  learnerId: varchar("learner_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  completionPercentage: integer("completion_percentage").default(0),
  skillTags: text("skill_tags").array(),
  source: text("source"),
  estimatedTime: integer("estimated_time"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Milestones
export const milestones = pgTable("milestones", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  learnerId: varchar("learner_id").notNull(),
  skillLearned: text("skill_learned").notNull(),
  howLearned: text("how_learned"),
  completionDate: timestamp("completion_date").notNull(),
  reflectionNotes: text("reflection_notes"),
  category: text("category"),
});

// Skills Matrix
export const skills = pgTable("skills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  learnerId: varchar("learner_id").notNull(),
  skillName: text("skill_name").notNull(),
  category: text("category").notNull(),
  proficiency: integer("proficiency").default(0),
});

// Achievements/Badges
export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  learnerId: varchar("learner_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  badgeType: text("badge_type").notNull(),
  unlockedAt: timestamp("unlocked_at").defaultNow(),
});

// Projects
export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  learnerId: varchar("learner_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  thumbnail: text("thumbnail"),
  githubUrl: text("github_url"),
  demoUrl: text("demo_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Community Posts
export const communityPosts = pgTable("community_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  learnerId: varchar("learner_id").notNull(),
  content: text("content").notNull(),
  likesCount: integer("likes_count").default(0),
  commentsCount: integer("comments_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertLearnerSchema = createInsertSchema(learners).omit({
  id: true,
  totalHours: true,
  skillsUnlocked: true,
  currentStreak: true,
  progressPercentage: true,
  points: true,
});

export const insertLearningJourneySchema = createInsertSchema(learningJourneys).omit({
  id: true,
  createdAt: true,
});

export const insertMilestoneSchema = createInsertSchema(milestones).omit({
  id: true,
});

export const insertSkillSchema = createInsertSchema(skills).omit({
  id: true,
});

export const insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true,
  unlockedAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});

export const insertCommunityPostSchema = createInsertSchema(communityPosts).omit({
  id: true,
  likesCount: true,
  commentsCount: true,
  createdAt: true,
});

// Types
export type Learner = typeof learners.$inferSelect;
export type InsertLearner = z.infer<typeof insertLearnerSchema>;

export type LearningJourney = typeof learningJourneys.$inferSelect;
export type InsertLearningJourney = z.infer<typeof insertLearningJourneySchema>;

export type Milestone = typeof milestones.$inferSelect;
export type InsertMilestone = z.infer<typeof insertMilestoneSchema>;

export type Skill = typeof skills.$inferSelect;
export type InsertSkill = z.infer<typeof insertSkillSchema>;

export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = z.infer<typeof insertAchievementSchema>;

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type CommunityPost = typeof communityPosts.$inferSelect;
export type InsertCommunityPost = z.infer<typeof insertCommunityPostSchema>;
