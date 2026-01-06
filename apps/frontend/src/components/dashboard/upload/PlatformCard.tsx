"use client"

import { useState } from "react"
import { Card, CardContent } from "@repo/ui/components/ui/card"
import { Button } from "@repo/ui/components/ui/button"
import { Copy, Check } from "lucide-react"
import ReactMarkdown from 'react-markdown'

interface PlatformCardProps {
  platform: string
  icon: React.ReactNode
  title: string
  content: string
  borderColor: string
  iconColor: string
  isMarkdown?: boolean
}

export const PlatformCard = ({
  platform,
  icon,
  title,
  content,
  borderColor,
  iconColor,
  isMarkdown = false
}: PlatformCardProps) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className={`border-l-4 ${borderColor} shadow-lg hover:shadow-xl transition-shadow duration-200 bg-white/95 backdrop-blur-sm`}>
      <CardContent className="p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-2 ${iconColor}`}>
            {icon}
            <h3 className="font-semibold text-lg text-neutral-900">{title}</h3>
          </div>
          
          <Button
            onClick={handleCopy}
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs border-stone-300/80 hover:bg-neutral-50"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 mr-1.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 mr-1.5" />
                Copy
              </>
            )}
          </Button>
        </div>

        {/* Content */}
        <div className="bg-stone-50/50 p-5 rounded-lg border border-stone-200/60">
          {isMarkdown ? (
            <div className="prose prose-sm max-w-none prose-neutral">
              <ReactMarkdown
                components={{
                  h1: ({node, ...props}) => <h1 className="text-2xl font-bold mb-4 text-neutral-900" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-xl font-semibold mt-6 mb-3 text-neutral-800" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-lg font-semibold mt-4 mb-2 text-neutral-800" {...props} />,
                  p: ({node, ...props}) => <p className="mb-4 leading-relaxed text-neutral-700" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
                  li: ({node, ...props}) => <li className="text-neutral-700" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-semibold text-neutral-900" {...props} />,
                  code: ({node, ...props}) => <code className="bg-neutral-200 px-1.5 py-0.5 rounded text-sm" {...props} />,
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          ) : (
            <pre className="whitespace-pre-wrap font-sans text-sm text-neutral-700 leading-relaxed">
              {content}
            </pre>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
