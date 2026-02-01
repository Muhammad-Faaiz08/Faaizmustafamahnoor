import { ArrowLeft, Brain, Target, Lightbulb, CheckCircle, Zap, Heart, Sparkles, Timer, Award, TrendingUp, MessageCircle, Star } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Badge } from './components/ui/badge';
import { Card, CardContent } from './components/ui/card';
import { Separator } from './components/ui/separator';

// Import screenshots using direct paths (not Figma aliases)
import appLaunch from './assets/d829ded3440d2e10132cbf7d681054e13b0f10b7.png';
import onboarding from './assets/ad9cc5c2ed54e4843622f6b1389f26acb837ccb7.png';
import moodAssessment from './assets/d87316c29304d579293c2177631998bcf20bbcb6.png';
import dashboard from './assets/611b900dcedc50d480f70e2ca95b43a125d4b6e5.png';
import taskCapture from './assets/03ca5f0c1d865efcbef45d3fa007b4d0ce4ed256.png';
import startFocus from './assets/39b4048998d70a7156aa2857e313661b9d0608ba.png';
import visualTimer from './assets/459a695befeb9b9234629e655dbb8783b06d7042.png';
import breakTime from './assets/70ebef4411755a1efb6d53dc98c346ea82ef53bc.png';
import successCelebration from './assets/b080c395a4af797e0301c9b2aac9ecdf28e2d49d.png';
import xpReward from './assets/c5411928cd0626623fa0cfafdc1fd80d127f6f10.png';

// Import UI showcase image
import uiShowcaseImage from './assets/a15c471971258e9bf0e4040ffd1e2cd4ff3efba0.png';

// Import Survey Form images
import surveyForm1 from './assets/5c73f1f02e90941b450142df30fde737e910d4e0.png';
import surveyForm2 from './assets/8e96ac9803ebf014bf8de9304fb53cc5b0628030.png';
import surveyForm3 from './assets/6693889e9e58f2e9dfe927ecfa8dd33e0a470b66.png';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Hero Section - VIBRANT! */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="space-y-4 sm:space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-gradient-to-r from-pink-500 to-purple-500 text-white border-0 text-xs sm:text-sm">HCI Design</Badge>
            <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 text-xs sm:text-sm">ADHD Research</Badge>
            <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-0 text-xs sm:text-sm">Neuro-Inclusive UX</Badge>
            <Badge className="bg-gradient-to-r from-green-500 to-teal-500 text-white border-0 text-xs sm:text-sm">Human Factors</Badge>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-3xl opacity-20 blur-2xl"></div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent leading-tight">
              Focus Assistant: Helping ADHD Users Stay on Track
            </h1>
          </div>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl leading-relaxed">
            A vibrant, dopamine-friendly mobile app designed specifically for people with ADHD. We transformed overwhelming task management into an engaging, motivating experience through visual timers, instant rewards, and minimal cognitive load.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 pt-6 sm:pt-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 border-purple-200 shadow-lg">
              <div className="text-xs sm:text-sm text-purple-600 font-semibold mb-1">Role</div>
              <div className="font-medium text-sm sm:text-base">UX Researcher & Designer</div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 border-pink-200 shadow-lg">
              <div className="text-xs sm:text-sm text-pink-600 font-semibold mb-1">Timeline</div>
              <div className="font-medium text-sm sm:text-base">12 weeks</div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 border-blue-200 shadow-lg">
              <div className="text-xs sm:text-sm text-blue-600 font-semibold mb-1">Team</div>
              <div className="font-medium text-sm sm:text-base">Faaiz, Mustafa, Mahnoor</div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 border-orange-200 shadow-lg">
              <div className="text-xs sm:text-sm text-orange-600 font-semibold mb-1">Year</div>
              <div className="font-medium text-sm sm:text-base">2026</div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-pink-600/20 to-blue-600/20 pointer-events-none"></div>
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1709651669999-57741c9bf085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZGhkJTIwbmV1cm9kaXZlcmdlbnQlMjBicmFpbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc2OTg1MjMwM3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="ADHD Brain - Colorful Neural Connections"
            className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover"
          />
        </div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Problem Statement - ENERGETIC! */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="p-1.5 sm:p-2 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg sm:rounded-xl">
                <Target className="size-4 sm:size-5 text-white" />
              </div>
              <h2 className="text-xs sm:text-sm uppercase tracking-wide font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">The Challenge</h2>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent leading-tight">
              ADHD Users Face Daily Struggles
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
              People with ADHD experience time blindness, where the passage of time is impossible to perceive. Traditional productivity apps worsen anxiety with cluttered interfaces, tiny buttons, and overwhelming task lists. Our research revealed critical pain points.
            </p>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start gap-2 sm:gap-3 bg-red-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-red-200">
                <div className="size-7 sm:size-8 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                  <span className="text-white font-bold text-xs sm:text-sm">1</span>
                </div>
                <p className="text-sm sm:text-base text-gray-800 font-medium">Difficulty starting tasks - procrastination & analysis paralysis</p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3 bg-orange-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-orange-200">
                <div className="size-7 sm:size-8 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                  <span className="text-white font-bold text-xs sm:text-sm">2</span>
                </div>
                <p className="text-sm sm:text-base text-gray-800 font-medium">Losing focus midway - constant distractions & task switching</p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3 bg-yellow-50 p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-yellow-200">
                <div className="size-7 sm:size-8 rounded-full bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                  <span className="text-white font-bold text-xs sm:text-sm">3</span>
                </div>
                <p className="text-sm sm:text-base text-gray-800 font-medium">Low motivation from delayed rewards & lack of dopamine hits</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="p-1.5 sm:p-2 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg sm:rounded-xl">
                <Lightbulb className="size-4 sm:size-5 text-white" />
              </div>
              <h2 className="text-xs sm:text-sm uppercase tracking-wide font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">Our Solution</h2>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent leading-tight">
              A Dopamine-Driven Focus Experience
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
              Focus Assistant is an ADHD-friendly app that reduces cognitive overload, makes time visible through analog visual timers, and provides instant emotional rewards. We turned productivity into something fun and engaging.
            </p>
            <Card className="bg-gradient-to-br from-green-100 to-teal-100 border-4 border-green-300 shadow-xl">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-bold text-green-800 mb-3 flex items-center gap-2">
                      <Sparkles className="size-4" />
                      Design Objectives
                    </div>
                    <ul className="space-y-3 text-sm text-gray-800">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="size-4 text-green-600" />
                        <span className="font-medium">Reduce cognitive load with minimal, calm interfaces</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="size-4 text-green-600" />
                        <span className="font-medium">Make time visible using visual analog timers</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="size-4 text-green-600" />
                        <span className="font-medium">Provide instant dopamine through rewards & celebrations</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="size-4 text-green-600" />
                        <span className="font-medium">Support emotional regulation & motivation</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Research Section - COLORFUL! */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <div className="p-1.5 sm:p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg sm:rounded-xl">
            <Brain className="size-4 sm:size-5 text-white" />
          </div>
          <h2 className="text-xs sm:text-sm uppercase tracking-wide font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Research & Discovery</h2>
        </div>
        <h3 className="text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent leading-tight">Understanding ADHD Users</h3>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <Card className="bg-gradient-to-br from-purple-100 to-purple-200 border-4 border-purple-300 shadow-xl hover:scale-105 transition-transform">
            <CardContent className="pt-6 text-center">
              <div className="text-5xl font-black mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">30</div>
              <div className="text-sm font-semibold text-purple-800">ADHD Apps Reviewed</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-pink-100 to-pink-200 border-4 border-pink-300 shadow-xl hover:scale-105 transition-transform">
            <CardContent className="pt-6 text-center">
              <div className="text-5xl font-black mb-2 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">10+</div>
              <div className="text-sm font-semibold text-pink-800">ADHD Center Observations</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-100 to-blue-200 border-4 border-blue-300 shadow-xl hover:scale-105 transition-transform">
            <CardContent className="pt-6 text-center">
              <div className="text-5xl font-black mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">25+</div>
              <div className="text-sm font-semibold text-blue-800">Research Videos Analyzed</div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-12">
          <h4 className="text-3xl mb-6 font-bold text-gray-800">Human Factors Analysis</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-violet-50 to-purple-50 border-2 border-violet-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="size-5 text-violet-600" />
                  <h5 className="text-lg font-bold text-violet-700">Cognitive Factors</h5>
                </div>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Attention Regulation:</strong> The prefrontal cortex activity declines rapidly when tasks lack stimulation. ADHD users need constant engagement and novelty.
                </p>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Working Memory:</strong> Can only hold 2-4 items vs typical 5-7. Interfaces must minimize memory load and show context visually.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>Hyper-Focus:</strong> Users can intensely focus on rewarding tasks but struggle with boring ones. Gamification helps.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="size-5 text-pink-600" />
                  <h5 className="text-lg font-bold text-pink-700">Emotional Factors</h5>
                </div>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Perfectionism & Anxiety:</strong> When systems don't provide immediate feedback, anxiety increases. Gulf of Evaluation widens.
                </p>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Procrastination:</strong> Negative emotions like stress or boredom trigger avoidance. Positive affect reduces this.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>Reward Sensitivity:</strong> ADHD brains crave instant dopamine. Delayed gratification doesn't work.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="size-5 text-blue-600" />
                  <h5 className="text-lg font-bold text-blue-700">Perceptual Factors</h5>
                </div>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Signal-to-Noise Ratio:</strong> Users struggle to filter irrelevant input. Cluttered interfaces with ads and animations overwhelm perception.
                </p>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Time Blindness:</strong> Digital timers (numbers) don't help. Visual shrinking discs make time tangible.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>Color Distraction:</strong> Bright, high-contrast colors for non-critical elements divert attention away from tasks.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-2 border-orange-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Timer className="size-5 text-orange-600" />
                  <h5 className="text-lg font-bold text-orange-700">Physical & Motor Factors</h5>
                </div>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Impulsive Actions (Slips):</strong> Users may tap the wrong button despite correct intent. Motor execution misaligns with cognition.
                </p>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  <strong>Reaction Time:</strong> ADHD users respond faster but less accurately, skipping cognitive processing.
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>Fitts' Law:</strong> Small, closely-spaced buttons increase error rates. Large interactive elements are crucial.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Competitive Analysis */}
        <div className="mb-12">
          <h4 className="text-3xl mb-6 font-bold text-gray-800">Competitive Analysis: What's Missing?</h4>
          <p className="text-gray-700 mb-6 leading-relaxed">
            We analyzed 30 popular ADHD & productivity apps including Forest, Habitica, TickTick, Brain.fm, RescueTime, Notion, and more. Here's what we found:
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-red-50 border-2 border-red-300">
              <CardContent className="pt-6">
                <h5 className="text-lg font-bold text-red-700 mb-3">❌ Common Problems</h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Visually cluttered interfaces</li>
                  <li>• Time shown digitally (numbers only)</li>
                  <li>• Small buttons & complex menus</li>
                  <li>• Too many options visible at once</li>
                  <li>• Hidden gestures confuse users</li>
                  <li>• Lack of emotional rewards</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-2 border-yellow-300">
              <CardContent className="pt-6">
                <h5 className="text-lg font-bold text-yellow-700 mb-3">⚠️ Partially Helpful</h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Gamification (Habitica, Forest)</li>
                  <li>• Pomodoro timers (Focus To-Do)</li>
                  <li>• Task breakdown (Goblin Tools)</li>
                  <li>• Mood tracking (Daylio)</li>
                  <li>• Focus sounds (Brain.fm)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-2 border-green-300">
              <CardContent className="pt-6">
                <h5 className="text-lg font-bold text-green-700 mb-3">✅ Our Innovation</h5>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Visual analog timer (shrinking disc)</li>
                  <li>• Instant confetti celebrations</li>
                  <li>• One task at a time focus</li>
                  <li>• Big, touch-friendly buttons</li>
                  <li>• Mood check-ins before work</li>
                  <li>• XP & rewards economy</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* User Persona */}
        <div>
          <h4 className="text-3xl mb-6 font-bold text-gray-800">Meet Our User: Ali Khan</h4>
          <Card className="bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 border-4 border-purple-300 shadow-2xl">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                  <div className="size-32 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center mx-auto mb-4 shadow-2xl border-4 border-white">
                    <span className="text-white text-6xl">👨‍🎓</span>
                  </div>
                  <div className="text-center">
                    <h5 className="text-2xl font-bold mb-1 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Ali Khan</h5>
                    <div className="text-sm font-semibold text-purple-700">15 • Student</div>
                    <div className="mt-2">
                      <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white border-0">ADHD Inattentive</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-purple-200">
                    <h6 className="font-bold text-purple-700 mb-2">Background</h6>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Ali is a creative student who jumps between tasks, starts many things at once, and finds it difficult to finish. He has high energy, strong creative thinking, but struggles with impulsive behavior and emotional fluctuations.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-green-200">
                      <h6 className="font-bold text-green-700 mb-2 flex items-center gap-2">
                        <Heart className="size-4" />
                        Goals
                      </h6>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Stay engaged without feeling trapped</li>
                        <li>• Finish one task before jumping</li>
                        <li>• Feel emotionally rewarded quickly</li>
                        <li>• Channel energy productively</li>
                      </ul>
                    </div>

                    <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-red-200">
                      <h6 className="font-bold text-red-700 mb-2 flex items-center gap-2">
                        <Zap className="size-4" />
                        Frustrations
                      </h6>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Long timers feel restrictive</li>
                        <li>• Boring, silent productivity apps</li>
                        <li>• Feeling stuck on one screen</li>
                        <li>• No recognition for small wins</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-blue-200">
                    <h6 className="font-bold text-blue-700 mb-2">Limitations (ADHD Challenges)</h6>
                    <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-700">
                      <div>
                        <strong>Cognitive:</strong> Impulsive task switching, trouble completing long tasks
                      </div>
                      <div>
                        <strong>Emotional:</strong> Easily frustrated, needs frequent encouragement
                      </div>
                      <div>
                        <strong>Behavioral:</strong> Constant urge to "do something new"
                      </div>
                      <div>
                        <strong>Perceptual:</strong> Overstimulated by cluttered interfaces
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Design Process - DYNAMIC! */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
            <Sparkles className="size-5 text-white" />
          </div>
          <h2 className="text-sm uppercase tracking-wide font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Design Process</h2>
        </div>
        <h3 className="text-5xl mb-12 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">From Research to Reality</h3>

        {/* Application Flow */}
        <div className="mb-16">
          <h4 className="text-3xl mb-6 font-bold text-gray-800">Application Flow</h4>
          <p className="text-gray-700 mb-6 leading-relaxed">
            We designed a linear, stress-free flow that reduces decision fatigue and guides ADHD users through one step at a time. Hover over each step to see the actual screen design:
          </p>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500"></div>
            
            <div className="space-y-6 relative">
              {[
                { step: 1, title: "App Launch", desc: "Colorful welcome screen", color: "from-purple-500 to-purple-600", image: appLaunch },
                { step: 2, title: "Onboarding", desc: "Brief intro to features", color: "from-purple-500 to-pink-500", image: onboarding },
                { step: 3, title: "Mood Assessment", desc: "\"How are you feeling?\"", color: "from-pink-500 to-rose-500", image: moodAssessment },
                { step: 4, title: "Dashboard", desc: "Today's focus overview", color: "from-rose-500 to-orange-500", image: dashboard },
                { step: 5, title: "Task Capture", desc: "Quick-add what to work on", color: "from-orange-500 to-yellow-500", image: taskCapture },
                { step: 6, title: "Start Focus Session", desc: "One tap to begin", color: "from-yellow-500 to-green-500", image: startFocus },
                { step: 7, title: "Visual Timer", desc: "Watch the disc shrink", color: "from-green-500 to-teal-500", image: visualTimer },
                { step: 8, title: "Break Time", desc: "Gentle brain break", color: "from-teal-500 to-cyan-500", image: breakTime },
                { step: 9, title: "Success Celebration", desc: "Confetti & sounds!", color: "from-cyan-500 to-blue-500", image: successCelebration },
                { step: 10, title: "XP Reward", desc: "Level up your focus hero", color: "from-blue-500 to-indigo-500", image: xpReward }
              ].map((item) => (
                <div key={item.step} className="group mb-6">
                  <div className="flex items-center gap-6 ml-4">
                    <div className={`size-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-xl border-4 border-white z-10`}>
                      <span className="text-white font-black text-xl">{item.step}</span>
                    </div>
                    <Card className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-gray-200 shadow-lg hover:shadow-xl hover:border-purple-400 transition-all cursor-pointer">
                      <CardContent className="pt-4 pb-4">
                        <h5 className="font-bold text-gray-800 text-lg">{item.title}</h5>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </CardContent>
                    </Card>
                  </div>
                  {/* Full-Size Image Preview Below on Hover */}
                  <div className="mt-4 ml-20 opacity-0 invisible max-h-0 group-hover:opacity-100 group-hover:visible group-hover:max-h-[1000px] transition-all duration-500 overflow-hidden">
                    <div className="bg-white rounded-2xl shadow-2xl p-6 border-4 border-purple-400 flex flex-col items-center w-fit mx-auto">
                      <ImageWithFallback 
                        src={item.image} 
                        alt={item.title}
                        className="w-auto max-h-[80vh] object-contain rounded-xl"
                        loading="lazy"
                        decoding="async"
                      />
                      <p className="mt-4 text-lg font-bold text-purple-600">{item.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* UI Design Screens */}
        <div className="mb-16">
          <h4 className="text-3xl mb-6 font-bold text-gray-800">UI Design: 30 Vibrant Screens</h4>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Our team designed 30 screens in Figma, split by feature type to ensure consistency and focus:
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-purple-100 to-purple-200 border-4 border-purple-400 shadow-xl">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="size-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto shadow-lg border-4 border-white">
                    <span className="text-white text-3xl">🎯</span>
                  </div>
                </div>
                <h5 className="font-bold text-purple-800 text-center mb-2">Faaiz (10 screens)</h5>
                <p className="text-sm text-purple-700 text-center mb-3">Start & Review Loop</p>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• Onboarding flow (1-5)</li>
                  <li>• Energy graphs (22-26)</li>
                  <li>• Mood logging</li>
                  <li>• Daily snapshot</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-100 to-rose-200 border-4 border-pink-400 shadow-xl">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="size-16 rounded-full bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center mx-auto shadow-lg border-4 border-white">
                    <span className="text-white text-3xl">✨</span>
                  </div>
                </div>
                <h5 className="font-bold text-pink-800 text-center mb-2">Mahnoor (10 screens)</h5>
                <p className="text-sm text-pink-700 text-center mb-3">Tasks & Motivation</p>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• Dashboard & quick-add (6-10)</li>
                  <li>• Virtual garden (17-21)</li>
                  <li>• Reward shop</li>
                  <li>• Badge collection</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-100 to-cyan-200 border-4 border-blue-400 shadow-xl">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="size-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto shadow-lg border-4 border-white">
                    <span className="text-white text-3xl">⏱️</span>
                  </div>
                </div>
                <h5 className="font-bold text-blue-800 text-center mb-2">Mustafa (10 screens)</h5>
                <p className="text-sm text-blue-700 text-center mb-3">Focus & Settings</p>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• Visual timer (11-16)</li>
                  <li>• Emergency pause</li>
                  <li>• Brain breaks</li>
                  <li>• Soundscapes (27-30)</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 p-8 flex items-center justify-center">
            <ImageWithFallback 
              src={uiShowcaseImage}
              alt="ADHD Focus Assistant App - Visual Timer Screen"
              className="w-auto h-[600px] object-contain drop-shadow-2xl"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="mt-8 text-center">
            <a 
              href="https://www.figma.com/design/Y51pz5cF4iFpma5EScVbWC/Untitled?node-id=0-1&p=f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <Sparkles className="size-5" />
              View Full Figma Design (30 Screens)
              <Sparkles className="size-5" />
            </a>
          </div>
        </div>

        {/* Design Decisions */}
        <div>
          <h4 className="text-3xl mb-6 font-bold text-gray-800">Key Design Decisions</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Timer className="size-6 text-indigo-600" />
                  <h5 className="text-lg font-bold text-indigo-700">Visual Timer (Shrinking Disc)</h5>
                </div>
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  Traditional digital timers show abstract numbers. ADHD users with time blindness can't perceive time passing. Our shrinking disc makes time tangible and visible.
                </p>
                <div className="bg-indigo-100 p-3 rounded-lg border-2 border-indigo-300">
                  <p className="text-xs text-indigo-800 font-semibold">Human Factors: Supports perceptual understanding of time duration</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="size-6 text-pink-600" />
                  <h5 className="text-lg font-bold text-pink-700">Instant Rewards & Confetti</h5>
                </div>
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  ADHD brains crave dopamine. Delayed gratification doesn't work. When users complete a task, they see confetti animations, earn XP points, and unlock badges immediately.
                </p>
                <div className="bg-pink-100 p-3 rounded-lg border-2 border-pink-300">
                  <p className="text-xs text-pink-800 font-semibold">Human Factors: Provides immediate emotional reinforcement</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="size-6 text-green-600" />
                  <h5 className="text-lg font-bold text-green-700">One Task at a Time</h5>
                </div>
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  Overwhelming task lists cause paralysis. Our dashboard shows only the current task in focus, with big, clear buttons. No distractions, no overwhelm.
                </p>
                <div className="bg-green-100 p-3 rounded-lg border-2 border-green-300">
                  <p className="text-xs text-green-800 font-semibold">Human Factors: Reduces cognitive load and decision fatigue</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-2 border-orange-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="size-6 text-orange-600" />
                  <h5 className="text-lg font-bold text-orange-700">Big Touch Targets (Fitts' Law)</h5>
                </div>
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  Small buttons increase errors, especially for impulsive ADHD users who tap quickly. All our buttons are large (minimum 48x48px) with generous spacing.
                </p>
                <div className="bg-orange-100 p-3 rounded-lg border-2 border-orange-300">
                  <p className="text-xs text-orange-800 font-semibold">Human Factors: Supports motor accuracy and reduces slips</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-violet-50 to-purple-50 border-2 border-violet-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="size-6 text-violet-600" />
                  <h5 className="text-lg font-bold text-violet-700">Mood Check-Ins</h5>
                </div>
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  Before starting work, users select how they're feeling. This builds emotional awareness and lets the app adjust difficulty or suggest breaks.
                </p>
                <div className="bg-violet-100 p-3 rounded-lg border-2 border-violet-300">
                  <p className="text-xs text-violet-800 font-semibold">Human Factors: Supports emotional regulation and self-awareness</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-300 shadow-lg hover:shadow-2xl transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="size-6 text-cyan-600" />
                  <h5 className="text-lg font-bold text-cyan-700">Calm Color Palette</h5>
                </div>
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  We use soft pastels and gradients instead of harsh, high-contrast colors. Bright reds and oranges are reserved only for critical alerts, not decoration.
                </p>
                <div className="bg-cyan-100 p-3 rounded-lg border-2 border-cyan-300">
                  <p className="text-xs text-cyan-800 font-semibold">Human Factors: Reduces visual overstimulation and distraction</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Design System */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl sm:rounded-3xl">
        <h3 className="text-2xl sm:text-3xl md:text-4xl mb-6 sm:mb-8 text-center bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent leading-tight">
          🎨 Design System & Components
        </h3>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-white border-4 border-purple-300 shadow-2xl">
            <CardContent className="pt-6">
              <h4 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Color Palette</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="size-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-xl border-2 border-white"></div>
                  <div>
                    <div className="font-semibold text-sm">Primary Gradient</div>
                    <div className="text-xs text-gray-600">Purple to Pink</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-xl border-2 border-white"></div>
                  <div>
                    <div className="font-semibold text-sm">Secondary Gradient</div>
                    <div className="text-xs text-gray-600">Blue to Cyan</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-16 rounded-2xl bg-gradient-to-br from-green-500 to-teal-500 shadow-xl border-2 border-white"></div>
                  <div>
                    <div className="font-semibold text-sm">Success Gradient</div>
                    <div className="text-xs text-gray-600">Green to Teal</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-16 rounded-2xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-xl border-2 border-white"></div>
                  <div>
                    <div className="font-semibold text-sm">Energy Gradient</div>
                    <div className="text-xs text-gray-600">Orange to Yellow</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-4 border-pink-300 shadow-2xl">
            <CardContent className="pt-6">
              <h4 className="text-xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">Key Components</h4>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 text-xs">Big Buttons</Badge>
                  <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 text-xs">Visual Timer</Badge>
                  <Badge className="bg-gradient-to-r from-green-500 to-teal-500 text-white border-0 text-xs">Task Cards</Badge>
                  <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-0 text-xs">Mood Selectors</Badge>
                  <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0 text-xs">Confetti Animations</Badge>
                  <Badge className="bg-gradient-to-r from-violet-500 to-purple-500 text-white border-0 text-xs">XP Bars</Badge>
                  <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-0 text-xs">Badge Icons</Badge>
                  <Badge className="bg-gradient-to-r from-teal-500 to-green-500 text-white border-0 text-xs">Progress Rings</Badge>
                </div>
                <div className="pt-4">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <strong>Typography:</strong> System fonts for accessibility, large sizes (16px minimum), high contrast ratios
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed mt-2">
                    <strong>Spacing:</strong> Generous padding (24px+), clear visual separation, touch targets 48x48px minimum
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed mt-2">
                    <strong>Motion:</strong> Gentle transitions, celebratory confetti, no distracting auto-play animations
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Key Learnings */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <h3 className="text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8 text-center bg-gradient-to-r from-green-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
          💡 Key Learnings & Reflections
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
          <div>
            <h4 className="text-2xl mb-4 font-bold flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl">
                <CheckCircle className="size-5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">What Worked Beautifully</span>
            </h4>
            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <h5 className="font-bold mb-2 text-green-800">Deep ADHD Research</h5>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Analyzing 30 apps and observing real ADHD users gave us insights no generic UX course could teach. We learned that time blindness and dopamine needs are real, measurable challenges.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <h5 className="font-bold mb-2 text-green-800">Visual {'>'} Digital for Time</h5>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    The shrinking disc timer was our breakthrough. Making time tangible transformed how users perceived focus sessions. Abstract numbers → concrete visual.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <h5 className="font-bold mb-2 text-green-800">Team Collaboration by Feature</h5>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Splitting 30 screens thematically (onboarding, tasks, timer) ensured consistency and let each team member become an expert in their domain.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h4 className="text-2xl mb-4 font-bold flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl">
                <Zap className="size-5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Challenges & Growth</span>
            </h4>
            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <h5 className="font-bold mb-2 text-orange-800">Balancing Features vs Simplicity</h5>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    We wanted gamification, mood tracking, timers, AND rewards. Early designs were too complex. We learned to prioritize ruthlessly and hide advanced features.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <h5 className="font-bold mb-2 text-orange-800">Testing with Real ADHD Users</h5>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    We relied heavily on secondary research. In future iterations, we'd conduct usability tests with actual ADHD individuals to validate our assumptions.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <h5 className="font-bold mb-2 text-orange-800">Accessibility Beyond ADHD</h5>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    While we optimized for ADHD, we could better support colorblind users, screen readers, and motor impairments. Universal design benefits everyone.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Card className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 border-4 border-blue-400 shadow-2xl">
          <CardContent className="pt-6">
            <h4 className="text-2xl mb-4 font-bold text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              🎯 Key Takeaways for HCI Practitioners
            </h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3 bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-blue-200">
                <CheckCircle className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800 leading-relaxed">
                  <strong>Neuro-inclusive design isn't optional</strong> — 10% of people have ADHD. Designing for them improves UX for everyone.
                </span>
              </div>
              <div className="flex items-start gap-3 bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-purple-200">
                <CheckCircle className="size-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800 leading-relaxed">
                  <strong>Cognitive load is real</strong> — Every extra button, menu, or option increases mental effort. Ruthlessly simplify.
                </span>
              </div>
              <div className="flex items-start gap-3 bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-pink-200">
                <CheckCircle className="size-5 text-pink-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800 leading-relaxed">
                  <strong>Instant feedback {'>'} Delayed rewards</strong> — ADHD brains need dopamine now. Gamification and celebrations aren't frivolous; they're essential.
                </span>
              </div>
              <div className="flex items-start gap-3 bg-white/70 backdrop-blur-sm p-4 rounded-xl border-2 border-orange-200">
                <CheckCircle className="size-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800 leading-relaxed">
                  <strong>Visual {'>'} Abstract</strong> — Time, progress, and status should be tangible. Shrinking discs, progress bars, and animations communicate better than text.
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Next Steps */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <h3 className="text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8 text-center bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent leading-tight">
          🚀 Next Steps & Future Vision
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-purple-100 to-pink-100 border-4 border-purple-400 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="size-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto shadow-xl border-4 border-white">
                  <span className="text-4xl">🧪</span>
                </div>
              </div>
              <h5 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">User Testing</h5>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Conduct usability tests with 15-20 ADHD individuals to validate our visual timer, confetti rewards, and task flow assumptions.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-100 to-cyan-100 border-4 border-blue-400 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="size-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto shadow-xl border-4 border-white">
                  <span className="text-4xl">📱</span>
                </div>
              </div>
              <h5 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Prototype Development</h5>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Build an interactive React Native prototype with working timer animations, confetti celebrations, and XP system to test engagement.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-100 to-teal-100 border-4 border-green-400 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="size-20 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center mx-auto shadow-xl border-4 border-white">
                  <span className="text-4xl">🎮</span>
                </div>
              </div>
              <h5 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">Advanced Gamification</h5>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Expand the virtual garden, add focus streaks, unlock cosmetic customizations, and build a community leaderboard (opt-in).
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-100 to-yellow-100 border-4 border-orange-400 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="size-20 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center mx-auto shadow-xl border-4 border-white">
                  <span className="text-4xl">🔊</span>
                </div>
              </div>
              <h5 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">Soundscape Library</h5>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Integrate focus sounds (white noise, brown noise, lo-fi beats) with volume controls and customizable playlists.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-100 to-rose-100 border-4 border-pink-400 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="size-20 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mx-auto shadow-xl border-4 border-white">
                  <span className="text-4xl">🤝</span>
                </div>
              </div>
              <h5 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">ADHD Community</h5>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Partner with ADHD advocacy groups, therapists, and educators to refine features and promote neuro-inclusive design best practices.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-100 to-purple-100 border-4 border-indigo-400 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="size-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mx-auto shadow-xl border-4 border-white">
                  <span className="text-4xl">♿</span>
                </div>
              </div>
              <h5 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Universal Accessibility</h5>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Add screen reader support, colorblind modes, larger font options, and haptic feedback for motor impairments.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Evaluation Techniques Section */}
      <section id="evaluation" className="mb-8 sm:mb-12 md:mb-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent inline-flex items-center gap-2 sm:gap-3 flex-wrap justify-center leading-tight">
            <Target className="size-8 sm:size-10 md:size-12 text-purple-600" />
            Evaluation Techniques
            <Target className="size-8 sm:size-10 md:size-12 text-pink-600" />
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed px-4">
            Testing our ADHD-friendly design with real users to validate effectiveness, gather insights, and refine the experience.
          </p>
        </div>
        {/* Think Aloud Protocol Insights */}
        <div className="mb-8 sm:mb-12 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border-4 border-purple-300 shadow-2xl">
          <h3 className="text-3xl sm:text-4xl md:text-5xl text-center mb-6 sm:mb-8 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent flex items-center justify-center gap-3 flex-wrap leading-tight">
            <MessageCircle className="size-8 sm:size-10 text-purple-600" />
            Think Aloud Protocol Insights
            <MessageCircle className="size-8 sm:size-10 text-pink-600" />
          </h3>
          <p className="text-center text-base sm:text-lg text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Through think-aloud sessions, we discovered critical gaps between user expectations and app behavior—revealing mental model mismatches, confusion points, friction areas, and delightful moments that validate our ADHD-friendly design choices.
          </p>

          {/* Expectations vs Reality */}
          <div className="mb-8">
            <h4 className="text-2xl sm:text-3xl mb-6 font-bold text-purple-800 flex items-center gap-2">
              <Brain className="size-7 text-purple-600" />
              Expectations vs. Reality (Mental Model Shifts)
            </h4>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-3 border-purple-300 shadow-lg">
                <CardContent className="pt-6">
                  <h5 className="text-lg font-bold text-purple-700 mb-3">To-Do List vs. "Focus" Flow</h5>
                  <div className="space-y-3">
                    <div className="bg-purple-100 p-3 rounded-lg border-2 border-purple-200">
                      <p className="text-xs font-semibold text-purple-700 mb-1">EXPECTATION</p>
                      <p className="text-sm text-gray-700">Most users assume they'll get a familiar, static checklist—add tasks, then tick them off later.</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-lg border-2 border-green-300">
                      <p className="text-xs font-semibold text-green-700 mb-1">REALITY</p>
                      <p className="text-sm text-gray-700">Your flow nudges users away from "organizing work" toward "starting work." The immediate "Start Focus" action right after adding a task reduces planning loops and supports users who struggle with task initiation (a common ADHD friction point).</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-3 border-blue-300 shadow-lg">
                <CardContent className="pt-6">
                  <h5 className="text-lg font-bold text-blue-700 mb-3">Timer Behavior (Numbers vs. Visuals)</h5>
                  <div className="space-y-3">
                    <div className="bg-blue-100 p-3 rounded-lg border-2 border-blue-200">
                      <p className="text-xs font-semibold text-blue-700 mb-1">EXPECTATION</p>
                      <p className="text-sm text-gray-700">Users often anticipate a standard numeric countdown (e.g., 25:00).</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-lg border-2 border-green-300">
                      <p className="text-xs font-semibold text-green-700 mb-1">REALITY</p>
                      <p className="text-sm text-gray-700">The visual dial (shrinking disc) makes time feel "visible," which better supports users who experience time blindness. It communicates progress at a glance, not through constant clock-checking.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-3 border-orange-300 shadow-lg">
                <CardContent className="pt-6">
                  <h5 className="text-lg font-bold text-orange-700 mb-3">Distractions (Failure vs. Recovery)</h5>
                  <div className="space-y-3">
                    <div className="bg-orange-100 p-3 rounded-lg border-2 border-orange-200">
                      <p className="text-xs font-semibold text-orange-700 mb-1">EXPECTATION</p>
                      <p className="text-sm text-gray-700">If I get distracted, I've ruined the session.</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-lg border-2 border-green-300">
                      <p className="text-xs font-semibold text-green-700 mb-1">REALITY</p>
                      <p className="text-sm text-gray-700">The Distraction Pad normalizes interruption and offers a quick "park it and return" mechanism. This is a supportive reframe: distractions aren't treated as mistakes, they're treated as input to capture—then the user can refocus without guilt.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Confusion Points */}
          <div className="mb-8">
            <h4 className="text-2xl sm:text-3xl mb-6 font-bold text-red-700 flex items-center gap-2">
              <Target className="size-7 text-red-600" />
              Confusion Points (Where Users May Hesitate)
            </h4>
            
            <div className="space-y-4">
              <Card className="bg-red-50 border-3 border-red-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-2xl">❓</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-red-700 mb-2">Where do Distraction Pad items go?</h5>
                      <p className="text-sm text-gray-700 leading-relaxed">The UI says captured thoughts will be "saved for later," but the destination is unclear. Do items go to Tasks, a separate Inbox, or the Brain Dump space referenced in the empty state? If Ali can't reliably find these items later, the feature may increase anxiety ("What if I lose that thought?") and reduce trust in using it.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-red-50 border-3 border-red-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-2xl">📊</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-red-700 mb-2">"Stats" vs. "Streaks" as Separate Tabs</h5>
                      <p className="text-sm text-gray-700 leading-relaxed">Two analytics-related tabs can feel like extra cognitive load—especially for users who get overwhelmed by metrics. Many users will expect Streaks to live inside Stats (or inside Profile). Consolidating or nesting could reduce navigation clutter and decision fatigue.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-red-50 border-3 border-red-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 rounded-full bg-gradient-to-br from-red-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-2xl">🔒</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-red-700 mb-2">Zen Mode "Strict Mode" Feels Risky</h5>
                      <p className="text-sm text-gray-700 leading-relaxed">"Cannot exit the timer early" may trigger panic or avoidance: users might worry about emergencies, urgent interruptions, or simply needing control. Without an obvious fail-safe, Strict Mode can feel like a trap rather than a support feature.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Errors & Friction */}
          <div className="mb-8">
            <h4 className="text-2xl sm:text-3xl mb-6 font-bold text-orange-700 flex items-center gap-2">
              <Zap className="size-7 text-orange-600" />
              Errors & Friction (Where Users May Feel "Something Went Wrong")
            </h4>
            
            <div className="space-y-4">
              <Card className="bg-orange-50 border-3 border-orange-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-2xl">⏸️</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-orange-700 mb-2">Emergency Pause Flow May Block Practical Interruptions</h5>
                      <p className="text-sm text-gray-700 leading-relaxed">The breathing exercise is a thoughtful self-regulation tool, but if someone pauses for a quick real-world reason (doorbell, restroom, call), the UI hierarchy may feel like it forces a ritual before resuming. Even if "Resume Focus" exists, the emphasis on breathing could frustrate impatient users.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-orange-50 border-3 border-orange-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-2xl">⏲️</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-orange-700 mb-2">Timer Looks Draggable (But May Not Be)</h5>
                      <p className="text-sm text-gray-700 leading-relaxed">If the circular dial visually suggests dragging to set a custom duration (e.g., 40 minutes), users will try it. If the interaction isn't supported, they'll interpret it as broken. When UI affordances imply a gesture, the product needs to either enable it or clearly signal "preset-only."</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-orange-50 border-3 border-orange-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-2xl">👁️</span>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-lg font-bold text-orange-700 mb-2">Minor Accessibility Risk: Low Contrast in Pastel Cards</h5>
                      <p className="text-sm text-gray-700 leading-relaxed">Mood cards with soft colors and light backgrounds can become hard to read under low brightness or for users with visual sensitivities. Even if you offer high-contrast settings, default readability still matters for first impressions and comfort.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Delight Moments */}
          <div>
            <h4 className="text-2xl sm:text-3xl mb-6 font-bold text-green-700 flex items-center gap-2">
              <Sparkles className="size-7 text-green-600" />
              Delight Moments (High-Impact for ADHD Users)
            </h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-3 border-green-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="size-10 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <Heart className="size-5 text-white" />
                    </div>
                    <h5 className="text-lg font-bold text-green-700 flex-1">Validating, Non-Judgmental Language</h5>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">Copy like "No judgment, just checking in" and "It's okay to pause" reduces shame and supports re-engagement. This tone isn't just nice—it's functional UX that helps users recover quickly instead of abandoning the session.</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-3 border-blue-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="size-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🎵</span>
                    </div>
                    <h5 className="text-lg font-bold text-blue-700 flex-1">Thoughtful Audio Choices (e.g., Brown Noise)</h5>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">Including Brown Noise is a small but meaningful signal that the product is designed with ADHD preferences in mind. It communicates credibility and care through details users recognize.</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-3 border-purple-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="size-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Brain className="size-5 text-white" />
                    </div>
                    <h5 className="text-lg font-bold text-purple-700 flex-1">Brain Dump Empty State That Invites Action</h5>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">Instead of a blank screen, the empty state prompts users to offload thoughts ("get everything out of your head"). That reduces the intimidation of starting from zero and lowers the "activation energy" needed to begin.</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-yellow-50 border-3 border-green-300 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="size-10 rounded-full bg-gradient-to-br from-green-500 to-yellow-500 flex items-center justify-center flex-shrink-0">
                      <Award className="size-5 text-white" />
                    </div>
                    <h5 className="text-lg font-bold text-green-700 flex-1">Visual Growth Rewards (The Garden)</h5>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">Linking focus time to plant growth creates immediate, tangible progress—especially effective for users who struggle with delayed rewards. Watching something move from "New" to "Growing" to "Mature" makes effort feel visible and motivating.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Survey Form Section */}
        <div className="mt-8 sm:mt-12">
          <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border-4 border-indigo-300 shadow-2xl">
            <h3 className="text-3xl sm:text-4xl md:text-5xl text-center mb-6 sm:mb-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center justify-center gap-3 flex-wrap leading-tight">
              <Sparkles className="size-8 sm:size-10 text-indigo-600" />
              Survey Form
              <Sparkles className="size-8 sm:size-10 text-pink-600" />
            </h3>
            <p className="text-center text-base sm:text-lg text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Post-evaluation feedback forms completed by participants to gather insights on satisfaction, likes, frustrations, and improvement suggestions.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-white border-3 border-indigo-300 shadow-xl overflow-hidden">
                <CardContent className="p-0">
                  <ImageWithFallback
                    src={surveyForm1}
                    alt="Survey Form - Participant 1"
                    className="w-full h-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </CardContent>
                <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50">
                  <p className="text-center text-sm font-semibold text-indigo-700">Participant: Faheem Kanwal</p>
                  <p className="text-center text-xs text-gray-600 mt-1">Rating: 4/5 stars</p>
                </div>
              </Card>

              <Card className="bg-white border-3 border-purple-300 shadow-xl overflow-hidden">
                <CardContent className="p-0">
                  <ImageWithFallback
                    src={surveyForm2}
                    alt="Survey Form - Participant 2"
                    className="w-full h-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </CardContent>
                <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50">
                  <p className="text-center text-sm font-semibold text-purple-700">Participant: Madkha Pervaiz</p>
                  <p className="text-center text-xs text-gray-600 mt-1">Rating: 4/5 stars</p>
                </div>
              </Card>

              <Card className="bg-white border-3 border-pink-300 shadow-xl overflow-hidden">
                <CardContent className="p-0">
                  <ImageWithFallback
                    src={surveyForm3}
                    alt="Survey Form - Participant 3"
                    className="w-full h-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </CardContent>
                <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50">
                  <p className="text-center text-sm font-semibold text-pink-700">Participant: Taiba</p>
                  <p className="text-center text-xs text-gray-600 mt-1">Rating: 4/5 stars</p>
                </div>
              </Card>
            </div>

            <div className="mt-6 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 rounded-xl p-4 sm:p-5 border-2 border-indigo-300">
              <p className="text-center text-sm sm:text-base text-gray-800">
                <strong className="text-indigo-700">📋 Survey Overview:</strong> Each participant completed a comprehensive feedback form covering satisfaction ratings, favorite features, frustrations, and improvement suggestions—providing valuable qualitative and quantitative data.
              </p>
            </div>
          </div>
        </div>

        {/* Usability Metrics Section */}
        <div className="mt-8 sm:mt-12">
          <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border-4 border-cyan-300 shadow-2xl">
            <h3 className="text-3xl sm:text-4xl md:text-5xl text-center mb-6 sm:mb-8 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center justify-center gap-3 flex-wrap leading-tight">
              <TrendingUp className="size-8 sm:size-10 text-cyan-600" />
              Usability Metrics & Feedback Analysis
              <TrendingUp className="size-8 sm:size-10 text-blue-600" />
            </h3>
            <p className="text-center text-base sm:text-lg text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Quantitative data and user feedback collected from 12 participants to measure app performance, user satisfaction, and identify areas for improvement.
            </p>

            {/* User Satisfaction Rating */}
            <div className="mb-8">
              <Card className="bg-white border-3 border-cyan-300 shadow-xl">
                <CardContent className="pt-6">
                  <h4 className="text-2xl sm:text-3xl font-bold text-center mb-6 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    📊 User Satisfaction Rating
                  </h4>
                  <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-6">
                    <div className="text-center mb-6">
                      <p className="text-lg text-gray-700 mb-3">Average Rating</p>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <Star className="size-8 fill-yellow-400 text-yellow-400" />
                        <Star className="size-8 fill-yellow-400 text-yellow-400" />
                        <Star className="size-8 fill-yellow-400 text-yellow-400" />
                        <Star className="size-8 fill-yellow-400 text-yellow-400" />
                        <Star className="size-8 fill-gray-300 text-gray-300" />
                      </div>
                      <p className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">4.00 / 5</p>
                      <p className="text-sm text-gray-600 mt-2">Based on 12 responses</p>
                    </div>

                    {/* Rating Distribution Chart */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-gray-700 w-16">5 stars</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-end pr-3" style={{width: '33.3%'}}>
                            <span className="text-xs font-bold text-white">4 (33.3%)</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-gray-700 w-16">4 stars</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-end pr-3" style={{width: '50%'}}>
                            <span className="text-xs font-bold text-white">6 (50%)</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-gray-700 w-16">3 stars</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-end pr-3" style={{width: '8.3%'}}>
                            <span className="text-xs font-bold text-white">1 (8.3%)</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-gray-700 w-16">2 stars</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full" style={{width: '0%'}}></div>
                          <span className="text-xs text-gray-600 ml-3">0 (0%)</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-gray-700 w-16">1 star</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-400 to-red-500 rounded-full flex items-center justify-end pr-3" style={{width: '8.3%'}}>
                            <span className="text-xs font-bold text-white">1 (8.3%)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-cyan-50 rounded-xl p-4 border-2 border-cyan-200">
                    <p className="text-sm text-gray-800 text-center">
                      <strong className="text-cyan-700">💡 Insight:</strong> 83.3% of users rated the app 4 or 5 stars, indicating strong overall satisfaction with the ADHD-friendly features and user experience.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Frustration & Confusion Analysis */}
            <div>
              <Card className="bg-white border-3 border-blue-300 shadow-xl">
                <CardContent className="pt-6">
                  <h4 className="text-2xl sm:text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    🔍 What Was Frustrating or Confusing?
                  </h4>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    {/* Top Issues */}
                    <div className="space-y-3">
                      <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4 border-2 border-red-200">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-bold text-red-700">Some parts of the app</h5>
                          <span className="text-2xl font-bold text-red-600">2</span>
                        </div>
                        <div className="w-full bg-red-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full" style={{width: '16.7%'}}></div>
                        </div>
                        <p className="text-xs text-red-600 mt-1">16.7% of responses</p>
                      </div>

                      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-4 border-2 border-orange-200">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-bold text-orange-700">Nothing (Positive)</h5>
                          <span className="text-2xl font-bold text-orange-600">2</span>
                        </div>
                        <div className="w-full bg-orange-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full" style={{width: '16.7%'}}></div>
                        </div>
                        <p className="text-xs text-orange-600 mt-1">16.7% of responses</p>
                      </div>
                    </div>

                    {/* Minor Issues */}
                    <div className="space-y-2">
                      <p className="text-sm font-bold text-gray-700 mb-3">Other Feedback (8.3% each):</p>
                      <div className="space-y-2">
                        {[
                          "Confusion",
                          "Everything",
                          "Font style",
                          "How to handle the situation",
                          "Opening the app",
                          "Poor responsiveness",
                          "Slow performance"
                        ].map((issue, idx) => (
                          <div key={idx} className="bg-blue-50 rounded-lg p-2 border border-blue-200">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-700">{issue}</span>
                              <span className="text-xs font-semibold text-blue-600">1 response</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
                    <p className="text-sm text-gray-800 text-center">
                      <strong className="text-blue-700">🎯 Action Items:</strong> While 16.7% reported no issues, key areas for improvement include app responsiveness, 
                      performance optimization, and clearer onboarding to reduce initial confusion.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Evaluation Tasks */}
        <div className="mt-8 sm:mt-12 bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border-2 sm:border-4 border-orange-400 shadow-xl">
          <h3 className="text-2xl sm:text-3xl md:text-4xl text-center mb-4 sm:mb-6 bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent flex items-center justify-center gap-2 sm:gap-3 flex-wrap leading-tight">
            <CheckCircle className="size-6 sm:size-8 md:size-10 text-orange-600" />
            5 Evaluation Tasks
            <CheckCircle className="size-6 sm:size-8 md:size-10 text-yellow-600" />
          </h3>
          <p className="text-center text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
            Representative tasks designed to test core ADHD-friendly features and user flows:
          </p>

          <div className="grid gap-3 sm:gap-4">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 border-2 sm:border-3 border-purple-400 shadow-lg hover:shadow-xl transition-all hover:scale-102">
              <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                <div className="size-10 sm:size-12 md:size-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg border-2 sm:border-3 border-white">
                  <span className="text-lg sm:text-xl md:text-2xl font-black text-white">1</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">Set Up a Focus Timer</h4>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Start a 25-minute Pomodoro timer for studying math, select a visual theme, and begin the session.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 border-2 sm:border-3 border-green-400 shadow-lg hover:shadow-xl transition-all hover:scale-102">
              <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                <div className="size-10 sm:size-12 md:size-14 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center flex-shrink-0 shadow-lg border-2 sm:border-3 border-white">
                  <span className="text-lg sm:text-xl md:text-2xl font-black text-white">2</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">Complete Task & Claim Reward</h4>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Mark a task as complete, watch the confetti animation, collect XP points, and view your updated level.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 border-2 sm:border-3 border-blue-400 shadow-lg hover:shadow-xl transition-all hover:scale-102">
              <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                <div className="size-10 sm:size-12 md:size-14 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-lg border-2 sm:border-3 border-white">
                  <span className="text-lg sm:text-xl md:text-2xl font-black text-white">3</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">Log Mood & View History</h4>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Record your current mood with an emoji, add a note, and check your mood trends over the past week.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 border-2 sm:border-3 border-orange-400 shadow-lg hover:shadow-xl transition-all hover:scale-102">
              <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                <div className="size-10 sm:size-12 md:size-14 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0 shadow-lg border-2 sm:border-3 border-white">
                  <span className="text-lg sm:text-xl md:text-2xl font-black text-white">4</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">Create New Task with Reminders</h4>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Add a new task 'Finish homework,' set priority to high, and schedule reminder notifications.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 border-2 sm:border-3 border-pink-400 shadow-lg hover:shadow-xl transition-all hover:scale-102">
              <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
                <div className="size-10 sm:size-12 md:size-14 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center flex-shrink-0 shadow-lg border-2 sm:border-3 border-white">
                  <span className="text-lg sm:text-xl md:text-2xl font-black text-white">5</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">Customize Timer Settings</h4>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Access settings, change timer visual style to 'Neon Wave,' adjust sound preferences, and save changes.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-orange-300 shadow-md">
            <p className="text-center text-sm sm:text-base text-gray-800">
              <strong className="text-orange-600">🎯 Goal:</strong> Each task tests a core feature essential for ADHD users—timers for focus, 
              instant rewards for motivation, mood tracking for self-awareness, task management, and personalization for engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Footer - Energetic CTA! */}
      <footer className="border-t-2 sm:border-t-4 border-purple-300 mt-8 sm:mt-12 md:mt-16 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="text-center">
            <div className="mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 flex-wrap justify-center">
                <Sparkles className="size-6 sm:size-8 text-purple-600" />
                <h3 className="text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  Thanks for Reading!
                </h3>
                <Sparkles className="size-6 sm:size-8 text-pink-600" />
              </div>
            </div>
            <p className="text-gray-700 mb-6 sm:mb-8 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-4">
              Interested in neuro-inclusive design or want to collaborate on ADHD-friendly apps? Let's chat about making technology work for everyone! 🧠✨
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap px-4">
              <button className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-2">
                <Heart className="size-4 sm:size-5" />
                Get in Touch
              </button>
              <button className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 border-2 sm:border-4 border-purple-600 text-purple-600 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base md:text-lg hover:bg-purple-50 transition-all hover:scale-105 flex items-center gap-2">
                <TrendingUp className="size-4 sm:size-5" />
                View More Projects
              </button>
            </div>
            
            <div className="mt-12 pt-8 border-t-2 border-purple-200">
              <p className="text-sm text-gray-600">
                <strong className="text-purple-700">Team:</strong> Muhammad Faaiz (70145565) • Mustafa Tariq (70147106) • Mahnoor Shams (70150427)
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <strong className="text-purple-700">Course:</strong> Human Computer Interaction • University of Lahore • 2026
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <strong className="text-purple-700">Special Thanks:</strong> Alishba Wakeel (Design Consultant) • Special Education & Training Centre
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
