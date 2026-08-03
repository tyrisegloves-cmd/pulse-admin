import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { FileBarChart } from "lucide-react";

export default function ReportsPage() {
  return (
    <PagePlaceholder
      icon={FileBarChart}
      title="Reports & Analytics"
      description="Comprehensive business insights — revenue trends, order analytics, stock forecasts, and customer behaviour dashboards — coming soon."
      accent="bg-gradient-to-br from-blue-500 to-indigo-600"
      action={{ label: "Go to Dashboard", href: "/dashboard" }}
    />
  );
}
