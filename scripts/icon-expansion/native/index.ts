import type { IconDefinition } from '../geometry.ts';
import { animalIcons } from './animals.ts';
import { arrowsIcons } from './arrows.ts';
import { badgesIcons } from './badges.ts';
import { buildingsIcons } from './buildings.ts';
import { chartsIcons } from './charts.ts';
import { communicationIcons } from './communication.ts';
import { computersIcons } from './computers.ts';
import { currenciesIcons } from './currencies.ts';
import { databaseIcons } from './database.ts';
import { designIcons } from './design.ts';
import { developmentIcons } from './development.ts';
import { devicesIcons } from './devices.ts';
import { documentIcons } from './document.ts';
import { ecommerceIcons } from './ecommerce.ts';
import { electricalIcons } from './electrical.ts';
import { foodIcons } from './food.ts';
import { gamesIcons } from './games.ts';
import { genderIcons } from './gender.ts';
import { generalIcons } from './general.ts';
import { gesturesIcons } from './gestures.ts';
import { healthIcons } from './health.ts';
import { laundryIcons } from './laundry.ts';
import { logicIcons } from './logic.ts';
import { mapIcons } from './map.ts';
import { mathIcons } from './math.ts';
import { mediaExtraIcons } from './media-extra.ts';
import { moodIcons } from './mood.ts';
import { natureExtraIcons } from './nature-extra.ts';
import { photographyIcons } from './photography.ts';
import { shapesIcons } from './shapes.ts';
import { sportIcons } from './sport.ts';
import { symbolsIcons } from './symbols.ts';
import { systemIcons } from './system.ts';
import { textIcons } from './text.ts';
import { vehiclesIcons } from './vehicles.ts';
import { versionControlIcons } from './version-control.ts';
import { weatherExtraIcons } from './weather-extra.ts';
import { zodiacIcons } from './zodiac.ts';

export const nativeCategoryGroups: readonly (readonly [IconDefinition[], string])[] = [
  [animalIcons, 'animals nature'],
  [arrowsIcons, 'interface'],
  [badgesIcons, 'symbols'],
  [buildingsIcons, 'buildings'],
  [chartsIcons, 'data'],
  [communicationIcons, 'communication'],
  [computersIcons, 'devices'],
  [currenciesIcons, 'finance'],
  [databaseIcons, 'data development'],
  [designIcons, 'design'],
  [developmentIcons, 'development'],
  [devicesIcons, 'devices'],
  [documentIcons, 'documents'],
  [ecommerceIcons, 'finance'],
  [electricalIcons, 'devices'],
  [foodIcons, 'food'],
  [gamesIcons, 'games'],
  [genderIcons, 'people symbols'],
  [generalIcons, 'interface'],
  [gesturesIcons, 'people interface'],
  [healthIcons, 'health'],
  [laundryIcons, 'buildings'],
  [logicIcons, 'science development'],
  [mapIcons, 'navigation'],
  [mathIcons, 'science'],
  [mediaExtraIcons, 'media'],
  [moodIcons, 'people'],
  [natureExtraIcons, 'nature'],
  [photographyIcons, 'photography media'],
  [shapesIcons, 'design symbols'],
  [sportIcons, 'sport'],
  [symbolsIcons, 'symbols'],
  [systemIcons, 'interface'],
  [textIcons, 'text'],
  [vehiclesIcons, 'transport'],
  [versionControlIcons, 'development'],
  [weatherExtraIcons, 'weather nature'],
  [zodiacIcons, 'symbols'],
];

export const nativeIcons: IconDefinition[] = nativeCategoryGroups.flatMap(([icons]) => icons);
