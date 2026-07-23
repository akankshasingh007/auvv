import { useState } from "react";
import {
  Users,
  Calendar,
  FolderKanban,
  Ship,
  Megaphone,
  FileText,
  History,
  ShieldCheck,
  Database,
  Settings2,
  UserPlus,
} from "lucide-react";
import DashboardShell from "../../components/dashboard/DashboardShell";
import MembersManager from "../../components/dashboard/MembersManager";
import CollectionManager from "../../components/dashboard/CollectionManager";
import MarkdownEditor from "../../components/dashboard/MarkdownEditor";
import TimelineHistory from "../../components/dashboard/TimelineHistory";
import AccessManager from "../../components/dashboard/AccessManager";
import DatabaseMonitor from "../../components/dashboard/DatabaseMonitor";
import EnvironmentConfig from "../../components/dashboard/EnvironmentConfig";
import RecruitmentsManager from "../../components/dashboard/RecruitmentsManager";
import {
  eventsConfig,
  projectsConfig,
  vehiclesConfig,
  announcementsConfig,
} from "../../components/dashboard/configs";

const TABS = [
  { id: "members", label: "Members", icon: <Users size={14} /> },
  { id: "events", label: "Events", icon: <Calendar size={14} /> },
  { id: "projects", label: "Projects", icon: <FolderKanban size={14} /> },
  { id: "vehicles", label: "Vehicles", icon: <Ship size={14} /> },
  { id: "announcements", label: "Announcements", icon: <Megaphone size={14} /> },
  { id: "recruitments", label: "Recruitments", icon: <UserPlus size={14} /> },
  { id: "info", label: "info.md", icon: <FileText size={14} /> },
  { id: "timeline", label: "Timeline", icon: <History size={14} /> },
  { id: "access", label: "Access Manager", icon: <ShieldCheck size={14} /> },
  { id: "db", label: "DB Monitor", icon: <Database size={14} /> },
  { id: "env", label: "Environment", icon: <Settings2 size={14} /> },
];

export default function DevDashboard() {
  const [tab, setTab] = useState("timeline");

  return (
    <DashboardShell
      title="Developer Console"
      subtitle="System Administration"
      tabs={TABS}
      activeTab={tab}
      onTab={setTab}
    >
      {tab === "members" && <MembersManager />}
      {tab === "events" && <CollectionManager config={eventsConfig} />}
      {tab === "projects" && <CollectionManager config={projectsConfig} />}
      {tab === "vehicles" && <CollectionManager config={vehiclesConfig} />}
      {tab === "announcements" && <CollectionManager config={announcementsConfig} />}
      {tab === "recruitments" && <RecruitmentsManager />}
      {tab === "info" && <MarkdownEditor />}
      {tab === "timeline" && <TimelineHistory />}
      {tab === "access" && <AccessManager />}
      {tab === "db" && <DatabaseMonitor />}
      {tab === "env" && <EnvironmentConfig />}
    </DashboardShell>
  );
}
