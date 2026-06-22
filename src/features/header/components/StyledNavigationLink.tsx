import { NavLink } from "react-router";

import { NavigationMenuLink, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

function NavigationMenuCustom({ path, label }: { path: string; label: string }) {
  return (
    <NavigationMenuLink
      render={<NavLink to={path} end />}
      className={cn(navigationMenuTriggerStyle(), "text-sm")}
    >
      {label}
    </NavigationMenuLink>
  );
}

export default NavigationMenuCustom;
