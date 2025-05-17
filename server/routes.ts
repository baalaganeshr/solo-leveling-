import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes for Solo Leveling System
  // These routes are minimal as the app primarily uses localStorage
  
  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });
  
  // Version info
  app.get('/api/version', (req, res) => {
    res.json({ 
      version: '1.0.0',
      name: 'Solo Leveling System'
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
