import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Campaigns API
  app.get("/api/campaigns", async (req, res) => {
    try {
      const campaigns = await prisma.campaign.findMany({
        include: {
          agent: true,
          office: true,
        },
        orderBy: { createdAt: "desc" },
      });
      res.json(campaigns);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      res.status(500).json({ error: "Failed to fetch campaigns" });
    }
  });

  app.post("/api/campaigns", async (req, res) => {
    try {
      const data = req.body;
      
      // For MVP demo, get the first agent and office if not provided
      let { agentId, officeId, ...campaignData } = data;
      
      if (!agentId || agentId === "agent-1") {
        const agent = await prisma.user.findFirst({ where: { role: "AGENT" } });
        agentId = agent?.id;
      }
      
      if (!officeId || officeId === "office-1") {
        const office = await prisma.office.findFirst();
        officeId = office?.id;
      }

      const campaign = await prisma.campaign.create({
        data: {
          ...campaignData,
          agentId,
          officeId,
          totalCost: campaignData.totalQuantity * 0.15, // Mock cost calculation
        },
      });
      res.json(campaign);
    } catch (error) {
      console.error("Error creating campaign:", error);
      res.status(500).json({ error: "Failed to create campaign" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
