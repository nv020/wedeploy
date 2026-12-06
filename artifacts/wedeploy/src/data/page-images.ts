import { sitePhotography } from './editorial-images';
export type PageImage = { src: string; alt: string; width: number; height: number; position?: string; mobilePosition?: string; srcSet?: string };

export const pageImages: Record<string, PageImage> = {
  "Opdrachtgevers": sitePhotography["teamoverleg"],
  "Vacatures & opdrachten": sitePhotography["vacature-werkplek"],
  "Werken bij Wedeploy": sitePhotography["werken-bij-wedeploy-werkplek"],
  "Projectmanagement & PMO": sitePhotography["projectplanning"],
  "Facility Management": sitePhotography["werkomgeving"],
  "Vastgoed & huisvesting": sitePhotography["vastgoedportefeuille"],
  "Gebouwgebonden techniek & technisch beheer": sitePhotography["gebouwinstallaties"],
  "Contact": sitePhotography["persoonlijk-gesprek"],
  "Ons netwerk": sitePhotography["kandidaten-kennismaken"],
  "Expertise & diensten": sitePhotography["werkplekken"],
  "Werving & selectie": sitePhotography["recruitment-gesprek"],
  "Detachering": sitePhotography["projectcoordinatie"],
  "Interim & zzp-bemiddeling": sitePhotography["recruitment-advies"],
  "Zzp-opdrachten": sitePhotography["zelfstandig-werken"],
  "Werken in projectmanagement & PMO": sitePhotography["projectcoordinatie"],
  "Werken in Facility Management": sitePhotography["hospitality"],
  "Werken in vastgoed": sitePhotography["gebouwbeheer"],
  'Over Wedeploy': { src: '/nicky-verkooij.webp', alt: 'Nicky Verkooij, oprichter van Wedeploy', width: 800, height: 591, position: '50% 30%' },
};
