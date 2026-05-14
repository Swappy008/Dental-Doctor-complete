// Admin routes have their own layout — no website ThemeProvider/navbar
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
