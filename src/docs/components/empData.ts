// The 30 Empty State variants from Figma (component set "Empty State", property "Variant"): the exact title, copy and
// actions of each. The glyph artwork lives in empGlyphs.ts.

export type EmptyStateVariant =
  | 'access-denied' | 'activity' | 'bookmark' | 'calendar' | 'campaigns' | 'cart' | 'comments' | 'contact'
  | 'dashboard' | 'data' | 'downloads' | 'fetching-data' | 'file-upload' | 'filter' | 'inbox' | 'integrations'
  | 'internet-connection' | 'nothing-to-analyze' | 'notifications' | 'payment-method' | 'pending-requests'
  | 'reports' | 'reviews' | 'saved-items' | 'search-result' | 'subscription-expired' | 'tasks'
  | 'unexpected-error' | 'welcome' | 'workspace'

export interface EmptyStateAction {
  label: string
  primary?: boolean
}

export interface EmptyStateContent {
  /** Name shown in the Figma "Variant" property. */
  name: string
  title: string
  description: string
  actions?: EmptyStateAction[]
}

export const emptyStates: Record<EmptyStateVariant, EmptyStateContent> = {
  'access-denied': {
    name: 'Access Denied', title: 'Access Denied', description: 'You don’t have access to this page',
    actions: [{ label: 'Contact Admin' }, { label: 'Request Access', primary: true }],
  },
  activity: { name: 'Activity', title: 'No Recent Activity', description: 'Actions you take will appear here' },
  bookmark: { name: 'Bookmark', title: 'No Bookmarks', description: 'Your saved items will appear here once added' },
  calendar: { name: 'Calendar', title: 'Empty Schedule', description: 'No events scheduled. Plan your week by creating your first event' },
  campaigns: { name: 'Campaigns', title: 'No Campaigns', description: 'Create your first campaign to reach your audience' },
  cart: { name: 'Cart', title: 'Empty Cart', description: 'Browse products and add them here' },
  comments: { name: 'Comments', title: 'No comments yet', description: 'Be the first to comment!' },
  contact: { name: 'Contact', title: 'No Contacts', description: 'Add your first contact to stay connected' },
  dashboard: { name: 'Dashboard', title: 'Empty Dashboard', description: 'Once you add data, charts will appear here' },
  data: {
    name: 'Data', title: 'No Data Yet', description: 'You don’t have any projects yet. Create your first one to get started',
    actions: [{ label: 'Create Project', primary: true }],
  },
  downloads: { name: 'Downloads', title: 'No saves yet', description: 'You haven’t saved any file yet.' },
  'fetching-data': { name: 'Fetching Data', title: 'Fetching Data', description: 'Sit tight while we load your content.' },
  'file-upload': { name: 'File Upload', title: 'No Files Uploaded', description: 'Once you upload, your files will show up here' },
  filter: { name: 'Filter', title: 'Filters too strict?', description: 'Update your filters to expand your search' },
  inbox: { name: 'Inbox', title: 'Empty Inbox', description: 'Start chatting to see your messages here' },
  integrations: { name: 'Integrations', title: 'No Integrations Connected', description: 'Connect an integration to automate your workflow' },
  'internet-connection': {
    name: 'Internet Connection', title: 'No Internet Connection', description: 'You’re offline. We’ll reconnect automatically when you’re back online',
    actions: [{ label: 'Refresh Page', primary: true }],
  },
  'nothing-to-analyze': { name: 'Nothing to Analyze', title: 'Nothing To Analyze', description: 'Once you generate traffic, insights will show here' },
  notifications: { name: 'Notifications', title: 'All caught up!', description: 'You’re all caught up. No new notifications' },
  'payment-method': { name: 'Payment Method', title: 'No Payment Method', description: 'Add billing details to continue your subscription' },
  'pending-requests': { name: 'Pending Requests', title: 'No pending requests', description: 'Pending invites will appear here' },
  reports: { name: 'Reports', title: 'No Reports Yet', description: 'Run your first report to see analytics' },
  reviews: { name: 'Reviews', title: 'No Reviews', description: 'No reviews yet. Be the first to leave one.' },
  'saved-items': { name: 'Saved Items', title: 'No Saved Items', description: 'Tap the heart icon to add favorites' },
  'search-result': {
    name: 'Search Result', title: 'No Search Results', description: 'No results found. Try different keyword or adjusting your search filters',
  },
  'subscription-expired': { name: 'Subscription Expired', title: 'Subscription Expired', description: 'Renew your subscription to keep going' },
  tasks: { name: 'Tasks', title: 'No Tasks', description: 'Create your first task to organize your work' },
  'unexpected-error': { name: 'Unexpected Error', title: 'Unexpected Error', description: 'Something went wrong. Please try again later or refresh the page' },
  welcome: { name: 'Welcome', title: 'Welcome aboard!', description: 'Follow a few quick steps to set things up' },
  workspace: { name: 'Workspace', title: 'No Workspace', description: 'Create your first workspace to get started' },
}

/** Figma's order of the variants (the Variant property's values). */
export const emptyStateOrder: EmptyStateVariant[] = [
  'access-denied', 'activity', 'bookmark', 'calendar', 'campaigns', 'cart', 'comments', 'contact', 'dashboard', 'data',
  'downloads', 'fetching-data', 'file-upload', 'filter', 'inbox', 'integrations', 'internet-connection', 'nothing-to-analyze',
  'notifications', 'payment-method', 'pending-requests', 'reports', 'reviews', 'saved-items', 'search-result',
  'subscription-expired', 'tasks', 'unexpected-error', 'welcome', 'workspace',
]
