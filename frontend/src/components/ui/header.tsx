import { Link } from "react-router-dom"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/shadcn/navigation-menu.tsx"

const Header = () => {
  return (
    <div className="flex w-full items-center justify-center p-4">
      <div className="flex w-3/4 items-center justify-around p-2  border-2 rounded-2xl">
        <a
          href="/"
          className="text-2xl font-semibold"
        >
          CoodRoom
        </a>

        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link to="/login" />}
                className={navigationMenuTriggerStyle()}
              >
                Login
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  )
}

export default Header
