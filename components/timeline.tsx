import { Rocket, Target, Zap, Palette, FolderOpen, FileText, BookOpen, Send, Wrench, Monitor, Trophy, CheckCircle } from 'lucide-react'

export function Timeline() {
  const milestones = [
    {
      week: 1,
      title: 'Orientation and First Exposure',
      description: 'During my first week, I was introduced to the workplace and the people I would be working with. We processed important OJT documents such as the MOA and attended a seminar to understand the office environment and expectations. We also had a meet-and-greet with the Vice Governor and other staff, which helped me feel welcomed and familiar with the government office setting.',
      icon: Rocket,
      color: 'from-blue-500 to-blue-600',
    },
    {
      week: 2,
      title: 'Team Assignment and Initial Tasks',
      description: 'In the second week, we were grouped and assigned to different offices, including the administrative office and other rooms. We were introduced to the third floor and given our specific tasks. This week marked the start of my scanning duties, where I began handling official documents for digitization.',
      icon: Target,
      color: 'from-purple-500 to-purple-600',
    },
    {
      week: 3,
      title: 'Document Scanning and Office Sessions',
      description: 'For the third week, I attended office sessions and continued scanning multiple sets of documents. I handled several batches of papers consecutively, which helped me improve my efficiency and attention to detail while working with important records.',
      icon: Zap,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      week: 4,
      title: 'Intensive Scanning Tasks',
      description: 'During the fourth week, I scanned a large number of documents in multiple batches. This task required patience and accuracy to ensure that all files were properly digitized and organized.',
      icon: Palette,
      color: 'from-pink-500 to-rose-600',
    },
    {
      week: 5,
      title: 'Receiving and Processing Documents',
      description: 'In week five, I scanned individual sheets and started receiving documents from different offices through the window. I stamped the papers as "received," which made me feel involved in real office workflows and administrative processes.',
      icon: FolderOpen,
      color: 'from-green-500 to-emerald-600',
    },
    {
      week: 6,
      title: 'File Organization and Logging',
      description: 'For the sixth week, I scanned old files and continued receiving documents from various offices. I recorded the received documents in designated logbooks, learning how official records are tracked and organized.',
      icon: FileText,
      color: 'from-cyan-500 to-teal-600',
    },
    {
      week: 7,
      title: 'Payroll and Encoding Tasks',
      description: 'In the seventh week, I helped with recording and numbering payroll documents. I also copied and encoded papers, ensuring that digital versions matched the original documents exactly.',
      icon: BookOpen,
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      week: 8,
      title: 'Document Editing and Paper Delivery',
      description: 'During the eighth week, I rewrote pencil-edited documents into typed formats and delivered papers from the Sangguniang office to the Office of the Governor. This week improved my typing skills and understanding of document flow between offices.',
      icon: Send,
      color: 'from-red-500 to-rose-600',
    },
    {
      week: 9,
      title: 'Technical Assistance and Document Preparation',
      description: 'In the ninth week, we assisted in fixing the internet connection on the second floor. I also helped in cutting and separating papers for signatures and content, which taught me how documents are prepared for official processing.',
      icon: Wrench,
      color: 'from-amber-500 to-orange-600',
    },
    {
      week: 10,
      title: 'Learning from IT Staff',
      description: 'In week ten, we learned from the IT personnel and some staff members. We experienced an unexpected system cleanup and learned about bugs and debugging, giving me insight into basic technical troubleshooting.',
      icon: Monitor,
      color: 'from-violet-500 to-purple-600',
    },
    {
      week: 11,
      title: 'Manuscript Completion and Network Fixes',
      description: 'During the eleventh week, we were given time to finish our OJT manuscript. We also assisted in fixing WiFi problems again, which reinforced my understanding of basic network issues in an office environment.',
      icon: Trophy,
      color: 'from-fuchsia-500 to-pink-600',
    },
    {
      week: 12,
      title: 'Final Week and Departure Preparation',
      description: 'In the last week of duty, I completed final paperwork and transferred document contents from paper to computerized files. We prepared for our departure, marking the end of my OJT journey with valuable experience and learning.',
      icon: CheckCircle,
      color: 'from-lime-500 to-green-600',
    },
  ]

  return (
    <section id="timeline" className="py-20 px-4 bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            Key
            <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Milestones
            </span>
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Major moments that defined the journey through 12 weeks
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent -translate-x-1/2"></div>

          <div className="space-y-12">
            {milestones.map((milestone, i) => {
              const Icon = milestone.icon
              return (
                <div
                  key={i}
                  className={`flex flex-col md:flex-row gap-8 items-start md:items-center ${
                    i % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''
                  }`}
                >
                  <div className="flex-1 md:w-1/2">
                    <div className="bg-white rounded-2xl p-8 border border-border hover:shadow-xl transition-all transform hover:-translate-y-1">
                      <div className="flex items-start gap-4 md:flex-col md:items-end md:text-left">
                        <div className={`bg-gradient-to-r ${milestone.color} p-3 rounded-xl`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className={`text-sm font-bold mb-2 bg-gradient-to-r ${milestone.color} bg-clip-text text-transparent`}>
                            WEEK {milestone.week}
                          </div>
                          <h3 className="text-2xl font-bold text-foreground mb-2">
                            {milestone.title}
                          </h3>
                          <p className="text-foreground/60 leading-relaxed">
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:flex w-12 h-12 rounded-full border-4 border-background shadow-lg relative z-10">
                    <div
                      className={`absolute inset-1 rounded-full bg-gradient-to-r ${milestone.color}`}
                    ></div>
                  </div>

                  <div className="hidden md:block flex-1 md:w-1/2"></div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}