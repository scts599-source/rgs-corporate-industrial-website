import { useSearchParams } from "react-router-dom";
import ContactBand from "../components/ContactBand";
import { MACHINES } from "../data/rgsData";

export default function Contact() {
  const [params, setParams] = useSearchParams();
  const id = params.get("machine");
  const selected = MACHINES.find((m) => m.id === id)?.enquiryLabel ?? null;

  return (
    <ContactBand selected={selected} onClear={() => setParams({})} />
  );
}
