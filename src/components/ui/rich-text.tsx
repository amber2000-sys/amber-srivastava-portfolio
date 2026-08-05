import { cn, richText } from '@/lib/utils'

interface RichTextProps {
  children: string
  className?: string
}

/**
 * Renders a plain string with **bold** and `code` markers as styled inline nodes.
 * Keeps content authoring in the data layer free of JSX.
 */
const codeClass = cn(
  'mono-font rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 text-[0.85em]',
  'text-accent-soft',
)

/** Renders `code` spans inside an already-matched bold segment. */
function InlineCode({ text }: { text: string }) {
  return (
    <>
      {richText(text).map((part) =>
        part.type === 'code' ? (
          <code key={part.key} className={codeClass}>
            {part.text}
          </code>
        ) : (
          <span key={part.key}>{part.text}</span>
        ),
      )}
    </>
  )
}

export function RichText({ children, className }: RichTextProps) {
  return (
    <span className={className}>
      {richText(children).map((part) => {
        if (part.type === 'bold') {
          return (
            <strong key={part.key} className="font-medium text-foreground">
              <InlineCode text={part.text} />
            </strong>
          )
        }
        if (part.type === 'code') {
          return (
            <code key={part.key} className={codeClass}>
              {part.text}
            </code>
          )
        }
        return <span key={part.key}>{part.text}</span>
      })}
    </span>
  )
}
