import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { User } from "lucide-react";

export default function ProfilePage() {
  return (
    <PagePlaceholder
      icon={User}
      title="My Profile"
      description="Update your name, email, avatar, and security settings. Manage two-factor authentication and session history — coming soon."
      accent="bg-gradient-to-br from-cyan-500 to-sky-600"
      action={{ label: "Account Settings", href: "/settings" }}
    />
  );
}
