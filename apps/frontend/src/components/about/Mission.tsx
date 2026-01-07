import { Card, CardContent } from '@repo/ui/components/ui/card'

export const Mission = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-4xl font-bold tracking-tight text-neutral-900">
                Our Mission
              </h2>
              <div className="w-16 h-0.5 bg-neutral-900" />
            </div>
            
            <p className="text-lg text-neutral-700 leading-relaxed">
              Content creation shouldn't be a bottleneck. We're on a mission to democratize 
              content creation by making it effortless for creators, marketers, and businesses 
              to repurpose their video content into engaging social media posts and articles.
            </p>
            
            <p className="text-lg text-neutral-700 leading-relaxed">
              Through advanced AI technology, we analyze your videos and craft platform-specific 
              content that maintains your voice while maximizing engagement. No more spending hours 
              writing posts—let your content work harder for you.
            </p>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="bg-white/95 backdrop-blur-sm border-stone-200/80 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-5xl font-bold text-neutral-900">10K+</div>
                <div className="text-sm text-neutral-600">Videos Processed</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/95 backdrop-blur-sm border-stone-200/80 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-5xl font-bold text-neutral-900">3</div>
                <div className="text-sm text-neutral-600">Platforms Supported</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/95 backdrop-blur-sm border-stone-200/80 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-5xl font-bold text-neutral-900">95%</div>
                <div className="text-sm text-neutral-600">Time Saved</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/95 backdrop-blur-sm border-stone-200/80 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center space-y-2">
                <div className="text-5xl font-bold text-neutral-900">24/7</div>
                <div className="text-sm text-neutral-600">AI Processing</div>
              </CardContent>
            </Card>
          </div>
          
        </div>
      </div>
    </section>
  )
}
