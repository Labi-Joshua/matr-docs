import { OnboardingDialog, OnboardingImageRight } from './TpbOnboardingScreens'

// Onboarding: "Dialog" and "Image on right", both showing Step 1 (Personal Information). Fill every field to enable Continue.
export function TpbOnboardingLayoutsExample() {
  return (
    <>
      <OnboardingDialog maxWidth={640} />
      <OnboardingImageRight maxWidth={640} />
    </>
  )
}
