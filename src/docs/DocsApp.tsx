import { Suspense, lazy, useEffect } from 'react'
import type { ReactElement } from 'react'
import { navigate, usePath } from '../router'
import { DocsLayout } from './components/DocsLayout'
import type { TocItem } from './components/OnThisPage'
import { findPage } from './nav'
import { DOCS } from './paths'
import ComingSoon from './pages/ComingSoon'
import { introductionToc } from './pages/introduction.toc'
import NotFound from './pages/NotFound'
import { onboardingAuthToc } from './pages/patterns/onboardingAuth.toc'
import { appShellToc } from './pages/patterns/appShell.toc'
import { learningPathsToc } from './pages/patterns/learningPaths.toc'
import { signInToc } from './pages/templates/signIn.toc'
import { signUpToc } from './pages/templates/signUp.toc'
import { verificationToc } from './pages/templates/verification.toc'
import { passwordResetToc } from './pages/templates/passwordReset.toc'
import { resetEmailSentToc } from './pages/templates/resetEmailSent.toc'
import { newPasswordToc } from './pages/templates/newPassword.toc'
import { templateOnboardingToc } from './pages/templates/templateOnboarding.toc'
import { templateSidebarToc } from './pages/templates/templateSidebar.toc'
import { dialogToc } from './pages/components/dialog.toc'
import { drawerToc } from './pages/components/drawer.toc'
import { hoverCardToc } from './pages/components/hoverCard.toc'
import { accordionToc } from './pages/components/accordion.toc'
import { avatarToc } from './pages/components/avatar.toc'
import { tableToc } from './pages/components/table.toc'
import { chartsToc } from './pages/components/charts.toc'
import { dividerToc } from './pages/components/divider.toc'
import { codeAreaToc } from './pages/components/codeArea.toc'
import { breadcrumbToc } from './pages/components/breadcrumb.toc'
import { tabsToc } from './pages/components/tabs.toc'
import { paginationToc } from './pages/components/pagination.toc'
import { stepperToc } from './pages/components/stepper.toc'
import { alertToc } from './pages/components/alert.toc'
import { bannerToc } from './pages/components/banner.toc'
import { toastToc } from './pages/components/toast.toc'
import { tooltipToc } from './pages/components/tooltip.toc'
import { badgeToc } from './pages/components/badge.toc'
import { progressBarToc } from './pages/components/progressBar.toc'
import { spinnerToc } from './pages/components/spinner.toc'
import { skeletonToc } from './pages/components/skeleton.toc'
import { emptyStateToc } from './pages/components/emptyState.toc'
import { buttonToc } from './pages/components/button.toc'
import { inputToc } from './pages/components/input.toc'
import { passwordToc } from './pages/components/password.toc'
import { phoneNumberToc } from './pages/components/phoneNumber.toc'
import { otpFieldToc } from './pages/components/otpField.toc'
import { textAreaToc } from './pages/components/textArea.toc'
import { selectToc } from './pages/components/select.toc'
import { dropdownToc } from './pages/components/dropdown.toc'
import { searchToc } from './pages/components/search.toc'
import { checkboxToc } from './pages/components/checkbox.toc'
import { radioButtonToc } from './pages/components/radioButton.toc'
import { switchToc } from './pages/components/switch.toc'
import { sliderToc } from './pages/components/slider.toc'
import { datePickerToc } from './pages/components/datePicker.toc'
import { calendarToc } from './pages/components/calendar.toc'
import { fileUploadToc } from './pages/components/fileUpload.toc'
import { formToc } from './pages/components/form.toc'
import { colorsToc } from './pages/foundations/colors.toc'
import { typographyToc } from './pages/foundations/typography.toc'
import { iconsToc } from './pages/foundations/icons.toc'
import { logoToc } from './pages/foundations/logo.toc'
import { brandToc } from './pages/foundations/brand.toc'
import { spacingToc } from './pages/foundations/spacing.toc'
import { radiusToc } from './pages/foundations/radius.toc'
import { effectsToc } from './pages/foundations/effects.toc'
import { layoutGridToc } from './pages/foundations/layoutGrid.toc'
import { themeToc } from './pages/foundations/theme.toc'
import { assetsToc } from './pages/foundations/assets.toc'
import { usingTheSystemToc } from './pages/usingTheSystem.toc'
import { namingConventionsToc } from './pages/namingConventions.toc'
import { changelogToc } from './pages/changelog.toc'

// Each docs page is its own chunk, fetched when that page is opened.
const Introduction = lazy(() => import('./pages/Introduction'))
const OnboardingAuthPage = lazy(() => import('./pages/patterns/OnboardingAuth'))
const AppShellPage = lazy(() => import('./pages/patterns/AppShell'))
const LearningPathsPage = lazy(() => import('./pages/patterns/LearningPaths'))
const SignInPage = lazy(() => import('./pages/templates/SignIn'))
const SignUpPage = lazy(() => import('./pages/templates/SignUp'))
const VerificationPage = lazy(() => import('./pages/templates/Verification'))
const PasswordResetPage = lazy(() => import('./pages/templates/PasswordReset'))
const ResetEmailSentPage = lazy(() => import('./pages/templates/ResetEmailSent'))
const NewPasswordPage = lazy(() => import('./pages/templates/NewPassword'))
const TemplateOnboardingPage = lazy(() => import('./pages/templates/TemplateOnboarding'))
const TemplateSidebarPage = lazy(() => import('./pages/templates/TemplateSidebar'))
const DialogPage = lazy(() => import('./pages/components/Dialog'))
const DrawerPage = lazy(() => import('./pages/components/Drawer'))
const HoverCardPage = lazy(() => import('./pages/components/HoverCard'))
const AccordionPage = lazy(() => import('./pages/components/Accordion'))
const AvatarPage = lazy(() => import('./pages/components/Avatar'))
const TablePage = lazy(() => import('./pages/components/Table'))
const ChartsPage = lazy(() => import('./pages/components/Charts'))
const DividerPage = lazy(() => import('./pages/components/Divider'))
const CodeAreaPage = lazy(() => import('./pages/components/CodeArea'))
const BreadcrumbPage = lazy(() => import('./pages/components/Breadcrumb'))
const TabsPage = lazy(() => import('./pages/components/Tabs'))
const PaginationPage = lazy(() => import('./pages/components/Pagination'))
const StepperPage = lazy(() => import('./pages/components/Stepper'))
const AlertPage = lazy(() => import('./pages/components/Alert'))
const BannerPage = lazy(() => import('./pages/components/Banner'))
const ToastPage = lazy(() => import('./pages/components/Toast'))
const TooltipPage = lazy(() => import('./pages/components/Tooltip'))
const BadgePage = lazy(() => import('./pages/components/Badge'))
const ProgressBarPage = lazy(() => import('./pages/components/ProgressBar'))
const SpinnerPage = lazy(() => import('./pages/components/Spinner'))
const SkeletonPage = lazy(() => import('./pages/components/Skeleton'))
const EmptyStatePage = lazy(() => import('./pages/components/EmptyState'))
const ButtonPage = lazy(() => import('./pages/components/Button'))
const InputPage = lazy(() => import('./pages/components/Input'))
const PasswordPage = lazy(() => import('./pages/components/Password'))
const PhoneNumberPage = lazy(() => import('./pages/components/PhoneNumber'))
const OtpFieldPage = lazy(() => import('./pages/components/OtpField'))
const TextAreaPage = lazy(() => import('./pages/components/TextArea'))
const SelectPage = lazy(() => import('./pages/components/Select'))
const DropdownPage = lazy(() => import('./pages/components/Dropdown'))
const SearchPage = lazy(() => import('./pages/components/Search'))
const CheckboxPage = lazy(() => import('./pages/components/Checkbox'))
const RadioButtonPage = lazy(() => import('./pages/components/RadioButton'))
const SwitchPage = lazy(() => import('./pages/components/Switch'))
const SliderPage = lazy(() => import('./pages/components/Slider'))
const DatePickerPage = lazy(() => import('./pages/components/DatePicker'))
const CalendarPage = lazy(() => import('./pages/components/Calendar'))
const FileUploadPage = lazy(() => import('./pages/components/FileUpload'))
const FormPage = lazy(() => import('./pages/components/Form'))
const Colors = lazy(() => import('./pages/foundations/Colors'))
const Typography = lazy(() => import('./pages/foundations/Typography'))
const Icons = lazy(() => import('./pages/foundations/Icons'))
const Logo = lazy(() => import('./pages/foundations/Logo'))
const Brand = lazy(() => import('./pages/foundations/Brand'))
const Spacing = lazy(() => import('./pages/foundations/Spacing'))
const Radius = lazy(() => import('./pages/foundations/Radius'))
const Effects = lazy(() => import('./pages/foundations/Effects'))
const LayoutGrid = lazy(() => import('./pages/foundations/LayoutGrid'))
const Theme = lazy(() => import('./pages/foundations/Theme'))
const Assets = lazy(() => import('./pages/foundations/Assets'))
const UsingTheSystem = lazy(() => import('./pages/UsingTheSystem'))
const NamingConventions = lazy(() => import('./pages/NamingConventions'))
const Changelog = lazy(() => import('./pages/Changelog'))

// Written pages. Anything in the sidebar that is not listed here renders the "coming soon" page.
const written: Record<string, { toc: TocItem[]; render: () => ReactElement }> = {
  [DOCS.introduction]: { toc: introductionToc, render: () => <Introduction /> },
  [DOCS.usingTheSystem]: { toc: usingTheSystemToc, render: () => <UsingTheSystem /> },
  [DOCS.namingConventions]: { toc: namingConventionsToc, render: () => <NamingConventions /> },
  [DOCS.changelog]: { toc: changelogToc, render: () => <Changelog /> },
  [DOCS.colors]: { toc: colorsToc, render: () => <Colors /> },
  [DOCS.typography]: { toc: typographyToc, render: () => <Typography /> },
  [DOCS.icons]: { toc: iconsToc, render: () => <Icons /> },
  [DOCS.logo]: { toc: logoToc, render: () => <Logo /> },
  [DOCS.brand]: { toc: brandToc, render: () => <Brand /> },
  [DOCS.spacing]: { toc: spacingToc, render: () => <Spacing /> },
  [DOCS.radius]: { toc: radiusToc, render: () => <Radius /> },
  [DOCS.effects]: { toc: effectsToc, render: () => <Effects /> },
  [DOCS.layoutGrid]: { toc: layoutGridToc, render: () => <LayoutGrid /> },
  [DOCS.theme]: { toc: themeToc, render: () => <Theme /> },
  [DOCS.assets]: { toc: assetsToc, render: () => <Assets /> },
  [DOCS.button]: { toc: buttonToc, render: () => <ButtonPage /> },
  [DOCS.input]: { toc: inputToc, render: () => <InputPage /> },
  [DOCS.password]: { toc: passwordToc, render: () => <PasswordPage /> },
  [DOCS.phoneNumber]: { toc: phoneNumberToc, render: () => <PhoneNumberPage /> },
  [DOCS.otpField]: { toc: otpFieldToc, render: () => <OtpFieldPage /> },
  [DOCS.textArea]: { toc: textAreaToc, render: () => <TextAreaPage /> },
  [DOCS.select]: { toc: selectToc, render: () => <SelectPage /> },
  [DOCS.dropdown]: { toc: dropdownToc, render: () => <DropdownPage /> },
  [DOCS.search]: { toc: searchToc, render: () => <SearchPage /> },
  [DOCS.checkbox]: { toc: checkboxToc, render: () => <CheckboxPage /> },
  [DOCS.radioButton]: { toc: radioButtonToc, render: () => <RadioButtonPage /> },
  [DOCS.switch]: { toc: switchToc, render: () => <SwitchPage /> },
  [DOCS.slider]: { toc: sliderToc, render: () => <SliderPage /> },
  [DOCS.datePicker]: { toc: datePickerToc, render: () => <DatePickerPage /> },
  [DOCS.calendar]: { toc: calendarToc, render: () => <CalendarPage /> },
  [DOCS.fileUpload]: { toc: fileUploadToc, render: () => <FileUploadPage /> },
  [DOCS.form]: { toc: formToc, render: () => <FormPage /> },
  [DOCS.breadcrumb]: { toc: breadcrumbToc, render: () => <BreadcrumbPage /> },
  [DOCS.tabs]: { toc: tabsToc, render: () => <TabsPage /> },
  [DOCS.pagination]: { toc: paginationToc, render: () => <PaginationPage /> },
  [DOCS.stepper]: { toc: stepperToc, render: () => <StepperPage /> },
  [DOCS.alert]: { toc: alertToc, render: () => <AlertPage /> },
  [DOCS.banner]: { toc: bannerToc, render: () => <BannerPage /> },
  [DOCS.toast]: { toc: toastToc, render: () => <ToastPage /> },
  [DOCS.tooltip]: { toc: tooltipToc, render: () => <TooltipPage /> },
  [DOCS.badge]: { toc: badgeToc, render: () => <BadgePage /> },
  [DOCS.progressBar]: { toc: progressBarToc, render: () => <ProgressBarPage /> },
  [DOCS.spinner]: { toc: spinnerToc, render: () => <SpinnerPage /> },
  [DOCS.skeleton]: { toc: skeletonToc, render: () => <SkeletonPage /> },
  [DOCS.emptyState]: { toc: emptyStateToc, render: () => <EmptyStatePage /> },
  [DOCS.dialog]: { toc: dialogToc, render: () => <DialogPage /> },
  [DOCS.drawer]: { toc: drawerToc, render: () => <DrawerPage /> },
  [DOCS.hoverCard]: { toc: hoverCardToc, render: () => <HoverCardPage /> },
  [DOCS.accordion]: { toc: accordionToc, render: () => <AccordionPage /> },
  [DOCS.avatar]: { toc: avatarToc, render: () => <AvatarPage /> },
  [DOCS.table]: { toc: tableToc, render: () => <TablePage /> },
  [DOCS.charts]: { toc: chartsToc, render: () => <ChartsPage /> },
  [DOCS.divider]: { toc: dividerToc, render: () => <DividerPage /> },
  [DOCS.codeArea]: { toc: codeAreaToc, render: () => <CodeAreaPage /> },
  [DOCS.onboardingAuth]: { toc: onboardingAuthToc, render: () => <OnboardingAuthPage /> },
  [DOCS.appShell]: { toc: appShellToc, render: () => <AppShellPage /> },
  [DOCS.learningPaths]: { toc: learningPathsToc, render: () => <LearningPathsPage /> },
  [DOCS.signIn]: { toc: signInToc, render: () => <SignInPage /> },
  [DOCS.signUp]: { toc: signUpToc, render: () => <SignUpPage /> },
  [DOCS.verification]: { toc: verificationToc, render: () => <VerificationPage /> },
  [DOCS.passwordReset]: { toc: passwordResetToc, render: () => <PasswordResetPage /> },
  [DOCS.resetEmailSent]: { toc: resetEmailSentToc, render: () => <ResetEmailSentPage /> },
  [DOCS.newPassword]: { toc: newPasswordToc, render: () => <NewPasswordPage /> },
  [DOCS.onboarding]: { toc: templateOnboardingToc, render: () => <TemplateOnboardingPage /> },
  [DOCS.sidebar]: { toc: templateSidebarToc, render: () => <TemplateSidebarPage /> },
}

const SITE = 'Matr Studio Design System'

/** Entry for every /docs/... URL: resolves the page from the nav tree and renders it inside the docs shell. */
export default function DocsApp() {
  const path = usePath()
  const atRoot = path === '/docs'

  useEffect(() => {
    if (atRoot) navigate(DOCS.home, { replace: true })
  }, [atRoot])

  const page = findPage(path)
  const entry = written[path]

  useEffect(() => {
    document.title = page ? `${page.title} · ${SITE}` : atRoot ? SITE : `Page not found · ${SITE}`
  }, [page, atRoot])

  if (atRoot) return null

  return (
    <DocsLayout path={path} section={page?.section} toc={entry?.toc}>
      <Suspense fallback={<div className="docs-page-loading" aria-busy="true" style={{ minHeight: '60vh' }} />}>
        {entry ? entry.render() : page ? <ComingSoon page={page} /> : <NotFound />}
      </Suspense>
    </DocsLayout>
  )
}
