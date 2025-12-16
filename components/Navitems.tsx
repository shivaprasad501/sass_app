"use client"
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navitems =[
    {label :"Home",href:"/"},
    {label :"Companions", href:"/companions"},
    {label :"my journey",href:"/my-journey"}
]


const Navitems = () => {
    const pathname= usePathname()
    console.log(pathname)
  return (
    <nav className="flex items-center gap-4">
        {
            navitems.map(({label,href})=>(
                <Link href={href}  key={label} className={cn(pathname== href&& 'text-primary font-bold')}>{label}</Link>
            ))
        }
    </nav>  )
}

export default Navitems
