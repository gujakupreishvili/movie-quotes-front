import { ArrowLeftIcon } from "@/components";
import { ROUTES } from "@/config/routesConfig";
import Link from "next/link";


export default function ProfileMobile() {
  return (
    <div className="lg:hidden px-4">
      <Link href={ROUTES.NEWSFEED}>
     <ArrowLeftIcon />
      </Link>
     
      
    </div>
  )
}
