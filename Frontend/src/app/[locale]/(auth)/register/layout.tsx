import { RegistrationWizard } from "@/components/auth/RegistrationWizard";

/**
 * A Next layout is what makes the wizard shell survive navigation between the
 * three step routes: it stays mounted, so progress and chrome never remount and
 * no step has to reconstruct them.
 */
export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RegistrationWizard>{children}</RegistrationWizard>;
}
