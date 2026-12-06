const slideModules = import.meta.glob('../slides/Slide*.jsx', {
  eager: true,
  import: 'default',
});

const slideDefinitions = [
  { id: 'cover', number: '01', title: 'معرفی', file: 'Slide01Cover' },
  { id: 'about', number: '02', title: 'درباره من', file: 'Slide02About' },
  {
    id: 'experience',
    number: '03',
    title: 'مسیر حرفه‌ای',
    file: 'Slide03Experience',
  },
  {
    id: 'expertise',
    number: '04',
    title: 'مهارت‌ها و تخصص‌ها',
    file: 'Slide04Expertise',
  },
  {
    id: 'ewano',
    number: '05',
    title: 'معرفی پروژه اوانو',
    file: 'Slide05Ewano',
  },
  {
    id: 'ewano-challenge',
    number: '06',
    title: 'چالش‌های پروژه اوانو',
    file: 'Slide06EwanoChallenge',
  },
  {
    id: 'ewano-approach',
    number: '07',
    title: 'رویکرد و راهکار طراحی',
    file: 'Slide07EwanoSolution',
  },
  {
    id: 'ewano-products',
    number: '08',
    title: 'معرفی محصولات اعتباری',
    file: 'Slide08EwanoImpact',
  },
  {
    id: 'ewano-activation',
    number: '09',
    title: 'طراحی فرایند فعال‌سازی اعتبار',
    file: 'Slide09Postex',
  },
  {
    id: 'ewano-installments',
    number: '10',
    title: 'بهبود تجربه اعتبار شش‌قسطه',
    file: 'Slide10PostexShipito',
  },
  {
    id: 'ewano-results',
    number: '11',
    title: 'نتایج و تأثیر طراحی',
    file: 'Slide11PostexServices',
  },
  {
    id: 'ewano-campaign',
    number: '12',
    title: 'طراحی تجربه کمپین‌های اعتباری',
    file: 'Slide12PostexDesignSystem',
  },
  {
    id: 'ewano-repayment',
    number: '13',
    title: 'بهبود تجربه بازپرداخت',
    file: 'Slide13Vardast',
  },
  {
    id: 'ewano-design-system',
    number: '14',
    title: 'سیستم طراحی اوانو',
    file: 'Slide14VardastResearch',
  },
  {
    id: 'ewano-services',
    number: '15',
    title: 'تجربه خدمات و سرویس‌های اوانو',
    file: 'Slide15VardastImpact',
  },

  {
    id: 'postex-intro',
    number: '16',
    title: 'معرفی پستکس و نقش من',
    file: 'Slide16ITSaaz',
  },
  {
    id: 'postex-shipito',
    number: '17',
    title: 'همراه هوشمند',
    file: 'Slide17HamrahHushmand',
  },
  {
    id: 'postex-growth',
    number: '18',
    title: 'پنل دفاتر پیشخوان',
    file: 'Slide18ITSaazPlatforms',
  },

  {
    id: 'postex-website',
    number: '19',
    title: 'پروژه‌های منتخب',
    file: 'Slide19SelectedProjects',
  },
  {
    id: 'postex-design-system',
    number: '20',
    title: 'بنیاد وکلا و هدهد',
    file: 'Slide20MoreProjects',
  },
  {
    id: 'postex-impact',
    number: '21',
    title: 'پایان و راه ارتباطی',
    file: 'Slide21Closing',
  },
];

export const slides = slideDefinitions.map((slide) => {
  const fileName = slide.file || `Slide${slide.number}`;
  const component = slideModules[`../slides/${fileName}.jsx`];

  if (typeof component !== 'function') {
    console.error(`[Portfolio] Slide component not found: ${fileName}.jsx`);
  }

  return {
    id: slide.id,
    number: slide.number,
    title: slide.title,
    component,
  };
});
