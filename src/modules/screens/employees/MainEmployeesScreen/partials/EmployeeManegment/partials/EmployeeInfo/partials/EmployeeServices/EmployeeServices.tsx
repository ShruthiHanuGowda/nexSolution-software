import {
  BodyMassageServices,
  EyebrowsEyelashesServices,
  FootCareTreatmentServices,
  GelNailServices,
  HairTreatmentServices,
  NailsServices,
  NailTreatmentServices,
  WaxingThreadingServices,
} from './partials';

export const EmployeeServices = () => {
  return (
    <>
      <NailsServices />
      <WaxingThreadingServices />
      <HairTreatmentServices />
      <BodyMassageServices />
      <NailTreatmentServices />
      <GelNailServices />
      <FootCareTreatmentServices />
      <EyebrowsEyelashesServices />
    </>
  );
};
