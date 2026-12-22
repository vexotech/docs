type SidebarData = SidebarItem[];

export type SidebarItem = {
    name: string;
    title: string;
    href?: string;
    isCollapsible?: boolean;
    defaultOpen?: boolean;
    children?: SidebarItem[];
}

export const sidebarData: SidebarData = [
    {
        name: 'get-started',
        title: 'Get started',
        isCollapsible: true,
        defaultOpen: true,
        children: [
            { title: 'Introduction', name: 'introduction', href: '/get-started/introduction' },
            { title: 'Quickstart', name: 'quick-start', href: '/get-started/quick-start' },
        ]
    },
    {
        name: 'react-native-guide',
        title: 'React Native Guide',
        isCollapsible: true,
        defaultOpen: false,
        children: [
            { title: 'Introduction', name: 'rn-introduction', href: '/react-native-guide/introduction' },
            { title: 'Integration', name: 'rn-integration', href: '/react-native-guide/integration' },
            { title: 'Upgrading to Expo SDK 58', name: 'rn-expo-sdk-58', href: '/react-native-guide/expo-sdk-58' },
            { title: 'App Store & Play Compliance', name: 'store-compliance', href: '/react-native-guide/store-compliance' },
            {
                name: 'mobile-features',
                title: 'Mobile Features',
                isCollapsible: true,
                defaultOpen: false,
                children: [
                    { title: 'Overview', name: 'overview', href: '/react-native-guide/mobile-features/overview' },
                    {
                        name: 'dashboard',
                        title: 'Dashboard',
                        isCollapsible: true,
                        defaultOpen: false,
                        children: [
                            { title: 'Introduction', name: 'rn-dashboard-intro', href: '/react-native-guide/mobile-features/dashboard/introduction' },
                            { title: 'Active Users', name: 'active-users', href: '/react-native-guide/mobile-features/dashboard/active-users' },
                            { title: 'Session Time', name: 'average-session', href: '/react-native-guide/mobile-features/dashboard/average-session' },
                            { title: 'Unique Downloads', name: 'unique-downloads', href: '/react-native-guide/mobile-features/dashboard/unique-downloads' },
                            { title: 'Total Sessions', name: 'total-sessions', href: '/react-native-guide/mobile-features/dashboard/total-sessions' },
                            { title: 'Users by Country', name: 'users-by-country', href: '/react-native-guide/mobile-features/dashboard/users-by-country' },
                            { title: 'User Devices', name: 'users-devices', href: '/react-native-guide/mobile-features/dashboard/users-devices' },
                            { title: 'Version Adoption', name: 'version-adoption', href: '/react-native-guide/mobile-features/dashboard/version-adoption' },
                            { title: 'App Usage', name: 'app-intensity', href: '/react-native-guide/mobile-features/dashboard/app-intensity' },
                            { title: 'Errors', name: 'errors', href: '/react-native-guide/mobile-features/dashboard/errors' },
                            { title: 'Network Stats', name: 'network-stats', href: '/react-native-guide/mobile-features/dashboard/network-stats' },
                            { title: 'Performance', name: 'performance', href: '/react-native-guide/mobile-features/dashboard/performance' },
                            { title: 'Retention', name: 'retention', href: '/react-native-guide/mobile-features/dashboard/retention' },
                            { title: 'Customize your Dashboard', name: 'customize-dashboard', href: '/react-native-guide/mobile-features/dashboard/customize-dashboard' },
                            { title: 'Funnels', name: 'funnels', href: '/react-native-guide/mobile-features/dashboard/funnels' },
                            { title: 'Engagement Matrix', name: 'engagement-matrix', href: '/react-native-guide/mobile-features/dashboard/engagement-matrix' },
                            { title: 'User Flow', name: 'user-flow', href: '/react-native-guide/mobile-features/dashboard/user-flow' },
                            { title: 'Custom Metrics', name: 'custom-metrics', href: '/react-native-guide/mobile-features/dashboard/custom-metrics' },
                        ]
                    },
                    { title: 'Cohorts and Saved Segments', name: 'cohorts-segments', href: '/react-native-guide/mobile-features/cohorts-segments' },
                    { title: 'People', name: 'people', href: '/react-native-guide/mobile-features/people' },
                    { title: 'Locations', name: 'locations', href: '/react-native-guide/mobile-features/locations' },
                    { title: 'Error Triage', name: 'error-triage', href: '/react-native-guide/mobile-features/error-triage' },
                    { title: 'Release Health', name: 'release-health', href: '/react-native-guide/mobile-features/release-health' },
                    { title: 'Session Replays', name: 'session-replays', href: '/react-native-guide/mobile-features/session-replays' },
                    { title: 'Heatmaps', name: 'session-replays-heatmaps', href: '/react-native-guide/mobile-features/session-replays-heatmaps' },
                    { title: 'Console Logs', name: 'console-logs', href: '/react-native-guide/mobile-features/console-logs' },
                    { title: 'Custom Events', name: 'custom-events', href: '/react-native-guide/mobile-features/custom-events' },
                    { title: 'In-App Surveys', name: 'surveys', href: '/react-native-guide/mobile-features/surveys' },
                    { title: 'Ask Vexo and AI Summaries', name: 'ask-vexo', href: '/react-native-guide/mobile-features/ask-vexo' },
                    { title: 'Feature Flags', name: 'feature-flags', href: '/react-native-guide/mobile-features/feature-flags' },
                ]
            },
            { title: 'Mobile Publishing', name: 'mobile-publishing', href: '/react-native-guide/mobile-publishing' },
            { title: 'Mobile Settings', name: 'mobile-settings', href: '/react-native-guide/mobile-settings' },
        ]
    },
    {
        name: 'migrate',
        title: 'Migrate',
        isCollapsible: true,
        defaultOpen: false,
        children: [
            { title: 'Migrate from Smartlook', name: 'migrate-smartlook', href: '/migrate/smartlook' },
            { title: 'Migrate from UXCam', name: 'migrate-uxcam', href: '/migrate/uxcam' },
            { title: 'Migrate from LogRocket', name: 'migrate-logrocket', href: '/migrate/logrocket' },
        ]
    },
    {
        name: 'web-guide',
        title: 'Web Guide',
        isCollapsible: true,
        defaultOpen: false,
        children: [
            { title: 'Introduction', name: 'web-introduction', href: '/web-guide/introduction' },
            { title: 'Integration', name: 'web-integration', href: '/web-guide/integration' },
            {
                name: 'web-features',
                title: 'Web Features',
                isCollapsible: true,
                defaultOpen: false,
                children: [
                    { title: 'Overview', name: 'web-overview', href: '/web-guide/web-features/overview' },
                    {
                        name: 'web-dashboard',
                        title: 'Dashboard',
                        isCollapsible: true,
                        defaultOpen: false,
                        children: [
                            { title: 'Introduction', name: 'web-dashboard-intro', href: '/web-guide/web-features/dashboard/introduction' },
                            { title: 'Active Users', name: 'web-active-users', href: '/web-guide/web-features/dashboard/active-users' },
                            { title: 'Session Time', name: 'web-session-time', href: '/web-guide/web-features/dashboard/session-time' },
                            { title: 'New Users', name: 'web-new-users', href: '/web-guide/web-features/dashboard/new-users' },
                            { title: 'Total Sessions', name: 'web-total-sessions', href: '/web-guide/web-features/dashboard/total-sessions' },
                            { title: 'Web Usage', name: 'web-usage', href: '/web-guide/web-features/dashboard/web-usage' },
                            { title: 'Device Distribution', name: 'web-device-distribution', href: '/web-guide/web-features/dashboard/device-distribution' },
                            { title: 'OS Distribution', name: 'web-os-distribution', href: '/web-guide/web-features/dashboard/os-distribution' },
                            { title: 'Browser Distribution', name: 'web-browser-distribution', href: '/web-guide/web-features/dashboard/browser-distribution' },
                            { title: 'Geographic Insights', name: 'web-geographic-insights', href: '/web-guide/web-features/dashboard/geographic-insights' },
                            { title: 'Referrers', name: 'web-referrers', href: '/web-guide/web-features/dashboard/referrers' },
                            { title: 'UTMs', name: 'web-utms', href: '/web-guide/web-features/dashboard/utms' },
                            { title: 'Routes', name: 'web-routes', href: '/web-guide/web-features/dashboard/routes' },
                            { title: 'Errors', name: 'web-errors', href: '/web-guide/web-features/dashboard/errors' },
                            { title: 'Network Stats', name: 'web-network-stats', href: '/web-guide/web-features/dashboard/network-stats' },
                            { title: 'Customize your Dashboard', name: 'web-customize-dashboard', href: '/web-guide/web-features/dashboard/customize-dashboard' },
                            { title: 'Funnels', name: 'web-funnels', href: '/web-guide/web-features/dashboard/funnels' },
                        ]
                    },
                    { title: 'People', name: 'web-people', href: '/web-guide/web-features/people' },
                    { title: 'Locations', name: 'web-locations', href: '/web-guide/web-features/locations' },
                    { title: 'Session Replays', name: 'web-session-replays', href: '/web-guide/web-features/session-replays' },
                    { title: 'Custom Events', name: 'web-custom-events', href: '/web-guide/web-features/custom-events' },
                ]
            },
        ]
    },
    {
        name: 'server-side',
        title: 'Server-side',
        isCollapsible: true,
        defaultOpen: false,
        children: [
            { title: 'Server-side capture', name: 'server-side-capture', href: '/server-side/capture' },
        ]
    },
    {
        name: 'integrations',
        title: 'Integrations',
        isCollapsible: true,
        defaultOpen: false,
        children: [
            { title: 'Revenue analytics', name: 'revenue-analytics', href: '/integrations/revenue-analytics' },
            { title: 'Install attribution', name: 'attribution', href: '/integrations/attribution' },
            { title: 'PagerDuty', name: 'pagerduty', href: '/integrations/pagerduty' },
            { title: 'Segment as a source', name: 'segment-source', href: '/integrations/segment-source' },
            { title: 'Linear', name: 'linear', href: '/integrations/linear' },
            { title: 'Zapier', name: 'zapier', href: '/integrations/zapier' },
        ]
    },
    {
        name: 'settings',
        title: 'Settings',
        isCollapsible: true,
        defaultOpen: false,
        children: [
            { title: 'Account Settings', name: 'account-settings', href: '/settings/account-settings' },
            { title: 'Two-Factor Authentication', name: 'two-factor-authentication', href: '/settings/two-factor-authentication' },
            { title: 'API Tokens', name: 'api-tokens', href: '/settings/api-tokens' },
            { title: 'MCP Server', name: 'mcp-server', href: '/settings/mcp-server' },
            { title: 'Billing', name: 'billing', href: '/settings/billing' },
            { title: 'Subscription', name: 'subscription', href: '/settings/subscription' },
            { title: 'Business Package', name: 'business', href: '/settings/business' },
            { title: 'Usage and Limits', name: 'usage-limits', href: '/settings/usage-limits' },
            {
                name: 'app-settings',
                title: 'App Settings',
                isCollapsible: true,
                defaultOpen: false,
                children: [
                    { title: 'General Information', name: 'app-general-information', href: '/settings/app-settings/app-general-information' },
                    { title: 'Email Digests', name: 'digests', href: '/settings/app-settings/digests' },
                    { title: 'Webhooks', name: 'webhooks', href: '/settings/app-settings/webhooks' },
                    { title: 'Export API', name: 'export-api', href: '/settings/app-settings/export-api' },
                    { title: 'Alerts', name: 'alerts', href: '/settings/app-settings/alerts' },
                    { title: 'Integrations', name: 'integrations', href: '/settings/app-settings/integrations' },
                    { title: 'Team and Roles', name: 'team', href: '/settings/app-settings/team' },
                    { title: 'Audit Log', name: 'audit-log', href: '/settings/app-settings/audit-log' },
                    { title: 'Delete Application', name: 'delete-application', href: '/settings/app-settings/delete-application' },
                ]
            },
            { title: 'Data Retention', name: 'data-retention', href: '/settings/data-retention' },
            { title: 'SSO and Team Security', name: 'team-security', href: '/settings/team-security' },
        ]
    },
    { title: 'Contact Vexo', name: 'contact-vexo', href: '/contact-vexo' },
    { title: 'Changelog', name: 'changelog', href: '/changelog' }
];
