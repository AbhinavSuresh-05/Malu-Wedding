import fs from "node:fs";
import path from "node:path";
import { InvitationExperience } from "@/components/InvitationExperience";

export default function HomePage() {
  const hasCustomAudio = fs.existsSync(
    path.join(process.cwd(), "public", "audio", "theme.mp3")
  );

  return <InvitationExperience hasCustomAudio={hasCustomAudio} />;
}
