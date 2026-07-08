'use client';

export default function SettingsPage() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Manage your workspace settings and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Workspace Settings */}
        <div className="rounded-lg border">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold">Workspace</h2>
          </div>
          <div className="space-y-4 p-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Workspace Name</label>
              <input
                type="text"
                placeholder="Your workspace name"
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Plan</label>
              <p className="rounded-lg border bg-muted/50 px-3 py-2 text-sm">Free Tier</p>
            </div>
          </div>
        </div>

        {/* Profile Settings */}
        <div className="rounded-lg border">
          <div className="border-b px-6 py-4">
            <h2 className="text-lg font-semibold">Profile</h2>
          </div>
          <div className="space-y-4 p-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Display Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}