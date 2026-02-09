import { Layout } from "@/components/ui/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema, type InsertInquiry } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useClinicConfig } from "@/config/useClinicConfig";

export default function Contact() {
  const config = useClinicConfig();
  const { contact, hours } = config;
  
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      lines: [contact.address.street, `${contact.address.city}, ${contact.address.state} ${contact.address.zip}`]
    },
    {
      icon: Phone,
      title: "Call Us",
      lines: [contact.phone, "Available 24/7 for emergencies"]
    },
    {
      icon: Mail,
      title: "Email Us",
      lines: [contact.email]
    },
    {
      icon: Clock,
      title: "Opening Hours",
      lines: [hours.weekdays, hours.saturday]
    }
  ];

  const mutation = useCreateInquiry();
  
  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertInquiry) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <Layout>
      <section className="bg-gradient-to-br from-sky-400 via-sky-500 to-blue-500 pt-16 pb-20 lg:pt-20 lg:pb-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white rounded-full blur-[120px]" />
          <div className="absolute left-0 bottom-0 w-64 h-64 bg-cyan-200 rounded-full blur-[100px]" />
        </div>
        
        <div className="container px-5 sm:px-8 relative z-10">
          <motion.div 
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-white drop-shadow-sm">Get in Touch</h1>
            <p className="text-lg sm:text-xl text-white/90">
              We'd love to hear from you. Schedule your visit today.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container px-5 sm:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <motion.div 
              className="lg:col-span-2 space-y-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-8">Clinic Information</h2>
                <div className="space-y-6">
                  {contactInfo.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        {item.lines.map((line, i) => (
                          <p key={i} className="text-muted-foreground text-sm">{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Card className="p-6 bg-primary/5 border-primary/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Emergency Care</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      If you have a dental emergency, please call us immediately. 
                      We reserve spots daily for urgent cases.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div 
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="p-6 sm:p-8 lg:p-10 shadow-xl border-border/50">
                <h2 className="text-2xl lg:text-3xl font-bold mb-2">Send us a Message</h2>
                <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you shortly.</p>
                
                {mutation.isSuccess ? (
                  <motion.div 
                    className="text-center py-12"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-6">Thank you for reaching out. We'll be in touch soon.</p>
                    <Button 
                      variant="outline" 
                      onClick={() => mutation.reset()}
                      className="rounded-full"
                      data-testid="button-send-another"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Full Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Your Name" 
                                  className="h-12 rounded-xl bg-background" 
                                  data-testid="input-name"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Email Address</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="+91 9876543210" 
                                  className="h-12 rounded-xl bg-background" 
                                  data-testid="input-email"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium">Message</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="How can we help you? Tell us about your dental needs..." 
                                className="min-h-[160px] resize-none rounded-xl bg-background" 
                                data-testid="input-message"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        size="lg"
                        className="w-full h-14 rounded-xl text-base font-semibold shadow-lg shadow-primary/20 btn-hover"
                        disabled={mutation.isPending}
                        data-testid="button-submit-message"
                      >
                        {mutation.isPending ? (
                          <>
                            <span className="animate-pulse">Sending...</span>
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 w-5 h-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                )}
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
