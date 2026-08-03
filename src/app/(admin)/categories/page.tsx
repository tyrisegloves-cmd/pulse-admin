import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { Tags } from "lucide-react";

export default function CategoriesPage() {
  return (
    <PagePlaceholder
      icon={Tags}
      title="Categories"
      description="Organise your medicine catalogue into browsable categories. Create, edit, and manage category hierarchies — coming soon."
      accent="bg-gradient-to-br from-violet-500 to-purple-600"
      action={{ label: "Back to Medicines", href: "/medicines" }}
    />
  );
}
