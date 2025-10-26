import {
  type Learner,
  type InsertLearner,
  type LearningJourney,
  type InsertLearningJourney,
  type Milestone,
  type InsertMilestone,
  type Skill,
  type InsertSkill,
  type Achievement,
  type InsertAchievement,
  type Project,
  type InsertProject,
  type CommunityPost,
  type InsertCommunityPost,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Learners
  getLearner(id: string): Promise<Learner | undefined>;
  getLearnerByUsername(username: string): Promise<Learner | undefined>;
  getAllLearners(): Promise<Learner[]>;
  createLearner(learner: InsertLearner): Promise<Learner>;
  updateLearner(id: string, learner: Partial<Learner>): Promise<Learner | undefined>;

  // Learning Journeys
  getLearningJourney(id: string): Promise<LearningJourney | undefined>;
  getLearningJourneysByLearner(learnerId: string): Promise<LearningJourney[]>;
  createLearningJourney(journey: InsertLearningJourney): Promise<LearningJourney>;
  updateLearningJourney(id: string, journey: Partial<LearningJourney>): Promise<LearningJourney | undefined>;

  // Milestones
  getMilestone(id: string): Promise<Milestone | undefined>;
  getMilestonesByLearner(learnerId: string): Promise<Milestone[]>;
  createMilestone(milestone: InsertMilestone): Promise<Milestone>;

  // Skills
  getSkillsByLearner(learnerId: string): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  updateSkill(id: string, skill: Partial<Skill>): Promise<Skill | undefined>;

  // Achievements
  getAchievementsByLearner(learnerId: string): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;

  // Projects
  getProjectsByLearner(learnerId: string): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<Project>): Promise<Project | undefined>;

  // Community Posts
  getCommunityPost(id: string): Promise<CommunityPost | undefined>;
  getAllCommunityPosts(): Promise<CommunityPost[]>;
  getCommunityPostsByLearner(learnerId: string): Promise<CommunityPost[]>;
  createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost>;
  updateCommunityPost(id: string, post: Partial<CommunityPost>): Promise<CommunityPost | undefined>;
}

export class MemStorage implements IStorage {
  private learners: Map<string, Learner>;
  private learningJourneys: Map<string, LearningJourney>;
  private milestones: Map<string, Milestone>;
  private skills: Map<string, Skill>;
  private achievements: Map<string, Achievement>;
  private projects: Map<string, Project>;
  private communityPosts: Map<string, CommunityPost>;

  constructor() {
    this.learners = new Map();
    this.learningJourneys = new Map();
    this.milestones = new Map();
    this.skills = new Map();
    this.achievements = new Map();
    this.projects = new Map();
    this.communityPosts = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed a default learner
    const defaultLearnerId = randomUUID();
    const defaultLearner: Learner = {
      id: defaultLearnerId,
      username: "alexlearner",
      name: "Alex Learner",
      tagline: "Frontend Developer in Progress 🚀",
      avatar: null,
      country: "United States",
      learningGoal: "Frontend Development",
      learningPace: "moderate",
      totalHours: 127,
      skillsUnlocked: 24,
      currentStreak: 15,
      progressPercentage: 68,
      points: 2450,
    };
    this.learners.set(defaultLearnerId, defaultLearner);

    // Seed learning journeys
    const journeys = [
      {
        id: randomUUID(),
        learnerId: defaultLearnerId,
        title: "React Advanced Patterns",
        description: "Deep dive into advanced React patterns and best practices",
        completionPercentage: 68,
        skillTags: ["React", "TypeScript", "Hooks"],
        source: "Online Course",
        estimatedTime: 40,
        completedAt: null,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        learnerId: defaultLearnerId,
        title: "Full Stack Web Development",
        description: "Complete web development bootcamp",
        completionPercentage: 45,
        skillTags: ["Node.js", "Express", "MongoDB"],
        source: "Bootcamp",
        estimatedTime: 120,
        completedAt: null,
        createdAt: new Date(),
      },
    ];
    journeys.forEach((j) => this.learningJourneys.set(j.id, j));

    // Seed skills
    const skills = [
      { id: randomUUID(), learnerId: defaultLearnerId, skillName: "Frontend", category: "Technical", proficiency: 85 },
      { id: randomUUID(), learnerId: defaultLearnerId, skillName: "Backend", category: "Technical", proficiency: 70 },
      { id: randomUUID(), learnerId: defaultLearnerId, skillName: "Design", category: "Creative", proficiency: 60 },
      { id: randomUUID(), learnerId: defaultLearnerId, skillName: "DevOps", category: "Technical", proficiency: 45 },
      { id: randomUUID(), learnerId: defaultLearnerId, skillName: "Communication", category: "Soft Skills", proficiency: 80 },
    ];
    skills.forEach((s) => this.skills.set(s.id, s));

    // Seed achievements
    const achievements = [
      {
        id: randomUUID(),
        learnerId: defaultLearnerId,
        title: "Consistency Champion",
        description: "Maintained a 30-day learning streak",
        badgeType: "streak",
        unlockedAt: new Date("2025-01-20"),
      },
      {
        id: randomUUID(),
        learnerId: defaultLearnerId,
        title: "Skill Master",
        description: "Unlocked 25 skills",
        badgeType: "skills",
        unlockedAt: new Date("2025-01-15"),
      },
    ];
    achievements.forEach((a) => this.achievements.set(a.id, a));

    // Seed milestones
    const milestones = [
      {
        id: randomUUID(),
        learnerId: defaultLearnerId,
        skillLearned: "React Hooks & Context",
        howLearned: "Advanced React Course",
        completionDate: new Date("2025-01-15"),
        reflectionNotes: "Mastered state management patterns and custom hooks. Built a complex dashboard application.",
        category: "Technical",
      },
    ];
    milestones.forEach((m) => this.milestones.set(m.id, m));
  }

  // Learners
  async getLearner(id: string): Promise<Learner | undefined> {
    return this.learners.get(id);
  }

  async getLearnerByUsername(username: string): Promise<Learner | undefined> {
    return Array.from(this.learners.values()).find((l) => l.username === username);
  }

  async getAllLearners(): Promise<Learner[]> {
    return Array.from(this.learners.values());
  }

  async createLearner(insertLearner: InsertLearner): Promise<Learner> {
    const id = randomUUID();
    const learner: Learner = {
      ...insertLearner,
      id,
      totalHours: 0,
      skillsUnlocked: 0,
      currentStreak: 0,
      progressPercentage: 0,
      points: 0,
    };
    this.learners.set(id, learner);
    return learner;
  }

  async updateLearner(id: string, updates: Partial<Learner>): Promise<Learner | undefined> {
    const learner = this.learners.get(id);
    if (!learner) return undefined;
    const updated = { ...learner, ...updates };
    this.learners.set(id, updated);
    return updated;
  }

  // Learning Journeys
  async getLearningJourney(id: string): Promise<LearningJourney | undefined> {
    return this.learningJourneys.get(id);
  }

  async getLearningJourneysByLearner(learnerId: string): Promise<LearningJourney[]> {
    return Array.from(this.learningJourneys.values()).filter((j) => j.learnerId === learnerId);
  }

  async createLearningJourney(insertJourney: InsertLearningJourney): Promise<LearningJourney> {
    const id = randomUUID();
    const journey: LearningJourney = {
      ...insertJourney,
      id,
      createdAt: new Date(),
    };
    this.learningJourneys.set(id, journey);
    return journey;
  }

  async updateLearningJourney(id: string, updates: Partial<LearningJourney>): Promise<LearningJourney | undefined> {
    const journey = this.learningJourneys.get(id);
    if (!journey) return undefined;
    const updated = { ...journey, ...updates };
    this.learningJourneys.set(id, updated);
    return updated;
  }

  // Milestones
  async getMilestone(id: string): Promise<Milestone | undefined> {
    return this.milestones.get(id);
  }

  async getMilestonesByLearner(learnerId: string): Promise<Milestone[]> {
    return Array.from(this.milestones.values())
      .filter((m) => m.learnerId === learnerId)
      .sort((a, b) => b.completionDate.getTime() - a.completionDate.getTime());
  }

  async createMilestone(insertMilestone: InsertMilestone): Promise<Milestone> {
    const id = randomUUID();
    const milestone: Milestone = {
      ...insertMilestone,
      id,
    };
    this.milestones.set(id, milestone);
    return milestone;
  }

  // Skills
  async getSkillsByLearner(learnerId: string): Promise<Skill[]> {
    return Array.from(this.skills.values()).filter((s) => s.learnerId === learnerId);
  }

  async createSkill(insertSkill: InsertSkill): Promise<Skill> {
    const id = randomUUID();
    const skill: Skill = {
      ...insertSkill,
      id,
    };
    this.skills.set(id, skill);
    return skill;
  }

  async updateSkill(id: string, updates: Partial<Skill>): Promise<Skill | undefined> {
    const skill = this.skills.get(id);
    if (!skill) return undefined;
    const updated = { ...skill, ...updates };
    this.skills.set(id, updated);
    return updated;
  }

  // Achievements
  async getAchievementsByLearner(learnerId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values())
      .filter((a) => a.learnerId === learnerId)
      .sort((a, b) => b.unlockedAt.getTime() - a.unlockedAt.getTime());
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = {
      ...insertAchievement,
      id,
      unlockedAt: new Date(),
    };
    this.achievements.set(id, achievement);
    return achievement;
  }

  // Projects
  async getProjectsByLearner(learnerId: string): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter((p) => p.learnerId === learnerId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      createdAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    const updated = { ...project, ...updates };
    this.projects.set(id, updated);
    return updated;
  }

  // Community Posts
  async getCommunityPost(id: string): Promise<CommunityPost | undefined> {
    return this.communityPosts.get(id);
  }

  async getAllCommunityPosts(): Promise<CommunityPost[]> {
    return Array.from(this.communityPosts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getCommunityPostsByLearner(learnerId: string): Promise<CommunityPost[]> {
    return Array.from(this.communityPosts.values())
      .filter((p) => p.learnerId === learnerId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createCommunityPost(insertPost: InsertCommunityPost): Promise<CommunityPost> {
    const id = randomUUID();
    const post: CommunityPost = {
      ...insertPost,
      id,
      likesCount: 0,
      commentsCount: 0,
      createdAt: new Date(),
    };
    this.communityPosts.set(id, post);
    return post;
  }

  async updateCommunityPost(id: string, updates: Partial<CommunityPost>): Promise<CommunityPost | undefined> {
    const post = this.communityPosts.get(id);
    if (!post) return undefined;
    const updated = { ...post, ...updates };
    this.communityPosts.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
