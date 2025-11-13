"use client"

import { TextRevealButton } from "@/components/ui/text-reveal-button"
import { RotatingText } from "@/components/ui/rotating-text"
import { useRouter } from "next/navigation"

export default function HeroSection() {
  const router = useRouter()

  const handleConnectWallet = () => {
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen w-full bg-background relative overflow-hidden">
      {/* Dark Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "rgb(2, 6, 23)",
          backgroundImage: `
            linear-gradient(to right, rgba(100,116,139,0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(100,116,139,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Image on Right Side - Behind Grid */}
      <div className="absolute top-0 right-0 w-3/5 h-full z-[1]">
        <img 
          src="/untitled.jpg" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Aurora Background - Right Side */}
      <div className="absolute top-0 right-0 w-1/2 h-full z-[3] pointer-events-none overflow-hidden">
        {/* Main Aurora Glow */}
        <div 
          className="absolute right-0 top-1/4 w-96 h-96 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.3) 0%, rgba(6, 182, 212, 0.15) 30%, transparent 70%)',
            animation: 'aurora-shift 8s ease-in-out infinite',
          }}
        />
        
        {/* Secondary Aurora Layer */}
        <div 
          className="absolute right-20 top-1/3 w-80 h-80 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, rgba(6, 182, 212, 0.1) 40%, transparent 70%)',
            animation: 'aurora-shift 10s ease-in-out infinite reverse',
          }}
        />

        {/* Tertiary Aurora Layer */}
        <div 
          className="absolute -right-32 top-0 w-96 h-96 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(34, 211, 238, 0.1) 35%, transparent 65%)',
            animation: 'aurora-shift 12s ease-in-out infinite',
          }}
        />
      </div>

      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Left Side Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 mb-8 w-fit">
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-sm text-cyan-300 font-medium">Powered by Web3 & Blockchain</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight text-balance" style={{ color: '#F5F5DC' }}>
            Decentralized Digital Identity
          </h1>

          {/* Rotating Text Subheading */}
          <div className="mb-12 min-h-[100px]">
            <RotatingText
              className="text-xl md:text-2xl italic"
              text={[
                'Self-Sovereign Identity Revolution',
                'Blockchain-Anchored Trust',
                'Own Your Digital Identity',
                'Verifiable Credentials for Real-World Proof'
              ]}
              duration={3000}
              containerClassName="min-h-[80px] flex items-center"
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div onClick={handleConnectWallet}>
              <TextRevealButton 
                text="Connect_Wallet" 
                revealColor="#22d3ee"
                strokeColor="rgba(34, 211, 238, 0.5)"
                style={{ fontSize: '1.1em' }}
              />
            </div>
          </div>
        </div>

        {/* Right Side - Aurora Visual */}
        <div className="hidden md:block w-1/2 relative h-screen" />
      </div>

      <style>{`
        @keyframes aurora-shift {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.6;
          }
          25% {
            transform: translateY(-30px) scale(1.05);
            opacity: 0.8;
          }
          50% {
            transform: translateY(-60px) scale(1);
            opacity: 0.5;
          }
          75% {
            transform: translateY(-30px) scale(0.95);
            opacity: 0.7;
          }
        }
      `}</style>
    </div>
  )
}

