
export interface Sample {
  title: string;
  text: string;
  type: 'Real' | 'Fake';
  lang: 'en' | 'fa';
}

export const SAMPLE_NEWS: Sample[] = [
  {
    title: 'خبر واقعی (فارسی)',
    type: 'Real',
    lang: 'fa',
    text: 'سازمان فضایی ایران اعلام کرد که ماهواره «پارس ۱» با موفقیت در مدار قرار گرفته است. این ماهواره که یک ماهواره سنجش از دور است، توسط پرتابگر سایوز از پایگاه فضایی وستوچنی روسیه به فضا پرتاب شد و با موفقیت در مدار خورشیدآهنگ با ارتفاع ۵۰۰ کیلومتر قرار گرفت. این ماهواره وظیفه تصویربرداری کاربردی و پایش منابع طبیعی کشور را بر عهده خواهد داشت.',
  },
  {
    title: 'خبر جعلی (فارسی)',
    type: 'Fake',
    lang: 'fa',
    text: 'دانشمندان در قطب جنوب یک هرم غول‌پیکر باستانی کشف کرده‌اند که قدمت آن به میلیون‌ها سال پیش بازمی‌گردد. تیم تحقیقاتی بین‌المللی ادعا کرده که این سازه توسط یک تمدن ناشناخته و پیشرفته ساخته شده است و می‌تواند تاریخ بشر را بازنویسی کند. تصاویر ماهواره‌ای نشان می‌دهد که این هرم از اهرام ثلاثه مصر بزرگ‌تر است.',
  },
  {
    title: 'Real News (English)',
    type: 'Real',
    lang: 'en',
    text: 'NASA\'s Perseverance rover has successfully collected its first rock sample on Mars, a significant milestone in the mission to search for signs of ancient life. The sample, taken from a rock nicknamed "Rochette," is now sealed in an airtight titanium tube, ready to be retrieved by a future mission and brought back to Earth for in-depth analysis.',
  },
  {
    title: 'Fake News (English)',
    type: 'Fake',
    lang: 'en',
    text: 'A group of leading scientists have announced the discovery of a new planet in our solar system, made entirely of diamond. The planet, dubbed "Planet X," is said to be twice the size of Earth and orbits beyond Pluto. The discovery was reportedly made using a new type of "quantum telescope" that can see through cosmic dust clouds.',
  },
];
