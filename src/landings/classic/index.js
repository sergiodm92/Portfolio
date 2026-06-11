import HomeContainer from "@/features/home/container";
import MainLayout from "@/common/main-layout";

/**
 * Classic landing — the original portfolio experience.
 * Kept as a thin wrapper so the registry can swap it for other models.
 */
const ClassicLanding = () => (
  <MainLayout>
    <HomeContainer />
  </MainLayout>
);

export default ClassicLanding;
