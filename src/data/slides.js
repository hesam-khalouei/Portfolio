import React from 'react';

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
    id: 'ewano-intro',
    number: '05',
    title: 'معرفی پروژه اوانو',
    file: 'Slide05Ewano',
  },
  {
    id: 'ewano-challenge',
    number: '06',
    title: 'چالش طراحی اوانو',
    file: 'Slide06EwanoChallenge',
  },
  {
    id: 'ewano-approach',
    number: '07',
    title: 'رویکرد طراحی اوانو',
    file: 'Slide07EwanoSolution',
  },
  {
    id: 'ewano-impact',
    number: '08',
    title: 'نتایج تجربه اعتباری اوانو',
    file: 'Slide08EwanoImpact',
  },
  {
    id: 'postex-intro',
    number: '09',
    title: 'معرفی پستکس',
    file: 'Slide09Postex',
  },
  {
    id: 'postex-shipito',
    number: '10',
    title: 'بازطراحی Shipito',
    file: 'Slide10PostexShipito',
  },
  {
    id: 'postex-services',
    number: '11',
    title: 'Ship by Seller و Bulk',
    file: 'Slide11PostexServices',
  },
  {
    id: 'postex-design-system',
    number: '12',
    title: 'Design System و وب‌سایت پستکس',
    file: 'Slide12PostexDesignSystem',
  },
  {
    id: 'vardast-intro',
    number: '13',
    title: 'معرفی وردست',
    file: 'Slide13Vardast',
  },
  {
    id: 'vardast-research',
    number: '14',
    title: 'فرایند طراحی وردست',
    file: 'Slide14VardastResearch',
  },
  {
    id: 'vardast-impact',
    number: '15',
    title: 'دستاوردهای وردست',
    file: 'Slide15VardastImpact',
  },
  {
    id: 'itsaaz-intro',
    number: '16',
    title: 'معرفی ITSaaz',
    file: 'Slide16ITSaaz',
  },
  {
    id: 'itsaaz-app',
    number: '17',
    title: 'اپلیکیشن همراه هوشمند',
    file: 'Slide17HamrahHushmand',
  },
  {
    id: 'itsaaz-platforms',
    number: '18',
    title: 'پنل‌های سازمانی ITSaaz',
    file: 'Slide18ITSaazPlatforms',
  },
  {
    id: 'selected-projects',
    number: '19',
    title: 'پروژه‌های منتخب',
    file: 'Slide19SelectedProjects',
  },
  {
    id: 'other-projects',
    number: '20',
    title: 'بنیاد وکلا و هدهد',
    file: 'Slide20MoreProjects',
  },
  {
    id: 'selected-experiences',
    number: '21',
    title: 'تجربه‌های منتخب دیجیتال',
    file: 'Slide21SelectedExperiences',
  },
  {
    id: 'closing',
    number: '22',
    title: 'جمع‌بندی و راه ارتباطی',
    file: 'Slide22Closing',
  },
];

function MissingSlide({ fileName }) {
  return React.createElement(
    'section',
    { role: 'alert', style: { padding: 32, color: '#a12626' } },
    `فایل اسلاید پیدا نشد: ${fileName}.jsx`,
  );
}

export const slides = slideDefinitions.map((slide) => {
  const component = slideModules[`../slides/${slide.file}.jsx`];

  if (typeof component !== 'function') {
    console.error(`[Portfolio] Slide component not found: ${slide.file}.jsx`);
  }

  return {
    id: slide.id,
    number: slide.number,
    title: slide.title,
    component:
      component ||
      (() => React.createElement(MissingSlide, { fileName: slide.file })),
  };
});
