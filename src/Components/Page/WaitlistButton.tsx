import { useWaitlistModal } from "../../context/WaitlistModalContext";
import type { WaitlistRole } from "../../Lib/waitlist";
import { PrimaryButton } from "./buttons";

/** Page-level "join the waitlist" button wired to the shared modal. */
export default function WaitlistButton({
  label = "Join the waitlist",
  role,
}: {
  label?: string;
  role?: WaitlistRole;
}) {
  const { open } = useWaitlistModal();
  return <PrimaryButton onClick={() => open(role)}>{label}</PrimaryButton>;
}
