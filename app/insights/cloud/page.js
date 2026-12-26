import InsightsCategoryView from "../../components/InsightsCategoryView";
import { getDomainPosts } from "../insightsUtils";

export default function CloudInsightsPage() {
  const cloudPosts = getDomainPosts("cloud");

  return (
    <InsightsCategoryView
      title="Multi-Cloud Architecture Insights"
      subtitle="Explore AWS, Microsoft Azure, and Google Cloud Platform engineering."
      domain="cloud"
      posts={cloudPosts}
    />
  );
}
