// Форматирует продолжительность фильма в часы и минуты
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}ч ${remainingMinutes}мин`;
}

// Делает первую букву строки заглавной
export function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Обрезает текст до указанной длины, добавляя многоточие
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

// Форматирует валюту, добавляя символ "$" и пробелы в качестве разделителей тысяч
export function formatCurrency(value: string): string {
  const number = parseInt(value, 10);
  if (isNaN(number)) return `$${value}`; // Fallback для некорректных значений
  return `$${number.toLocaleString('ru-RU', { useGrouping: true })}`.replace(/,/, ' ');
}

// Преобразует код языка в полное название
export function formatLanguage(code: string): string {
  const languageMap: Record<string, string> = {
    en: 'English',
    ru: 'Russian',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    it: 'Italian',
    ja: 'Japanese',
    ko: 'Korean',
    zh: 'Chinese',
    pt: 'Portuguese',
    hi: 'Hindi',
    ml: 'Malayalam',
    te: 'Telugu',
    ta: 'Tamil',
    bn: 'Bengali',
    ar: 'Arabic',
    sv: 'Swedish',
    nl: 'Dutch',
    da: 'Danish',
    fi: 'Finnish',
    no: 'Norwegian',
    pl: 'Polish',
    tr: 'Turkish',
    cs: 'Czech',
    hu: 'Hungarian',
    th: 'Thai',
    vi: 'Vietnamese',
    id: 'Indonesian',
    ms: 'Malay',
    fa: 'Persian',
    kn: 'Kannada',
    gu: 'Gujarati',
    tl: 'Tagalog',
    ur: 'Urdu',
    pa: 'Punjabi',
    uk: 'Ukrainian',
    ne: 'Nepali',
    mr: 'Marathi',
    el: 'Greek',
    si: 'Sinhala',
    ro: 'Romanian',
    cn: 'Cantonese',
  };
  return languageMap[code.toLowerCase()] || code;
}