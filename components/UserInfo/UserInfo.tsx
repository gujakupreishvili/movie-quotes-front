import { ROUTES } from '@/config/routesConfig'
import { useGetUserInfo } from '@/hook/UserHook/useGetUserInfo'
import { sideBarTranslateType } from '@/types/SideBarTranslateType/SideBarTranslateType'
import Link from 'next/link'



export default function UserInfo({typedT} : {typedT: (key: keyof sideBarTranslateType) => string}) {
  const {data} = useGetUserInfo()
  return (
    <Link href={ROUTES.PROFILE} className="flex gap-5 items-center">
      <img src={data?.data.avatar} alt="avatar" className='h-12 w-12 rounded-3xl' />
      <div className='flex flex-col'>
      <p className='text-xl font-family-helvetica font-normal text-white'>{data?.data.name}</p>
      <p className="text-gray500 font-family-helvetica font-normal text-sm">
      {typedT("editProfile")}  
      </p>
      </div>
    </Link>
  )
}
