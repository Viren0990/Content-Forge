import { Upload, Sparkles, Download } from 'lucide-react'

export const HowItWorks = () => {
  const steps = [
    {
      icon: <Upload className="h-8 w-8" />,
      title: 'Upload Your Video',
      description: 'Simply upload your video content—whether it\'s a tutorial, presentation, or any visual content you want to repurpose.'
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: 'AI Analysis',
      description: 'Our advanced AI processes your video, extracting key insights, themes, and messages to create compelling narratives.'
    },
    {
      icon: <Download className="h-8 w-8" />,
      title: 'Get Your Content',
      description: 'Receive professionally crafted LinkedIn posts, Twitter threads, and blog articles—ready to publish across all your platforms.'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-900">
            How It Works
          </h2>
          <div className="flex justify-center">
            <div className="w-24 h-0.5 bg-linear-to-r from-transparent via-neutral-400 to-transparent" />
          </div>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Three simple steps to transform your video into engaging content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-neutral-200" />
              )}
              
              <div className="relative bg-white/95 backdrop-blur-sm border border-stone-200/80 rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-neutral-900 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                  {index + 1}
                </div>
                
                
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-neutral-900 mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-neutral-700 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
