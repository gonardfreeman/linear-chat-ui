import { NavigationMenu, NavigationMenuList } from "@/components/ui/navigation-menu";
import { INGEST_PATH, QUERY_PATH, ROOT_PATH } from "@/constants/routes";

import NavigationMenuCustom from "./components/StyledNavigationLink";

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      <div className="flex h-12 items-center justify-between px-6">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuCustom path={ROOT_PATH} label="Home" />
            <NavigationMenuCustom path={INGEST_PATH} label="Ingest" />
            <NavigationMenuCustom path={QUERY_PATH} label="Query" />
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}

export default Header;
