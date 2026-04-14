"use client"
import React, { useContext } from "react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

import freshLogo from "../../../assets/images/FreshCartLogo.png"
import { CiHeart } from "react-icons/ci"
import { FaCartShopping, FaClipboardUser } from "react-icons/fa6"
import Link from "next/link"
import { signOut, useSession } from "next-auth/react"
import { BiSolidExit } from "react-icons/bi";
import { Button } from "@/components/ui/button"
import { redirect } from "next/dist/server/api-utils"
import { cardcontext } from "@/app/_context/CartContextProvider"


export default function Navbar() {

const { numofcartItems } = useContext(cardcontext) as any;
  const session = useSession()


  function Logout() {
    signOut({ redirect: true, callbackUrl: "/login" })
  }


  return (
    <nav className="bg-white border-b border-gray-100 py-3 px-6 md:px-20 flex items-center justify-between gap-4 sticky top-0 z-50">

      <Link href="/" className="shrink-0">
        <img
          src={freshLogo.src}
          alt="FreshCart Logo"
          className="h-9 w-auto object-contain"
        />
      </Link>

      {/* input */}
      <div className="hidden md:block flex-1 max-w-xl relative group">


        <input
          type="text"
          placeholder="Search for products, brands and more..."
          className="w-full px-5 py-2.5 pr-12 rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />

      </div>

      <div className="flex items-center gap-2">
        <NavigationMenu delayDuration={0}>
          <NavigationMenuList>

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/">Home</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/shop">Shop</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/">Categories</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>


            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/">Brands</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-4 ml-2 border-l pl-4 text-gray-700">
          {/* fav */}
          <Link href="/" className="hover:text-green-600 transition-colors relative">
            <CiHeart className="text-2xl" />
          </Link>

        {/* cart */}

          <Link href="/cart" className="hover:text-green-600 transition-colors relative inline-block p-2">
            <FaCartShopping className="text-2xl" />

           
              <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[10px]  text-white/80">
                {numofcartItems}
              </span>
           
          </Link>

          {/* user */}
          <Link href="/" className="hover:text-green-600 transition-colors">
            <FaClipboardUser className="text-xl" />
          </Link>


          {
            session.data ? <Button onClick={Logout} className=" bg-green-700 text-3xl cursor-pointer">
              <BiSolidExit />
            </Button> : <>
              <Link href="/Signup" className="hover:text-green-600 transition-colors">
                Sign Up
              </Link>

              <Link href="/login" className="hover:text-green-600 transition-colors">
                Sign In
              </Link>

            </>


          }





        </div>



      </div>
    </nav>
  )
}



function ListItem({ className, title, children, href, ...props }: any) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-green-50 hover:text-green-700 focus:bg-green-50 focus:text-green-700"
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-xs leading-snug text-gray-500">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}


