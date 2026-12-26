import InsightsCategoryView from "../../components/InsightsCategoryView";
import { getDomainPosts } from "../insightsUtils";

export default function AiInsightsPage() {
  const aiPosts = getDomainPosts("ai");

  return (
    <InsightsCategoryView
      title="AI & Generative AI Insights"
      subtitle="Latest articles on Artificial Intelligence, Machine Learning, and Generative AI."
      domain="ai"
      posts={aiPosts}
    />
  );
}
