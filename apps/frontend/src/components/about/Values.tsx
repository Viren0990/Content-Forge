import { Zap, Shield, Heart, Lightbulb } from 'lucide-react'

export const Values = () => {
  const values = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Speed',
      description: 'Generate high-quality content in minutes, not hours. We value your time and focus on efficiency.'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Quality',
      description: 'AI-powered doesn\'t mean generic. Every piece of content maintains authenticity and professionalism.'
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: 'Simplicity',
      description: 'Complex technology, simple experience. We believe powerful tools should be effortless to use.'
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: 'Innovation',
      description: 'Constantly evolving our AI to deliver better results and support more content formats.'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-900">
            Our Values
          </h2>
          <div className="flex justify-center">
            <div className="w-24 h-0.5 bg-linear-to-r from-transparent via-neutral-400 to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="bg-white/95 backdrop-blur-sm border border-stone-200/80 rounded-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 p-3 bg-neutral-900 rounded-lg text-white">
                  {value.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2 tracking-tight">
                    {value.title}
                  </h3>
                  <p className="text-neutral-700 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
