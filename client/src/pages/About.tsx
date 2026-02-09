import { Layout } from "@/components/ui/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Award, Users, Calendar, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useClinicConfig } from "@/config/useClinicConfig";
import logoImage from "@assets/logo.png";

const statIcons = [Calendar, Users, Award, Heart];

export default function About() {
  const config = useClinicConfig();
  const { clinic, team } = config;

  const stats = [
    { value: clinic.yearsExperience, label: "Years Experience", icon: Calendar },
    { value: clinic.patientsServed, label: "Happy Patients", icon: Users },
    { value: "50+", label: "Awards Won", icon: Award },
    { value: clinic.satisfactionRate, label: "Satisfaction Rate", icon: Heart },
  ];

  return (
    <Layout>
      <section className="bg-background pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="container px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-[1.1]">
                Dedicated to{" "}
                <span className="text-gradient">Excellence in Care</span>
              </h1>
              <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
                <p>
                  At {clinic.name} Clinic, we believe that a visit to the dentist should be a positive, 
                  comfortable experience. Founded in {clinic.foundedYear}, our clinic has grown from a small practice 
                  to a leading dental center in the region.
                </p>
                <p>
                  Our philosophy is simple: treat every patient like family. We take the time to listen 
                  to your concerns, explain your options, and create a personalized treatment plan 
                  that fits your lifestyle.
                </p>
                <p>
                  We are proud to use state-of-the-art technology, including 3D imaging and laser dentistry, 
                  to ensure the most precise and painless treatments possible.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="rounded-full px-8 h-14 text-base font-semibold shadow-lg shadow-primary/20 btn-hover"
                    data-testid="button-meet-team"
                  >
                    Book a Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-blue-400/10 to-transparent rounded-3xl blur-2xl opacity-60" />
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop" 
                alt="Our Team" 
                className="relative rounded-2xl lg:rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-card border-y border-border/50">
        <div className="container px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container px-5 sm:px-8">
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Meet Our Specialists</h2>
            <p className="text-lg text-muted-foreground">Our team of experienced professionals dedicated to your dental health.</p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {team.map((doctor, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <Card className="overflow-hidden card-hover border-border/50">
                  <div className="aspect-[4/5] overflow-hidden bg-gradient-to-br from-primary/10 to-blue-400/10 flex items-center justify-center">
                    {doctor.image ? (
                      <img 
                        src={doctor.image} 
                        alt={doctor.name} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-32 h-32 flex items-center justify-center p-4">
                        <img src={logoImage} alt={clinic.name} className="w-full h-full object-contain opacity-60" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">{doctor.name}</h3>
                    <p className="text-primary font-medium text-sm mb-3">{doctor.role}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{doctor.bio}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
