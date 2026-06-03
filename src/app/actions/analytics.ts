"use server"

import { prisma } from "@/lib/prisma"

export async function trackPageView(path: string, sessionId: string) {
  try {
    await prisma.pageVisit.create({
      data: {
        path,
        sessionId
      }
    })
  } catch (error) {
    console.error("Failed to track page view:", error)
  }
}
