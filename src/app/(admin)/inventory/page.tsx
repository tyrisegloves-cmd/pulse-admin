import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { Warehouse } from "lucide-react";

export default function InventoryPage() {
  return (
    <PagePlaceholder
      icon={Warehouse}
      title="Inventory"
      description="Track stock levels, batch numbers, expiry dates, and warehouse locations across all medicines in real time — coming soon."
      accent="bg-gradient-to-br from-amber-500 to-orange-600"
      action={{ label: "View Medicines", href: "/medicines" }}
    />
  );
}
