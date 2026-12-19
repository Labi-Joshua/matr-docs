// Changelog content (Figma "Changelog • Desktop" 28:3548). Newest first. To add a release, put a new entry at the top of `releases`
// (and a matching entry at the top of changelog.toc.ts).

/** One group inside a release: a heading, an optional one-line note, and either bullets or a single paragraph. */
export interface ChangeGroup {
  title: string
  note?: string
  items?: string[]
  text?: string
}

export interface Release {
  /** Anchor id, e.g. "v0-5" (page URL #v0-5). */
  id: string
  /** Display name, e.g. "Version 0.5". */
  name: string
  /** Badge text next to the name, e.g. "Nov 2026 · Latest". */
  badge: string
  latest?: boolean
  headline: string
  summary: string
  groups: ChangeGroup[]
}

export const releases: Release[] = [
  {
    id: 'v0-5',
    name: 'Version 0.5',
    badge: 'Nov 2026 · Latest',
    latest: true,
    headline: 'Reorganised by function, naming conventions, and the Form, Charts and Brand pages',
    summary:
      'This release reorganises the file by function, introduces naming conventions, and builds the Form, Charts and Brand pages that were marked coming soon.',
    groups: [
      {
        title: 'Page structure',
        note: 'Pages follow the UX Planet naming guide: grouped by function, Title Case, singular.',
        items: [
          'Sections: Foundations, Actions & Forms, Navigation, Feedback & Status, Overlays, Data Display, Matr Studio Patterns, Templates, Utilities, Parked.',
          'Page names are Title Case and singular ("Button", "Hover Card", "Empty State"); ✨ NEW tags removed.',
          'New Naming Conventions page documents the rules for pages, components, properties, layers and tokens.',
          'Color Picker, Credit Card and Currency Amount moved to Parked.',
        ],
      },
      {
        title: 'Component names',
        note: 'Families now use slashes so they group in the Assets panel.',
        items: [
          '42 component sets renamed, e.g. Button / Primary, Sidebar / Header, File Upload / Area, Tabs / Vertical.',
          'Fixed "Siderbar", leading spaces and lowercase base parts (_Checkbox Base, _Radio Base, _Pagination Button Base).',
        ],
      },
      {
        title: 'Form (new page)',
        note: 'Building blocks and ready-made forms in the Matr Studio modal style.',
        items: [
          'Form / Header, Form / Footer (Right, Split, Stacked) and Form / Success.',
          'Form / Submit Resource, Contact Support, Report a Problem and Join Waitlist, each with Desktop and Mobile variants.',
        ],
      },
      {
        title: 'Charts (new page)',
        note: 'Charts for learner progress and the admin metrics dashboard.',
        items: [
          'Chart / Metric Card (Up, Down, Neutral), Chart / Bar (Vertical, Horizontal), Chart / Line (Line, Area) and Chart / Donut.',
          'Chart / Legend Item and Chart / Tooltip.',
        ],
      },
      {
        title: 'Brand (new page)',
        note: 'Brand pieces outside the app UI.',
        items: [
          'Brand / App Icon in 32, 48, 64 and 128.',
          'Brand / Email: Confirm email, Reset password, Waitlist invite, Path completed. Links, not codes; light and dark via theme mode.',
          'Brand / Share Card (1200 × 630) for achievements and new paths.',
        ],
      },
      {
        title: 'Documentation & visuals',
        note: 'How the file looks and reads.',
        items: [
          'Cover rebuilt around Matr Studio: headline with selection box, chips, lesson video, metric and donut cards, collaborator cursors and spacing redlines.',
          'Empty State illustrations redrawn in a soft grey plug-and-socket style that follows light and dark mode; cables only on connection states.',
          'About page rewritten to speak only to Matr Studio; Design Community File replaced by Using the System.',
          'Documentation frames, page headers, section headers, footers and preview panels now have square corners.',
          'Changelog restyled to match the Naming Conventions page.',
        ],
      },
      {
        title: 'Fixes',
        note: 'Smaller clean-ups across the file.',
        items: [
          'Footer URLs read www.matrstudio.com on every page.',
          'Missing Inter Display text on About and Radius switched to Manrope.',
          'App Shell, Onboarding & Auth and Learning Paths are now documented, with light and dark examples.',
          'Logo is now theme-aware: letters use text/text so the wordmark and monogram turn white in dark mode. Leftover artwork from the original kit removed from the monogram, and the empty monogram variant (no container) now shows the m. mark.',
        ],
      },
    ],
  },
  {
    id: 'v0-4',
    name: 'Version 0.4',
    badge: 'Oct 2026',
    headline: 'Matr Studio rebrand, App Shell, onboarding and learning path components',
    summary:
      'This release rebrands the system for Matr Studio and adds the components behind the app: navigation, notifications, onboarding, sign-in and learning paths. Every new component is built from existing tokens, text styles and components, so product screens stay linked to the library end to end and switch cleanly between light and dark mode.',
    groups: [
      {
        title: 'Matr Studio rebrand',
        note: 'Copy across the library now speaks for Matr Studio.',
        items: [
          'Library copy rewritten for Matr Studio across 1,018 text layers.',
          'Domains and emails now use matrstudio.com (for example hello@matrstudio.com).',
        ],
      },
      {
        title: 'App Shell (new page)',
        note: 'Everything that frames the app: navigation, top bar, notifications and the profile menu.',
        items: [
          'Sidebar: Expanded (desktop), Rail (tablet), Drawer and Drawer profile (phone), with a “No paths card” toggle for new learners.',
          'Top Bar: Desktop, Tablet and Mobile, built from Breadcrumb, Search Field, Button, Icon Button and Profile Menu.',
          'Nav Item, Nav Section Header, Path Nav Item (with Progress Ring and star) and Progress Ring.',
          'Notification Item, Notifications Panel (desktop popover and phone sheet) and Filter Chip.',
          'Profile Dropdown (desktop popover, phone drawer panel and bottom sheet), Profile Stat, Profile Menu and Profile Card.',
          'Icon Button, Search Field, Theme Switch, Support Card and No Paths Card.',
        ],
      },
      {
        title: 'Onboarding & Auth Parts (new page)',
        note: 'Pieces for sign-in, sign-up and onboarding.',
        items: [
          'Icon Tile in 36, 40, 48, 56 and 64px, in Primary, Success, Warning and Neutral tones.',
          'Onboarding Step Item (Default, Active, Done) and Help Chip.',
          'Mini Path Card (Compact, Faded, Featured).',
          'Sign-in Art for the split-screen sign-in and sign-up layouts.',
        ],
      },
      {
        title: 'Learning Paths (new page)',
        note: 'Components for discovering and following learning paths.',
        items: [
          'Path Cover with art for 7 topics, using the utility colour tokens so covers adapt to dark mode.',
          'Path Card (Default, In progress, Completed) with Star Button and level badge. All three are the same height: progress shows as a thin bar on the cover edge plus a status badge.',
          'Lesson Row (Default, Current, Done; quick-check badge optional, off by default) and Resource Row (generic icon or platform logo, Default and Hover, primary-coloured external link, colour-coded type badge).',
          'Path Fact for key details like lessons, time, level and cost.',
          'Lesson page: Video Embed (Poster, Unavailable), Article Preview (opens a reading window), Lesson Nav (Not done, Done), Up Next Card and Lesson Outline (Expanded list, or a Collapsed YouTube-style bar for mobile).',
          'Coming back and finishing: Resume Card (Desktop, Mobile) for “Continue learning”, Path Card and Path Nav Item Completed status, Rating (0 to 5 stars), Celebration Art (rocket through clouds) and Completion Modal (Celebrate, Celebrate full screen and Share full screen for mobile web, Share).',
          'Library: Resource Card (Video, Article, Tool) with a thumbnail, source chip, length, type badge, Save and Open.',
        ],
      },
      {
        title: 'Fixes',
        note: 'Small corrections found while building the app screens.',
        items: [
          'Icon strokes in the new components are centred, so open icons (like the sun) render fully.',
          'Logos inside Sidebar and Top Bar use the text token, so they stay visible in dark mode.',
        ],
      },
    ],
  },
  {
    id: 'v0-3',
    name: 'Version 0.3',
    badge: 'Jul 2026',
    headline: 'Foundation release: assets, colours, components, blocks and documentation',
    summary:
      "This release marks our most significant design system update yet. We've expanded the library with new assets, introduced production-ready components, refined our color foundations, and rebuilt key architectures to improve flexibility, consistency, and everyday design workflows.",
    groups: [
      {
        title: 'Assets & Resources',
        note: "We've significantly expanded the design asset ecosystem to support more real-world use cases and speed up interface creation.",
        items: [
          'Added 90 new Brand Logos with original and neutral variants.',
          'Introduced rounded Country Flags for every supported country.',
          'Expanded File Format Icons with 46 additional variants, bringing the total to 69.',
          'Redesigned the asset library layout for faster browsing and discovery.',
          'Updated naming conventions for improved consistency across the library.',
        ],
      },
      {
        title: 'Color System Refresh',
        note: 'Our color foundations have been refined to improve accessibility, scalability, and consistency across light and dark themes.',
        items: [
          'Added 17 new utility color systems with complete interaction tokens.',
          'Refined neutral palettes, state variables, and alpha fills for greater consistency.',
          'Improved accessibility, text contrast, and interaction states across the color system.',
        ],
      },
      {
        title: 'Logo & Typography',
        text: 'We’ve modernized our brand presentation with more flexible layouts and refreshed typography. Highlights include containerless logo variants, updated typefaces across all styles, and editable placeholders to speed up your mockup process.',
      },
      {
        title: 'Effects & Visual Foundations',
        text: 'We’ve streamlined our interaction effects to make them both more versatile and easier to use, with new focus styles including colorful outer rings and pastel borders.',
      },
      {
        title: 'Component Expansion',
        note: 'One of the largest component updates to date.',
        items: ['New: Stepper, Circular Progress Bar, Vertical Tabs, Switch Card, Radio Card and Checkbox Card.'],
      },
      {
        title: 'Ready-to-Use Blocks',
        note: 'Build complete experiences faster with reusable interface blocks.',
        items: [
          '10+ Sidebar layouts for modern dashboards and applications.',
          '5+ Onboarding flows for seamless user introductions and setup.',
          'Fully customizable and built using core design system components.',
        ],
      },
      {
        title: 'Forms & Inputs',
        text: 'Input components have been enhanced with richer layouts and improved usability, introducing features like required indicators, sublabels, info icons, character counters, multi-select support, and more flexible file upload workflows.',
      },
      {
        title: 'Flexible Architecture',
        note: 'Many components have been rebuilt around modular structures and slot-based composition.',
        items: [
          'Introduced slot-based architecture across the system.',
          'Reworked Drawer, Tabs, and Pagination for greater flexibility.',
          'Refined core component foundations, including Checkbox, Radio, Switch, Avatar, Skeleton, and Badge.',
        ],
      },
      {
        title: 'Productivity & Workflow Improvements',
        note: 'Quality-of-life improvements that help designers build interfaces faster.',
        items: [
          '50+ production-ready Dropdown examples.',
          '30+ Dialog examples.',
          'Accordion Blocks and Alert Blocks.',
          'Expanded Hover Card examples.',
          'New layout examples for Checkbox Groups and Radio Groups.',
          'Improved Progress Bar and Slider granularity.',
        ],
      },
      {
        title: 'Documentation Refresh',
        text: "We've refreshed our documentation by replacing traditional reference pages with practical, example-driven content and a cleaner format, making it easier to explore components and understand their real-world usage.",
      },
    ],
  },
]
