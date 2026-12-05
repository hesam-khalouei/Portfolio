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
    file: 'Slide07EwanoApproach',
  },
  {
    id: 'ewano-products',
    number: '08',
    title: 'معرفی محصولات اعتباری',
    file: 'Slide08EwanoProducts',
  },
  {
    id: 'ewano-activation',
    number: '09',
    title: 'طراحی فرایند فعال‌سازی اعتبار',
    file: 'Slide09EwanoActivation',
  },
  {
    id: 'ewano-installments',
    number: '10',
    title: 'بهبود تجربه اعتبار شش‌قسطه',
    file: 'Slide10EwanoInstallments',
  },
  {
    id: 'ewano-results',
    number: '11',
    title: 'نتایج و تأثیر طراحی',
    file: 'Slide11EwanoResults',
  },
  {
    id: 'ewano-campaign',
    number: '12',
    title: 'طراحی تجربه کمپین‌های اعتباری',
    file: 'Slide12EwanoCampaign',
  },
  {
    id: 'ewano-repayment',
    number: '13',
    title: 'بهبود تجربه بازپرداخت',
    file: 'Slide13EwanoRepayment',
  },
  {
    id: 'ewano-design-system',
    number: '14',
    title: 'سیستم طراحی اوانو',
    file: 'Slide14EwanoDesignSystem',
  },
  {
    id: 'ewano-services',
    number: '15',
    title: 'تجربه خدمات و سرویس‌های اوانو',
    file: 'Slide15EwanoServices',
  },

  {
    id: 'postex-intro',
    number: '16',
    title: 'معرفی پستکس و نقش من',
    file: 'Slide16Postex',
  },
  {
    id: 'postex-shipito',
    number: '17',
    title: 'احیای محصول Shipito',
    file: 'Slide17PostexChallenge',
  },
  {
    id: 'postex-growth',
    number: '18',
    title: 'خلق سرویس و رشد کسب‌وکار',
    file: 'Slide18PostexSolution',
  },

  {
    id: 'postex-website',
    number: '19',
    title: 'ریدیزاین وب‌سایت پستکس',
    file: 'Slide19PostexWebsite',
  },
  {
    id: 'postex-design-system',
    number: '20',
    title: 'ساخت و مدیریت Design System',
    file: 'Slide20PostexDesignSystem',
  },
  {
    id: 'postex-impact',
    number: '21',
    title: 'جمع‌بندی دستاوردهای پستکس',
    file: 'Slide21PostexImpact',
  },

  {
    id: 'vardast-intro',
    number: '22',
    title: 'معرفی وردست و نقش من',
    file: 'Slide22Vardast',
  },
  {
    id: 'vardast-process',
    number: '23',
    title: 'طراحی مبتنی بر رفتار کاربران',
    file: 'Slide23VardastGrowth',
  },
  {
    id: 'vardast-impact',
    number: '24',
    title: 'دستاوردها و رشد وردست',
    file: 'Slide24VardastImpact',
  },
  {
    id: 'itsaaz-intro',
    number: '25',
    title: 'معرفی آی‌تی‌ساز و همراه هوشمند',
    file: 'Slide25ITSaaz',
  },
  {
    id: 'itsaaz-ithub',
    number: '26',
    title: 'طراحی پنل IT Hub',
    file: 'Slide26ITSaaz',
  },
  {
    id: 'itsaaz-branches',
    number: '27',
    title: 'پنل دفاتر پیشخوان',
    file: 'Slide27ITSaaz',
  },
];

export const slides = slideDefinitions.map((slide) => {
  const fileName = slide.file || `Slide${slide.number}`;
  const component = slideModules[`../slides/${fileName}.jsx`];

  if (typeof component !== 'function') {
    console.warn(`Slide component not found: ${fileName}.jsx`);
  }

  return {
    id: slide.id,
    title: slide.title,
    component: component || (() => null),
  };
});
