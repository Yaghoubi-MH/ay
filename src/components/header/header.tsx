import Image from "next/image";
import HadithOfDay from "./_components/hadith-of-day";
import HeaderClock from "./_components/header-clock";
import HeaderNav from "./_components/header-nav";
import LogoutButton from "./_components/logout-button";

export default async function Header() {
  // const hadith = await getHadithOfDay();

  return (
    <header className="sticky top-0 right-0 left-0 z-40 bg-white">
      <div className="flex items-center justify-between">
        <div className="relative hidden h-16 w-full lg:block">
          <Image src="/assets/images/TopHeader.jpg" alt="عین الحیاة" fill priority />
          <div className="absolute inset-0 flex items-center justify-between px-4">
            <HeaderClock />
            <div className="relative h-8 w-28">
              <Image src={"/assets/images/besme.png"} fill alt="in the name of allah" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between p-md lg:mr-auto lg:w-[95%]">
        <Image
          src="/assets/images/logo.png"
          alt="عین الحیاة"
          width={80}
          height={64}
          className="object-contain"
        />
        <HadithOfDay _hadith={"sss"} />
        <LogoutButton />
      </div>
      <div className="flex items-center justify-between py-3 lg:mr-auto lg:w-[95%]">
        <HeaderNav />
      </div>
    </header>
  );
}
