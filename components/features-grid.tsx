import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const testimonials = [
  {
    quote: "Hold your private keys, DIDs, and stored credentials with complete control and sovereignty.",
    name: "User Controlled Identity Wallet",
    designation: "Decentralized Identity Foundation",
    src: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=3432&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    quote: "Globally unique, verifiable, and tamper-proof identifiers anchored on the blockchain.",
    name: "Blockchain-Based DID Registry",
    designation: "Distributed Ledger Technology",
    src: "https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=3432&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    quote: "Issue, store, and verify digital documents like Aadhaar, PAN, or academic certificates.",
    name: "Verifiable Credentials Framework",
    designation: "W3C Standards Compliant",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    quote: "Decentralized file anchoring ensures permanence, transparency, and resilience.",
    name: "IPFS Integration",
    designation: "InterPlanetary File System",
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=3534&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    quote: "Share cryptographic proofs instead of revealing full personal data to third parties.",
    name: "Selective Disclosure",
    designation: "Privacy-First Architecture",
    src: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    quote: "Credentials verified by any institution supporting DID/VC standards globally.",
    name: "Cross Platform Interoperability",
    designation: "Universal Verification System",
    src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3544&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-24 px-6 md:px-12 bg-background relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6">System Features</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade decentralized identity infrastructure with Web3 principles at its core
          </p>
        </div>

        {/* Animated Testimonials */}
        <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
      </div>
    </section>
  );
}
