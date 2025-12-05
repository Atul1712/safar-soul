// Chart components temporarily disabled due to recharts compatibility issues
// These components can be re-enabled when recharts is properly configured

export const ChartContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="p-4 border rounded-lg">
    <p className="text-sm text-muted-foreground">Chart components temporarily disabled</p>
    {children}
  </div>
);

export const ChartTooltip = () => null;
export const ChartTooltipContent = () => null;
export const THEMES = { light: "", dark: ".dark" };