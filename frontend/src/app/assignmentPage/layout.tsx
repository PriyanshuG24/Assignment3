import Navbar from "@/components/assignmentHome/layout/Navbar";
import "./globals.css";
import { Arimo } from 'next/font/google';

const arimo = Arimo({
  subsets: ['latin'],
  variable: '--font-arimo',
  weight: ['400', '500', '600', '700'],
  style: 'normal',
  display: 'swap',
});

export default function AssignmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`bg-glass-pattern px-2 py-4 ${arimo.variable}`}>
      <Navbar />
      <main >{children}</main>
    </div>
  );
}
