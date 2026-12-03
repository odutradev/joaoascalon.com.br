import PageHeader from "@components/pageHeader";
import { mascotName } from "@assets/data/mascot";
import UseCasesSection from "./sections/useCases";
import ShowcaseSection from "./sections/showcase";
import ColorsSection from "./sections/colors";
import ExportSection from "./sections/export";
import { Sections } from "./styles";

const MascotPage = () => (
  <>
    <PageHeader title="Mascote" subtitle={`${mascotName}, o mascote do clã: cores, arquivos e como usar`} />
    <Sections>
      <ShowcaseSection />
      <ColorsSection />
      <ExportSection />
      <UseCasesSection />
    </Sections>
  </>
);

export default MascotPage;
