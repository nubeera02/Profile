import InsightsCategoryView from "../../components/InsightsCategoryView";
import { getDomainPosts } from "../insightsUtils";

export default function BigDataInsightsPage() {
  const bigDataPosts = getDomainPosts("bigdata");

  return (
    <InsightsCategoryView
      title="Big Data & Engineering Insights"
      subtitle="Architecture articles covering Data Lakes, Apache Spark, Databricks, and Analytics."
      domain="bigdata"
      posts={bigDataPosts}
    />
  );
}
