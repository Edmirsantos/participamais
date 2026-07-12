import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { ProfileForm } from "@/features/auth/components/profile-form";

export default function ProfilePage() { return <div className="mx-auto max-w-6xl"><DashboardPageHeader title="Perfil e preferências" description="Mantenha os seus dados, notificações e opções de privacidade atualizados." /><ProfileForm /></div>; }
