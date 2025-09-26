import { getDatabase } from "../lib/mongodb"

const seedPartners = [
  {
    name: "CloudTech Solutions",
    domain: "Cloud Services",
    description: "Leading provider of scalable cloud infrastructure and managed services for enterprise clients",
    keywords: ["cloud", "infrastructure", "scalable", "storage", "enterprise", "managed services"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "DataFlow Analytics",
    domain: "Data Analytics",
    description: "Advanced data analytics platform with machine learning capabilities for business intelligence",
    keywords: ["analytics", "data", "machine learning", "business intelligence", "insights", "reporting"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "SecureNet Technologies",
    domain: "Cybersecurity",
    description: "Comprehensive cybersecurity solutions including threat detection and incident response",
    keywords: ["security", "cybersecurity", "threat detection", "incident response", "protection", "monitoring"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "API Gateway Pro",
    domain: "API Management",
    description: "Enterprise API management platform with rate limiting, authentication, and monitoring",
    keywords: ["api", "gateway", "management", "authentication", "rate limiting", "monitoring"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Mobile First Development",
    domain: "Mobile Development",
    description: "Cross-platform mobile application development with React Native and Flutter expertise",
    keywords: ["mobile", "react native", "flutter", "cross-platform", "ios", "android"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "DevOps Automation Hub",
    domain: "DevOps",
    description: "Complete DevOps automation solutions with CI/CD pipelines and infrastructure as code",
    keywords: ["devops", "automation", "ci/cd", "infrastructure", "deployment", "kubernetes"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

async function seedDatabase() {
  try {
    const db = await getDatabase()
    const collection = db.collection("partners")

    // Clear existing data
    await collection.deleteMany({})

    // Insert seed data
    const result = await collection.insertMany(seedPartners)

    console.log(`Successfully seeded ${result.insertedCount} partners`)
    process.exit(0)
  } catch (error) {
    console.error("Error seeding database:", error)
    process.exit(1)
  }
}

seedDatabase()
