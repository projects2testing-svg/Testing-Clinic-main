import { Layout } from "@/components/ui/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Star, ShieldCheck, Clock, Award, Heart, Zap, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useClinicConfig } from "@/config/useClinicConfig";
import iconExpertTeam from "@assets/icon-expert-team.png";
import iconModernTech from "@assets/icon-modern-tech.png";
import iconBrighterSmile from "@assets/icon-brighter-smile.png";
import iconSmileFirst from "@assets/icon-smile-first.png";
import iconReadyBrighterSmile from "@assets/icon-ready-brighter-smile.png";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award, Zap, Clock, Heart, ShieldCheck
};

const featureImageMap: Record<string, string> = {
  "icon-expert-team.png": iconExpertTeam,
  "icon-modern-tech.png": iconModernTech,
  "icon-brighter-smile.png": iconBrighterSmile,
  "icon-smile-first.png": iconSmileFirst,
};

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const config = useClinicConfig();
  const { clinic, testimonials, features } = config;

  return (
    <Layout>
      <section className="relative overflow-hidden bg-background pt-8 pb-16 md:pt-16 md:pb-24 lg:pt-20 lg:pb-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
        </div>

        <div className="container px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div 
              className="flex-1 space-y-6 lg:space-y-8 z-10 text-center lg:text-left"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Accepting New Patients
                </span>
              </motion.div>

              <motion.h1 
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
              >
                {clinic.tagline.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="text-gradient">{clinic.tagline.split(" ").slice(-2).join(" ")}</span>
              </motion.h1>

              <motion.p 
                variants={fadeInUp}
                className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                {clinic.description}
              </motion.p>

              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
              >
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto rounded-full px-8 h-14 text-base font-semibold shadow-lg shadow-primary/20 btn-hover"
                    data-testid="button-book-appointment-hero"
                  >
                    Book Appointment
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full sm:w-auto rounded-full px-8 h-14 text-base font-semibold border-2 btn-hover"
                    data-testid="button-view-services"
                  >
                    View Services
                  </Button>
                </Link>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                className="flex items-center gap-6 pt-6 justify-center lg:justify-start"
              >
                <div className="flex -space-x-3">
                  {[1,2,3,4].map((i) => (
                    <div 
                      key={i} 
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-blue-400/20 border-2 border-background flex items-center justify-center"
                    >
                      <Users className="w-4 h-4 text-primary" />
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">{clinic.patientsServed} Patients</p>
                  <p className="text-sm text-muted-foreground">Trust us with their smiles</p>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="flex-1 relative w-full max-w-lg lg:max-w-none"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-blue-400/10 to-transparent rounded-3xl blur-2xl opacity-60" />
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop" 
                  alt="Modern Dental Clinic"
                  className="relative rounded-2xl lg:rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
                  loading="lazy"
                />
                
                <Card className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 z-20 p-4 lg:p-5 shadow-xl max-w-[200px] lg:max-w-xs border-0 bg-card">
                  <div className="flex items-center gap-3 lg:gap-4">
                    <div className="bg-yellow-100 dark:bg-yellow-900/30 p-2 lg:p-3 rounded-xl shrink-0">
                      <Star className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-600 dark:text-yellow-500 fill-current" />
                    </div>
                    <div>
                      <p className="font-bold text-base lg:text-lg" data-testid="text-rating">{clinic.satisfactionRate} Satisfaction</p>
                      <p className="text-xs lg:text-sm text-muted-foreground">Patient reviews</p>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container px-5 sm:px-8">
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-lg text-muted-foreground">Dedicated to providing the highest quality dental care using the latest technology.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, idx) => {
              const IconComponent = iconMap[feature.icon] || Award;
              const featureImageSrc = feature.image ? featureImageMap[feature.image] : null;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                  <Card className="p-6 lg:p-8 h-full card-hover border-border/50">
                    <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl flex items-center justify-center mb-5 lg:mb-6 overflow-hidden">
                      {featureImageSrc ? (
                        <img src={featureImageSrc} alt={feature.title} className="w-full h-full object-contain" />
                      ) : (
                        <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                          <IconComponent className="w-6 h-6 lg:w-7 lg:h-7 text-primary" />
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-foreground text-background relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute right-0 top-0 w-96 h-96 bg-primary rounded-full blur-[120px]" />
          <div className="absolute left-0 bottom-0 w-64 h-64 bg-blue-400 rounded-full blur-[100px]" />
        </div>
        
        <div className="container px-5 sm:px-8 relative z-10">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Patient Stories</h2>
              <p className="text-background/60 max-w-md text-lg">What our happy patients have to say about their experience.</p>
            </div>
            <Link href="/contact">
              <Button 
                variant="secondary" 
                className="rounded-full px-6 btn-hover"
                data-testid="button-read-reviews"
              >
                Read All Reviews
              </Button>
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-background/5 backdrop-blur-sm border border-background/10 p-6 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-background/80 mb-6 leading-relaxed">"{item.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-sm font-bold text-white">
                    {item.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-xs text-background/50">{item.treatment}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary/5">
        <div className="container px-5 sm:px-8">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center mb-6">
              <img src={iconReadyBrighterSmile} alt="Ready for a brighter smile" className="w-48 h-auto" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Ready for a brighter smile?</h2>
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Schedule your consultation today and take the first step towards perfect oral health.
            </p>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="h-14 px-10 rounded-full text-base font-semibold shadow-xl shadow-primary/20 btn-hover"
                data-testid="button-book-visit-cta"
              >
                Book Your Visit Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
