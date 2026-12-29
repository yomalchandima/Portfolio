export default function CodeProfileCard({ codeProfile }) {
  const { fileName, variableName, fields } = codeProfile;

  const lines = [
    {
      number: 1,
      content: (
        <>
          <span className="text-[#C678DD]">const</span>{' '}
          <span className="text-[#E6EAEF]">{variableName}</span>{' '}
          <span className="text-[#ABB2BF]">=</span>{' '}
          <span className="text-[#E5C07B]">{'{'}</span>
        </>
      ),
    },
    {
      number: 2,
      content: (
        <>
          <span className="pl-4 text-[#9CDCFE]">name</span>
          <span className="text-[#ABB2BF]">: </span>
          <span className="text-[#98C379]">&quot;{fields.name}&quot;</span>
          <span className="text-[#ABB2BF]">,</span>
        </>
      ),
    },
    {
      number: 3,
      content: (
        <>
          <span className="pl-4 text-[#9CDCFE]">role</span>
          <span className="text-[#ABB2BF]">: </span>
          <span className="text-[#98C379]">&quot;{fields.role}&quot;</span>
          <span className="text-[#ABB2BF]">,</span>
        </>
      ),
    },
    {
      number: 4,
      content: (
        <>
          <span className="pl-4 text-[#9CDCFE]">education</span>
          <span className="text-[#ABB2BF]">: </span>
          <span className="text-[#98C379]">&quot;{fields.education}&quot;</span>
          <span className="text-[#ABB2BF]">,</span>
        </>
      ),
    },
    {
      number: 5,
      content: (
        <>
          <span className="pl-4 text-[#9CDCFE]">interests</span>
          <span className="text-[#ABB2BF]">: [</span>
          {fields.interests.map((interest, idx) => (
            <span key={interest}>
              <span className="text-[#98C379]">&quot;{interest}&quot;</span>
              {idx < fields.interests.length - 1 && (
                <span className="text-[#ABB2BF]">, </span>
              )}
            </span>
          ))}
          <span className="text-[#ABB2BF]">],</span>
        </>
      ),
    },
    {
      number: 6,
      content: (
        <>
          <span className="pl-4 text-[#9CDCFE]">status</span>
          <span className="text-[#ABB2BF]">: </span>
          <span className="text-[#98C379]">&quot;{fields.status}&quot;</span>
        </>
      ),
    },
    {
      number: 7,
      content: (
        <>
          <span className="text-[#E5C07B]">{'}'}</span>
          <span className="text-[#ABB2BF]">;</span>
        </>
      ),
    },
  ];

  return (
    <div
      className="w-full overflow-hidden rounded-xl border border-[#2A2D36] bg-[#181A20] text-[#E6EAEF]"
      aria-label="Developer profile summary presented as JavaScript code"
    >
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-[#252830] bg-[#1F2229] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <span className="font-mono text-xs text-[#9BA1AE]">{fileName}</span>
      </div>

      {/* Code Body */}
      <div className="overflow-x-auto px-4 py-5 sm:px-6 sm:py-6">
        <pre className="font-mono text-xs sm:text-[13px] leading-6">
          <code>
            {lines.map((line) => (
              <div key={line.number} className="flex items-baseline">
                <span
                  className="mr-4 w-4 select-none text-right text-[#5C6370]"
                  aria-hidden="true"
                >
                  {line.number}
                </span>
                <span className="whitespace-pre">{line.content}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
