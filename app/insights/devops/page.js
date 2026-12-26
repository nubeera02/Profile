import InsightsCategoryView from "../../components/InsightsCategoryView";
import { getDomainPosts } from "../insightsUtils";

export default function DevopsInsightsPage() {
  const devopsPosts = getDomainPosts("devops");

  return (
    <InsightsCategoryView
      title="DevOps & Platform Engineering Insights"
      subtitle="Practical guides on CI/CD, Docker, Kubernetes, and Infrastructure as Code."
      domain="devops"
      posts={devopsPosts}
    />
  );
}
