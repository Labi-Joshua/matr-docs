import { useEffect } from 'react'
import type { ReactElement } from 'react'
import { navigate, usePath } from '../router'
import { DocsLayout } from './components/DocsLayout'
import type { TocItem } from './components/OnThisPage'
import { findPage } from './nav'
import { DOCS } from './paths'
import ComingSoon from './pages/ComingSoon'
import Introduction from './pages/Introduction'
import { introductionToc } from './pages/introduction.toc'
import NotFound from './pages/NotFound'
import OnboardingAuthPage from './pages/patterns/OnboardingAuth'
import { onboardingAuthToc } from './pages/patterns/onboardingAuth.toc'
import AppShellPage from './pages/patterns/AppShell'
import { appShellToc } from './pages/patterns/appShell.toc'
import LearningPathsPage from './pages/patterns/LearningPaths'
import { learningPathsToc } from './pages/patterns/learningPaths.toc'
import SignInPage from './pages/templates/SignIn'
import { signInToc } from './pages/templates/signIn.toc'
import SignUpPage from './pages/templates/SignUp'
import { signUpToc } from './pages/templates/signUp.toc'
import VerificationPage from './pages/templates/Verification'
import { verificationToc } from './pages/templates/verification.toc'
import PasswordResetPage from './pages/templates/PasswordReset'
import { passwordResetToc } from './pages/templates/passwordReset.toc'
import ResetEmailSentPage from './pages/templates/ResetEmailSent'
import { resetEmailSentToc } from './pages/templates/resetEmailSent.toc'
import NewPasswordPage from './pages/templates/NewPassword'
import { newPasswordToc } from './pages/templates/newPassword.toc'
import TemplateOnboardingPage from './pages/templates/TemplateOnboarding'
import { templateOnboardingToc } from './pages/templates/templateOnboarding.toc'
import TemplateSidebarPage from './pages/templates/TemplateSidebar'
import { templateSidebarToc } from './pages/templates/templateSidebar.toc'
import DialogPage from './pages/components/Dialog'
import { dialogToc } from './pages/components/dialog.toc'
import DrawerPage from './pages/components/Drawer'
import { drawerToc } from './pages/components/drawer.toc'
import HoverCardPage from './pages/components/HoverCard'
import { hoverCardToc } from './pages/components/hoverCard.toc'
import AccordionPage from './pages/components/Accordion'
import { accordionToc } from './pages/components/accordion.toc'
import AvatarPage from './pages/components/Avatar'
import { avatarToc } from './pages/components/avatar.toc'
import TablePage from './pages/components/Table'
import { tableToc } from './pages/components/table.toc'
import ChartsPage from './pages/components/Charts'
import { chartsToc } from './pages/components/charts.toc'
import DividerPage from './pages/components/Divider'
import { dividerToc } from './pages/components/divider.toc'
import CodeAreaPage from './pages/components/CodeArea'
import { codeAreaToc } from './pages/components/codeArea.toc'
import BreadcrumbPage from './pages/components/Breadcrumb'
import { breadcrumbToc } from './pages/components/breadcrumb.toc'
import TabsPage from './pages/components/Tabs'
import { tabsToc } from './pages/components/tabs.toc'
import PaginationPage from './pages/components/Pagination'
import { paginationToc } from './pages/components/pagination.toc'
import StepperPage from './pages/components/Stepper'
import { stepperToc } from './pages/components/stepper.toc'
import AlertPage from './pages/components/Alert'
import { alertToc } from './pages/components/alert.toc'
import BannerPage from './pages/components/Banner'
import { bannerToc } from './pages/components/banner.toc'
import ToastPage from './pages/components/Toast'
import { toastToc } from './pages/components/toast.toc'
import TooltipPage from './pages/components/Tooltip'
import { tooltipToc } from './pages/components/tooltip.toc'
import BadgePage from './pages/components/Badge'
import { badgeToc } from './pages/components/badge.toc'
import ProgressBarPage from './pages/components/ProgressBar'
import { progressBarToc } from './pages/components/progressBar.toc'
import SpinnerPage from './pages/components/Spinner'
import { spinnerToc } from './pages/components/spinner.toc'
import SkeletonPage from './pages/components/Skeleton'
import { skeletonToc } from './pages/components/skeleton.toc'
import EmptyStatePage from './pages/components/EmptyState'
import { emptyStateToc } from './pages/components/emptyState.toc'
import ButtonPage from './pages/components/Button'
import { buttonToc } from './pages/components/button.toc'
import InputPage from './pages/components/Input'
import { inputToc } from './pages/components/input.toc'
import PasswordPage from './pages/components/Password'
import { passwordToc } from './pages/components/password.toc'
import PhoneNumberPage from './pages/components/PhoneNumber'
import { phoneNumberToc } from './pages/components/phoneNumber.toc'
import OtpFieldPage from './pages/components/OtpField'
import { otpFieldToc } from './pages/components/otpField.toc'
import TextAreaPage from './pages/components/TextArea'
import { textAreaToc } from './pages/components/textArea.toc'
import SelectPage from './pages/components/Select'
import { selectToc } from './pages/components/select.toc'
import DropdownPage from './pages/components/Dropdown'
import { dropdownToc } from './pages/components/dropdown.toc'
import SearchPage from './pages/components/Search'
import { searchToc } from './pages/components/search.toc'
import CheckboxPage from './pages/components/Checkbox'
import { checkboxToc } from './pages/components/checkbox.toc'
import RadioButtonPage from './pages/components/RadioButton'
import { radioButtonToc } from './pages/components/radioButton.toc'
import SwitchPage from './pages/components/Switch'
import { switchToc } from './pages/components/switch.toc'
import SliderPage from './pages/components/Slider'
import { sliderToc } from './pages/components/slider.toc'
import DatePickerPage from './pages/components/DatePicker'
import { datePickerToc } from './pages/components/datePicker.toc'
import CalendarPage from './pages/components/Calendar'
import { calendarToc } from './pages/components/calendar.toc'
import FileUploadPage from './pages/components/FileUpload'
import { fileUploadToc } from './pages/components/fileUpload.toc'
import FormPage from './pages/components/Form'
import { formToc } from './pages/components/form.toc'
import Colors from './pages/foundations/Colors'
import { colorsToc } from './pages/foundations/colors.toc'
import Typography from './pages/foundations/Typography'
import { typographyToc } from './pages/foundations/typography.toc'
import Icons from './pages/foundations/Icons'
import { iconsToc } from './pages/foundations/icons.toc'
import Logo from './pages/foundations/Logo'
import { logoToc } from './pages/foundations/logo.toc'
import Brand from './pages/foundations/Brand'
import { brandToc } from './pages/foundations/brand.toc'
import Spacing from './pages/foundations/Spacing'
import { spacingToc } from './pages/foundations/spacing.toc'
import Radius from './pages/foundations/Radius'
import { radiusToc } from './pages/foundations/radius.toc'
import Effects from './pages/foundations/Effects'
import { effectsToc } from './pages/foundations/effects.toc'
import LayoutGrid from './pages/foundations/LayoutGrid'
import { layoutGridToc } from './pages/foundations/layoutGrid.toc'
import Theme from './pages/foundations/Theme'
import { themeToc } from './pages/foundations/theme.toc'
import Assets from './pages/foundations/Assets'
import { assetsToc } from './pages/foundations/assets.toc'
import UsingTheSystem from './pages/UsingTheSystem'
import { usingTheSystemToc } from './pages/usingTheSystem.toc'
import NamingConventions from './pages/NamingConventions'
import { namingConventionsToc } from './pages/namingConventions.toc'
import Changelog from './pages/Changelog'
import { changelogToc } from './pages/changelog.toc'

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
      {entry ? entry.render() : page ? <ComingSoon page={page} /> : <NotFound />}
    </DocsLayout>
  )
}
