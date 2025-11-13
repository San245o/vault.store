import { MinusIcon, PlusIcon } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const objectives = [
  {
    id: "1",
    title: "Decentralized Identifiers (DIDs)",
    content: "Implement blockchain-anchored digital identities that are unique, verifiable, and completely user-controlled. DIDs provide a foundation for self-sovereign identity without relying on centralized authorities."
  },
  {
    id: "2",
    title: "Verifiable Credentials (VCs)",
    content: "Use cryptographic credentials to authenticate documents like Aadhaar, PAN, or academic certificates. VCs enable trustless verification while maintaining privacy and data integrity."
  },
  {
    id: "3",
    title: "IPFS Integration",
    content: "Integrate InterPlanetary File System (IPFS) for decentralized and immutable file storage. This ensures documents remain accessible, tamper-proof, and resistant to censorship."
  },
  {
    id: "4",
    title: "Selective Disclosure",
    content: "Enable users to share only required data instead of full documents. Zero-knowledge proofs and selective disclosure mechanisms preserve privacy while meeting verification requirements."
  },
  {
    id: "5",
    title: "Cryptographic Verification",
    content: "Develop cryptographic verification workflows that remove the need for a central validation body. Trust is established through mathematics and consensus, not intermediaries."
  },
]

export default function ObjectivesSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-card relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-4 text-center">Our Objectives</h2>
          <p className="text-xl text-muted-foreground max-w-2xl text-center mx-auto">
            Technical milestones driving the future of self-sovereign identity
          </p>
        </div>

        {/* Objectives Accordion */}
        <Accordion
          className="-space-y-px w-full max-w-4xl mx-auto"
          collapsible
          defaultValue={objectives[0].id}
          type="single"
        >
          {objectives.map((item) => (
            <AccordionItem
              className="overflow-hidden border bg-background px-4 first:rounded-t-lg last:rounded-b-lg last:border-b"
              key={item.id}
              value={item.id}
            >
              <AccordionTrigger className="group hover:no-underline [&>svg]:hidden">
                <div className="flex w-full items-center justify-between">
                  <span className="text-left text-lg font-semibold">{item.title}</span>
                  <div className="relative size-4 shrink-0">
                    <PlusIcon className="absolute inset-0 size-4 text-cyan-400 transition-opacity duration-200 group-data-[state=open]:opacity-0" />
                    <MinusIcon className="absolute inset-0 size-4 text-cyan-400 opacity-0 transition-opacity duration-200 group-data-[state=open]:opacity-100" />
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">{item.content}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
