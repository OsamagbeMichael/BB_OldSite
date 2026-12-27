import ProcessStage from "./cold-room/ProcessStage";

// Blueprint, Build, Run: one cold room goes from drawing, to solid, to working.
export default function Process() {
  return (
    <section id="process" className="px-5 md:px-8">
      <ProcessStage />
    </section>
  );
}
