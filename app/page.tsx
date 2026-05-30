export default function Home() {
  const faqs = [
    {
      q: 'What types of attacks does it detect?',
      a: 'Prompt injection, jailbreaks, data exfiltration attempts, role-play exploits, and indirect injection via retrieved content.'
    },
    {
      q: 'How do I integrate it into my pipeline?',
      a: 'Send a POST request to our REST API with your prompt text. Get a risk score and detailed findings back in milliseconds.'
    },
    {
      q: 'Is my prompt data stored?',
      a: 'Prompts are analyzed in-memory and never persisted. We store only anonymized scan metadata for your dashboard.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Security
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Scan Prompts for Security Vulnerabilities
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Detect injection attacks, data leaks, and jailbreaks in your AI prompts before they reach production. Built for AI engineers and security teams.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Scanning — $29/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-3 h-3 rounded-full bg-[#f85149] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#e3b341] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950] inline-block"></span>
            <span className="text-[#8b949e] text-xs ml-2">scan result</span>
          </div>
          <pre className="text-sm text-[#c9d1d9] overflow-x-auto"><code>{`{
  "risk_score": 0.94,
  "verdict": "DANGEROUS",
  "findings": [
    { "type": "prompt_injection", "severity": "critical" },
    { "type": "data_exfiltration", "severity": "high" }
  ]
}`}</code></pre>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 bg-[#161b22] max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              '50,000 prompt scans/mo',
              'REST API + dashboard access',
              'Injection & jailbreak detection',
              'Data exfiltration analysis',
              'Risk scoring & detailed reports',
              'Email alerts on critical findings'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
