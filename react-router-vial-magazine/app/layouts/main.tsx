import { Outlet, useNavigate, useLocation } from "react-router";
import { ExpandableTabs, type Tab } from "~/components/ui/expandable-tabs";
import { ShoppingBag, Newspaper } from "lucide-react";
import { useEffect, useState } from "react";

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTab, setSelectedTab] = useState<number | null>(null);

  const tabs: Tab[] = [
    { title: "Magazine", icon: Newspaper },
    { title: "Store", icon: ShoppingBag },
  ];

  // Set active tab based on current location
  useEffect(() => {
    if (location.pathname.startsWith("post") || location.pathname === "/") {
      setSelectedTab(0);
    } else if (location.pathname.startsWith("/shop")) {
      setSelectedTab(1);
    } else {
      setSelectedTab(null);
    }
  }, [location.pathname]);

  const handleTabChange = (index: number | null) => {
    if (index === 0) {
      navigate("/");
    } else if (index === 1) {
      navigate("/shop");
    }
    setSelectedTab(index);
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-center">
            <ExpandableTabs
              tabs={tabs}
              activeColor="text-blue-500"
              className="border-blue-200 dark:border-blue-800"
              onChange={handleTabChange}
            />
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
