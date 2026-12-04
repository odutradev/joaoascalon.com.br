import PageHeader from "@components/pageHeader";
import UseCasesSection from "./sections/useCases";
import ShowcaseSection from "./sections/showcase";
import ColorsSection from "./sections/colors";
import ExportSection from "./sections/export";
import { Sections } from "./styles";

const MascotPage = () => (
  <>
    <PageHeader title="Mascote" />
    <Sections>
      <ShowcaseSection />
      <ColorsSection />
      <ExportSection />
      <UseCasesSection />
    </Sections>
  </>
);

export default MascotPage;
