import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata = {
  title: "Shopper",
  description: "Online Shopping Website",
};

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}
