import { sitePhotography } from './editorial-images';
export type PageImage = { src: string; alt: string; width: number; height: number; position?: string; mobilePosition?: string; srcSet?: string };

export const pageImages: Record<string, PageImage> = {
  "Opdrachtgevers": sitePhotography["teamoverleg"],
  "Vacatures & opdrachten": sitePhotography["kandidaten-kennismaken"],
  "Werken bij Wedeploy": sitePhotography["werken-bij-wedeploy-werkplek"],
  "Projectmanagement & PMO": sitePhotography["projectplanning"],
  "Facility Management": sitePhotography["facilitair-management"],
  "Vastgoed & huisvesting": sitePhotography["vastgoedportefeuille"],
  "Gebouwgebonden techniek & technisch beheer": sitePhotography["gebouwinstallaties"],
  "Expertise & diensten": sitePhotography["facilitaire-dienstverlening"],
  "Werving & selectie": sitePhotography["recruitment-advies"],
  "Detachering": sitePhotography["veranderleiding"],
  "Interim & zzp-bemiddeling": sitePhotography["projectuitvoering"],
  "Zzp-opdrachten": sitePhotography["zelfstandig-werken"],
  "Werken in projectmanagement & PMO": sitePhotography["projectcoordinatie"],
  "Werken in Facility Management": sitePhotography["hospitality"],
  "Werken in vastgoed": sitePhotography["gebouwbeheer"],
};
