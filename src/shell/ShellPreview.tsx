import { AppShell } from './components/AppShell'
import type { NavItem } from './components/MainNav'

export default function ShellPreview() {
  // Main navigation items matching SMSC structure
  const navigationItems: NavItem[] = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: 'dashboard',
      isActive: true,
    },
    {
      label: 'Case Queues',
      href: '/cases',
      icon: 'cases',
      children: [
        { label: 'All Cases', href: '/cases/all' },
        { label: 'My Cases', href: '/cases/my' },
        { label: 'Escalated', href: '/cases/escalated' },
      ],
    },
    {
      label: 'Workforce Management',
      href: '/workforce',
      icon: 'workforce',
    },
    {
      label: 'Accounts',
      href: '/accounts',
      icon: 'accounts',
      children: [
        { label: 'All Accounts', href: '/accounts/all' },
        { label: 'Terminated Accounts', href: '/accounts/terminated' },
      ],
    },
  ]

  // Utility navigation items
  const utilityItems: NavItem[] = [
    {
      label: 'Notifications',
      href: '/notifications',
      icon: 'notifications',
    },
    {
      label: 'Settings',
      href: '/settings',
      icon: 'settings',
    },
    {
      label: 'Help',
      href: '/help',
      icon: 'help',
    },
  ]

  // Sample user data
  const user = {
    name: 'David Elson',
    email: 'david.elson@sophos.com',
    role: 'TA2 - Threat Analyst',
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      utilityItems={utilityItems}
      user={user}
      notificationCount={3}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
      onClaimCase={() => console.log('Claim Case clicked')}
      onNotificationsClick={() => console.log('Notifications clicked')}
    >
      {/* Sample content area */}
      <div className="p-6 lg:p-8">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            Welcome back, David. Here's your operational overview.
          </p>
        </header>

        {/* Sample stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          {[
            { label: 'Total', value: '283', color: 'text-emerald-600' },
            { label: 'New (Last 6 Months)', value: '77', color: 'text-blue-600' },
            { label: 'Expiring Soon', value: '103', color: 'text-blue-600' },
            { label: 'MDR Essential', value: '105', color: 'text-slate-700 dark:text-slate-300' },
            { label: 'MDR Complete', value: '105', color: 'text-slate-700 dark:text-slate-300' },
            { label: 'Managed Risk', value: '105', color: 'text-slate-700 dark:text-slate-300' },
            { label: 'IR/Rapid Response', value: '105', color: 'text-slate-700 dark:text-slate-300' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4"
            >
              <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Placeholder content */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-8">
          <p className="text-slate-600 dark:text-slate-400 text-center">
            Section content will render here. Design your sections with{' '}
            <code className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-sm font-mono">
              /design-screen
            </code>
          </p>
        </div>
      </div>
    </AppShell>
  )
}
