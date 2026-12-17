import type { ReactNode } from 'react';
import { SunFillSvg } from '../../icons/weather/SunFillSvg';
import { SunSvg } from '../../icons/weather/SunSvg';
import { CloudSunFillSvg } from '../../icons/weather/CloudSunFillSvg';
import { CloudFillSvg } from '../../icons/weather/CloudFillSvg';
import { CloudFogFillSvg } from '../../icons/weather/CloudFogFillSvg';
import { CloudDrizzleFillSvg } from '../../icons/weather/CloudDrizzleFillSvg';
import { CloudSleetFillSvg } from '../../icons/weather/CloudSleetFillSvg';
import { CloudRainFillSvg } from '../../icons/weather/CloudRainFillSvg';
import { CloudSnowFillSvg } from '../../icons/weather/CloudSnowFillSvg';
import { CloudRainHeavyFillSvg } from '../../icons/weather/CloudRainHeavyFillSvg';
import { CloudLightingFillSvg } from '../../icons/weather/CloudLightingFillSvg';
import { CloudLightingRainFillSvg } from '../../icons/weather/CloudLightingRainFillSvg';

interface WeatherDictDto {
  label: string;
  icon: ReactNode;
}

const dict: Record<string, WeatherDictDto> = {
  'bi-question-circle': {
    label: 'Неизвестно',
    icon: null,
  },
  'bi-sun-fill': {
    label: 'Ясно',
    icon: <SunFillSvg />,
  },
  'bi-sun': {
    label: 'Преимущественно ясно',
    icon: <SunSvg />,
  },
  'bi-cloud-sun-fill': {
    label: 'Переменная облачность',
    icon: <CloudSunFillSvg />,
  },
  'bi-cloud-fill': {
    label: 'Пасмурно',
    icon: <CloudFillSvg />,
  },
  'bi-cloud-fog-fill': {
    label: 'Туман',
    icon: <CloudFogFillSvg />,
  },
  'bi-cloud-drizzle-fill': {
    label: 'Морось',
    icon: <CloudDrizzleFillSvg />,
  },
  'bi-cloud-sleet-fill': {
    label: 'Ледяная морось',
    icon: <CloudSleetFillSvg />,
  },
  'bi-cloud-rain-fill': {
    label: 'Дождь',
    icon: <CloudRainFillSvg />,
  },
  'bi-cloud-snow-fill': {
    label: 'Снег',
    icon: <CloudSnowFillSvg />,
  },
  'bi-cloud-rain-heavy-fill': {
    label: 'Ливень',
    icon: <CloudRainHeavyFillSvg />,
  },
  'bi-cloud-lightning-fill': {
    label: 'Гроза',
    icon: <CloudLightingFillSvg />,
  },
  'bi-cloud-lightning-rain-fill': {
    label: 'Гроза с градом',
    icon: <CloudLightingRainFillSvg />,
  },
};

export const WeatherCode = (code: number | undefined): WeatherDictDto => {
  if (!code && code !== 0) return dict['bi-question-circle'];

  if (code === 0) return dict['bi-sun-fill'];

  if (code === 1) return dict['bi-sun'];

  if (code === 2) return dict['bi-cloud-sun-fill'];

  if (code === 3) return dict['bi-cloud-fill'];

  if (code === 45 || code === 48) return dict['bi-cloud-fog-fill'];

  if ([51, 53, 55].includes(code)) return dict['bi-cloud-drizzle-fill'];

  if ([56, 57].includes(code)) return dict['bi-cloud-sleet-fill'];

  if ([61, 63, 65].includes(code)) return dict['bi-cloud-rain-fill'];

  if ([66, 67].includes(code)) return dict['bi-cloud-sleet-fill'];

  if ([71, 73, 75].includes(code)) return dict['bi-cloud-snow-fill'];

  if (code === 77) return dict['bi-cloud-snow-fill'];

  if ([80, 81, 82].includes(code)) return dict['bi-cloud-rain-heavy-fill'];

  if ([85, 86].includes(code)) return dict['bi-cloud-snow-fill'];

  if (code === 95) return dict['bi-cloud-lightning-fill'];

  if ([96, 99].includes(code)) return dict['bi-cloud-lightning-rain-fill'];

  return dict['bi-question-circle'];
};
