type TextAnimateProps = {
  children: string;
};

export default function TextAnimate({ children }: TextAnimateProps) {
  let characterIndex = 0;

  return (
    <span>
      <span aria-hidden="true">
        {children.split(/(\s+)/).map((part, partIndex) =>
          /^\s+$/.test(part) ? (
            <span key={partIndex}>{part}</span>
          ) : (
            <span key={partIndex} className="inline-block whitespace-nowrap">
              {Array.from(part).map((character, index) => {
                const delay = characterIndex * 0.018;
                characterIndex += 1;

                return (
                  <span
                    key={`${character}-${index}`}
                    className="brisk-text-character"
                    style={{ animationDelay: `${delay}s` }}
                  >
                    {character}
                  </span>
                );
              })}
            </span>
          ),
        )}
      </span>
      <span className="sr-only">{children}</span>
    </span>
  );
}
