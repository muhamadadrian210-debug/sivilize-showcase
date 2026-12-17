import { DemoSubpage } from '@/data/showcases';
import { PapyRentCarDemo } from '@/demos/papy-rent-car';
import { NakaHotelKupangDemo } from '@/demos/naka-hotel-kupang';
import { KevinTransportTourDemo } from '@/demos/kevin-transport-tour';
import { PtSuryaTimorPerdanaDemo } from '@/demos/pt-surya-timor-perdana';
import { MyDentalCareKupangDemo } from '@/demos/my-dental-care-kupang';
import { ParadoxCoffeeRoasteryDemo } from '@/demos/paradox-coffee-roastery';
import { PerumahanEzaJayaDemo } from '@/demos/perumahan-eza-jaya';
import { PhFernandezLawDemo } from '@/demos/ph-fernandez-law';
import { LsjExpressKupangDemo } from '@/demos/lsj-express-kupang';
import { StudioGioArchitectDemo } from '@/demos/studio-gio-architect';

export function renderKupangDemo(slug: string, page: DemoSubpage): React.ReactNode {
  switch (slug) {
    case 'papy-rent-car':
      return <PapyRentCarDemo page={page} />;
    case 'naka-hotel-kupang':
      return <NakaHotelKupangDemo page={page} />;
    case 'kevin-transport-tour':
      return <KevinTransportTourDemo page={page} />;
    case 'pt-surya-timor-perdana':
      return <PtSuryaTimorPerdanaDemo page={page} />;
    case 'my-dental-care-kupang':
      return <MyDentalCareKupangDemo page={page} />;
    case 'paradox-coffee-roastery':
      return <ParadoxCoffeeRoasteryDemo page={page} />;
    case 'perumahan-eza-jaya':
      return <PerumahanEzaJayaDemo page={page} />;
    case 'ph-fernandez-law':
      return <PhFernandezLawDemo page={page} />;
    case 'lsj-express-kupang':
      return <LsjExpressKupangDemo page={page} />;
    case 'studio-gio-architect':
      return <StudioGioArchitectDemo page={page} />;
    default:
      return null;
  }
}
