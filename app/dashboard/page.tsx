"use client"
import { Layout } from "@/components/Layout"
import { PartnerList } from "@/components/PartnerList"

export default function DashboardPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground text-balance">Partner Library</h1>
          <p className="text-muted-foreground text-pretty">
            Search and discover Data/Technology/Service Providers (DTSPs) using keywords shared by clients.
          </p>
        </div>

        <PartnerList />
      </div>
    </Layout>
  )
}
