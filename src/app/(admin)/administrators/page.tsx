import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { ShieldCheck } from "lucide-react";

export default function AdministratorsPage() {
  return (
    <PagePlaceholder
      icon={ShieldCheck}
      title="Administrators"
      description="Manage admin team members, assign roles and permissions, review audit logs, and control access to the console — coming soon."
      accent="bg-gradient-to-br from-emerald-500 to-teal-600"
      action={{ label: "Account Settings", href: "/settings" }}
    />
  );
}
