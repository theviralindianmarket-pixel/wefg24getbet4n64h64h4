import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertLearnerSchema,
  insertLearningJourneySchema,
  insertMilestoneSchema,
  insertSkillSchema,
  insertAchievementSchema,
  insertProjectSchema,
  insertCommunityPostSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Learners
  app.get("/api/learners", async (req, res) => {
    try {
      const learners = await storage.getAllLearners();
      res.json(learners);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch learners" });
    }
  });

  app.get("/api/learners/:id", async (req, res) => {
    try {
      const learner = await storage.getLearner(req.params.id);
      if (!learner) {
        return res.status(404).json({ error: "Learner not found" });
      }
      res.json(learner);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch learner" });
    }
  });

  app.post("/api/learners", async (req, res) => {
    try {
      const data = insertLearnerSchema.parse(req.body);
      const learner = await storage.createLearner(data);
      res.status(201).json(learner);
    } catch (error) {
      res.status(400).json({ error: "Invalid learner data" });
    }
  });

  app.patch("/api/learners/:id", async (req, res) => {
    try {
      const learner = await storage.updateLearner(req.params.id, req.body);
      if (!learner) {
        return res.status(404).json({ error: "Learner not found" });
      }
      res.json(learner);
    } catch (error) {
      res.status(400).json({ error: "Failed to update learner" });
    }
  });

  // Learning Journeys
  app.get("/api/learners/:learnerId/journeys", async (req, res) => {
    try {
      const journeys = await storage.getLearningJourneysByLearner(req.params.learnerId);
      res.json(journeys);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch learning journeys" });
    }
  });

  app.post("/api/journeys", async (req, res) => {
    try {
      const data = insertLearningJourneySchema.parse(req.body);
      const journey = await storage.createLearningJourney(data);
      res.status(201).json(journey);
    } catch (error) {
      res.status(400).json({ error: "Invalid journey data" });
    }
  });

  app.patch("/api/journeys/:id", async (req, res) => {
    try {
      const journey = await storage.updateLearningJourney(req.params.id, req.body);
      if (!journey) {
        return res.status(404).json({ error: "Journey not found" });
      }
      res.json(journey);
    } catch (error) {
      res.status(400).json({ error: "Failed to update journey" });
    }
  });

  // Milestones
  app.get("/api/learners/:learnerId/milestones", async (req, res) => {
    try {
      const milestones = await storage.getMilestonesByLearner(req.params.learnerId);
      res.json(milestones);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch milestones" });
    }
  });

  app.post("/api/milestones", async (req, res) => {
    try {
      const data = insertMilestoneSchema.parse(req.body);
      const milestone = await storage.createMilestone(data);
      res.status(201).json(milestone);
    } catch (error) {
      res.status(400).json({ error: "Invalid milestone data" });
    }
  });

  // Skills
  app.get("/api/learners/:learnerId/skills", async (req, res) => {
    try {
      const skills = await storage.getSkillsByLearner(req.params.learnerId);
      res.json(skills);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch skills" });
    }
  });

  app.post("/api/skills", async (req, res) => {
    try {
      const data = insertSkillSchema.parse(req.body);
      const skill = await storage.createSkill(data);
      res.status(201).json(skill);
    } catch (error) {
      res.status(400).json({ error: "Invalid skill data" });
    }
  });

  app.patch("/api/skills/:id", async (req, res) => {
    try {
      const skill = await storage.updateSkill(req.params.id, req.body);
      if (!skill) {
        return res.status(404).json({ error: "Skill not found" });
      }
      res.json(skill);
    } catch (error) {
      res.status(400).json({ error: "Failed to update skill" });
    }
  });

  // Achievements
  app.get("/api/learners/:learnerId/achievements", async (req, res) => {
    try {
      const achievements = await storage.getAchievementsByLearner(req.params.learnerId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  app.post("/api/achievements", async (req, res) => {
    try {
      const data = insertAchievementSchema.parse(req.body);
      const achievement = await storage.createAchievement(data);
      res.status(201).json(achievement);
    } catch (error) {
      res.status(400).json({ error: "Invalid achievement data" });
    }
  });

  // Projects
  app.get("/api/learners/:learnerId/projects", async (req, res) => {
    try {
      const projects = await storage.getProjectsByLearner(req.params.learnerId);
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const data = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(data);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  app.patch("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.updateProject(req.params.id, req.body);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(400).json({ error: "Failed to update project" });
    }
  });

  // Community Posts
  app.get("/api/posts", async (req, res) => {
    try {
      const posts = await storage.getAllCommunityPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.get("/api/learners/:learnerId/posts", async (req, res) => {
    try {
      const posts = await storage.getCommunityPostsByLearner(req.params.learnerId);
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.post("/api/posts", async (req, res) => {
    try {
      const data = insertCommunityPostSchema.parse(req.body);
      const post = await storage.createCommunityPost(data);
      res.status(201).json(post);
    } catch (error) {
      res.status(400).json({ error: "Invalid post data" });
    }
  });

  app.patch("/api/posts/:id", async (req, res) => {
    try {
      const post = await storage.updateCommunityPost(req.params.id, req.body);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(400).json({ error: "Failed to update post" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
