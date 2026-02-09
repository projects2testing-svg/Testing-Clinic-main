import { Layout } from "@/components/ui/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Stethoscope, Sparkles, Wrench, Heart, Activity, ArrowRight, 
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useClinicConfig, type Service } from "@/config/useClinicConfig";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Sparkles,
  Activity,
  Wrench,
  Heart
};

function ServiceAccordion({ service, index }: { service: Service; index: number }) {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const IconComponent = iconMap[service.icon] || Stethoscope;

  const toggleItem = (itemIndex: number) => {
    setExpandedItem(expandedItem === itemIndex ? null : itemIndex);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <Card className="p-6 sm:p-8 lg:p-10 card-hover border-border/50 overflow-visible">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">
          <div className={`w-14 h-14 lg:w-16 lg:h-16 ${service.color} rounded-2xl flex items-center justify-center shrink-0`}>
            <IconComponent className="w-7 h-7 lg:w-8 lg:h-8 text-white" />
          </div>
          
          <div className="flex-1 w-full">
            <div className="mb-6">
              <h3 className="text-2xl lg:text-3xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{service.description}</p>
            </div>
            
            <div className="space-y-2">
              {service.items.map((item, itemIndex) => (
                <div 
                  key={itemIndex} 
                  className="border border-border/50 rounded-xl overflow-hidden bg-background/50"
                >
                  <button
                    onClick={() => toggleItem(itemIndex)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 transition-colors"
                    data-testid={`button-accordion-${service.title.toLowerCase().replace(/\s+/g, '-')}-${itemIndex}`}
                  >
                    <span className="font-medium text-foreground">{item.name}</span>
                    <motion.div
                      animate={{ rotate: expandedItem === itemIndex ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {expandedItem === itemIndex && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-0">
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function Services() {
  const config = useClinicConfig();
  const { services } = config;

  return (
    <Layout>
      <section className="bg-background pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="container px-5 sm:px-8">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive dental care solutions tailored to your unique needs, delivered with precision and care.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container px-5 sm:px-8">
          <div className="space-y-6 lg:space-y-8">
            {services.map((service, idx) => (
              <ServiceAccordion key={idx} service={service} index={idx} />
            ))}
          </div>

          <motion.div 
            className="text-center mt-12 lg:mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-muted-foreground mb-6 text-lg">Ready to get started with your treatment?</p>
            <Link href="/contact">
              <Button 
                size="lg" 
                className="rounded-full px-8 h-14 text-base font-semibold shadow-lg shadow-primary/20 btn-hover"
                data-testid="button-schedule-consultation"
              >
                Schedule a Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
