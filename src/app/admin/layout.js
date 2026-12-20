export const metadata = {
  title: { default: "Admin | Growoora", template: "%s | Growoora Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen bg-[#F4F4F0] text-[#111111]">{children}</div>;
}
