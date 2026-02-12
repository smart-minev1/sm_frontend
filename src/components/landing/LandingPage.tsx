import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Shield,
  Activity,
  MapPin,
  Users,
  TrendingUp,
  FileText,
  Eye,
  CheckCircle,
  ArrowRight,
  Zap,
  Lock,
  BarChart3,
  ChevronDown,
  Cpu,
  Globe,
  Bell,
  Smartphone,
  Layers,
  Search
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const innovations = [
    {
      icon: Cpu,
      title: 'Edge AI Integration',
      description: 'Real-time processing of sensor data at the mine site for millisecond latency in emergency detection.'
    },
    {
      icon: Globe,
      title: 'Satellite Telemetry',
      description: 'Uninterrupted connectivity for remote mine sites using low-earth orbit satellite networks.'
    },
    {
      icon: Layers,
      title: 'Predictive Modeling',
      description: 'Advanced geological and structural analysis to predict potential collapses before they occur.'
    }
  ];

  const features = [
    {
      icon: Activity,
      title: 'Real-Time Monitoring',
      description: 'Live sensor data tracking for gas, vibration, temperature, and humidity levels across all mine locations.'
    },
    {
      icon: MapPin,
      title: 'Interactive Mine Maps',
      description: 'Visualize all mine locations across Rwanda with real-time status updates and risk assessments.'
    },
    {
      icon: Users,
      title: 'Worker Tracking',
      description: 'Monitor worker locations, safety status, and emergency alerts in real-time.'
    },
    {
      icon: TrendingUp,
      title: 'AI Risk Predictions',
      description: 'Advanced AI algorithms predict potential safety risks before they become critical.'
    },
    {
      icon: FileText,
      title: 'Comprehensive Reporting',
      description: 'Create, submit, and track safety reports with built-in approval workflows.'
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Instant notifications for critical events, sensor anomalies, and safety violations.'
    }
  ];

  const roles = [
    {
      icon: Shield,
      title: 'Site Manager',
      description: 'Monitor your assigned mine, create reports, and manage on-site workers in real-time.',
      features: ['Daily Safety Checks', 'Local Alert Management', 'Worker Attendance']
    },
    {
      icon: BarChart3,
      title: 'Managing Director',
      description: 'Oversee all company mines, approve major reports, and track high-level performance metrics.',
      features: ['Multi-mine Overview', 'Compliance Dashboards', 'Resource Allocation']
    },
    {
      icon: Eye,
      title: 'RMB Inspector',
      description: 'Access all registered mines across Rwanda, submit compliance feedback, and audit safety records.',
      features: ['National Safety Map', 'Incident Investigation', 'Digital Inspections']
    }
  ];

  const faqs = [
    {
      question: 'How does the real-time monitoring work?',
      answer: 'Our system uses a network of IoT sensors deployed throughout the mine. These sensors communicate via a secure mesh network, sending data to our cloud servers for processing and immediate display on your dashboard.'
    },
    {
      question: 'Is the data secure and compliant?',
      answer: 'Yes, we use enterprise-grade encryption for all data transmissions and storage. The system is designed to meet and exceed RMB regulatory standards for digital safety records.'
    },
    {
      question: 'Can the system work offline?',
      answer: 'The system includes a local edge gateway that continues to process alerts and store data even if internet connectivity is lost, syncing automatically once the connection is restored.'
    },
    {
      question: 'What is the setup time for a new mine?',
      answer: 'Typical deployment takes 1-2 weeks, including sensor installation, network configuration, and staff training on the mobile and web platforms.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-amber-200 bg-clip-text text-transparent">
                SmartMine Gold
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#innovations" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">Innovations</a>
              <a href="#how-it-works" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">How it Works</a>
              <a href="#roles" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">Roles</a>
              <a href="#faq" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">FAQ</a>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 bg-primary hover:bg-amber-400 text-black font-semibold rounded-lg transition-all transform hover:scale-105"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-6">
                <Zap className="w-3 h-3" />
                The Future of Mine Safety
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
                Precision <span className="text-primary italic">Monitoring</span> for Modern Mining
              </h1>
              <p className="text-lg md:text-xl text-white/60 mb-10 max-w-lg leading-relaxed">
                Empower your mining operations with the world's most advanced safety and compliance platform. Gold-standard data integrity and real-time insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/register"
                  className="w-full sm:w-auto px-8 py-4 bg-primary text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:bg-amber-400 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
                <button className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-primary/50 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all">
                  Watch Preview
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1766288175479-139d376d30e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnb2xkJTIwbWluZSUyMGRhc2hib2FyZCUyMGx1eHVyeSUyMHRlY2h8ZW58MXx8fHwxNzcwODg0MDgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  className="rounded-xl w-full object-cover aspect-[4/3]"
                  alt="Platform Preview"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              </div>
              
              {/* Floating Stat Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 z-20 bg-black/90 border border-primary/30 p-4 rounded-xl shadow-xl backdrop-blur-xl hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">99.9%</div>
                    <div className="text-xs text-white/50">Safety Compliance</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Innovations Section */}
      <section id="innovations" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp} className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Pioneering Safety <span className="text-primary">Innovations</span></h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              We leverage cutting-edge technology to solve the most critical challenges in the mining industry.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {innovations.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/30 transition-all group text-left"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/50 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Integrated Ecosystem</h2>
              <div className="space-y-8">
                {[
                  { title: 'Deploy Sensors', desc: 'Plug-and-play smart sensors installed at critical points.', icon: Cpu },
                  { title: 'Data Synthesis', desc: 'Information is processed via our proprietary AI engine.', icon: Activity },
                  { title: 'Actionable Insights', desc: 'Managers receive instant alerts and detailed reports.', icon: Bell },
                  { title: 'Mobile Connectivity', desc: 'Native apps for field workers to stay connected.', icon: Smartphone }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                        {step.title}
                      </h4>
                      <p className="text-white/50">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-white/10 flex items-center justify-center overflow-hidden">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1760978632119-5069b6c9fb68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbmclMjBzZW5zb3IlMjBhdXRvbWF0aW9uJTIwZ29sZCUyMHRlY2h8ZW58MXx8fHwxNzcwODg0MDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  className="w-full h-full object-cover opacity-60"
                  alt="Sensor Technology"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-8 bg-black/60 backdrop-blur-md rounded-2xl border border-primary/20 max-w-xs text-center">
                    <Search className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Automated Discovery</h3>
                    <p className="text-sm text-white/70">Sensors automatically identify risk patterns using deep learning.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Tailored <span className="text-primary">Experiences</span></h2>
            <p className="text-white/60">One platform, dedicated perspectives for every critical stakeholder.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role, i) => (
              <div key={i} className="p-8 rounded-2xl bg-black border border-white/10 flex flex-col h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <role.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{role.title}</h3>
                <p className="text-white/50 mb-8 leading-relaxed flex-grow">{role.description}</p>
                <div className="space-y-3 mb-8">
                  {role.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-white/70">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Link to="/register" className="w-full py-3 border border-primary text-primary hover:bg-primary hover:text-black font-bold rounded-lg text-center transition-all">
                  Explore Role
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Preview Section */}
      <section className="py-24 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-primary/20 via-transparent to-primary/20 border border-white/10 p-8 md:p-16 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 italic">The Gold Standard Dashboard</h2>
                <p className="text-lg text-white/70 mb-8">
                  Designed for clarity under pressure. Our interface minimizes cognitive load while maximizing data awareness.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">0.5s</div>
                    <div className="text-sm text-white/50">Alert Latency</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">100%</div>
                    <div className="text-sm text-white/50">Audit Accuracy</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="rounded-xl border border-white/10 overflow-hidden shadow-2xl rotate-2">
                   <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1586842855916-86c7d1f32057?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbmclMjB0ZWNobm9sb2d5JTIwZnV0dXJpc3RpYyUyMGdvbGQlMjBsdXh1cnl8ZW58MXx8fHwxNzcwODg0MDg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Analytics"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Common Questions</h2>
            <p className="text-white/60">Everything you need to know about the SmartMine platform.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-bold text-lg">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-primary transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === i && (
                  <div className="p-6 pt-0 text-white/60 border-t border-white/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2rem] bg-primary overflow-hidden p-12 md:p-24 text-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-black mb-8">
                Ready to Secure Your Assets?
              </h2>
              <p className="text-black/70 text-lg md:text-xl max-w-2xl mx-auto mb-12">
                Join the elite group of mining companies leading the industry in safety innovation and compliance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link
                  to="/register"
                  className="w-full sm:w-auto px-12 py-5 bg-black text-primary font-bold rounded-xl text-xl shadow-2xl hover:scale-105 transition-all"
                >
                  Start Now
                </Link>
                <Link
                  to="/login"
                  className="w-full sm:w-auto px-12 py-5 border-2 border-black/20 text-black font-bold rounded-xl text-xl hover:bg-black/5 transition-all"
                >
                  System Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold tracking-tight text-primary">SmartMine</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                The global leader in mining safety technology and real-time monitoring solutions. Protecting lives through precision engineering.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li><a href="#" className="hover:text-primary transition-colors">Platform</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Hardware</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">AI Engine</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Mobile App</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Partners</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/30 text-xs font-medium">
              © 2026 SmartMine International. All rights reserved.
            </div>
            <div className="flex gap-8">
              <span className="text-white/30 text-xs">Based in Kigali, Rwanda</span>
              <span className="text-white/30 text-xs uppercase tracking-widest">Luxury Edition</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}