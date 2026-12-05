interface Props {
  //   hadith: HadithOfDayType;
  _hadith: string;
}

export default function HadithOfDay({ _hadith }: Props) {
  return (
    <p className="hidden text-black md:text-xs lg:block xl:text-sm" dir="rtl">
      <span className="font-bold">حدیث روز: </span>
      {/* از {hadith.imam.name} می فرمایند: {hadith.content} */}
      حدیث روز: از امام حسن (علیه السلام) پرسیدند: شرف چیست؟ فرمود: احسان به قبیله و اَقران و تحمل
      جرم و گناه آنان. تحف العقول (ص223)
    </p>
  );
}
