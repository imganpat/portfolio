"use client";

import { useState } from "react";
import {
  Mail,
  Send,
  MessageSquare,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import emailjs from "emailjs-com";

const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    emailjs.send(serviceId, templateId, formData, publicKey).then(
      () => setStatus("Message sent successfully!"),
      (error) => setStatus("Failed to send message. Try again later.")
    );

    alert("Message services are temporarly disabled. You can mail me directly");
  };

  return (
    <section id="contact" className="py-20 relative flex justify-center">
      {/* Decorative elements */}
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-radial from-green-500/15 to-transparent rounded-full blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute top-40 right-10 w-32 h-32 bg-gradient-radial from-green-400/10 to-transparent rounded-full blur-2xl -z-10 animate-pulse-slow animation-delay-2000" />

      <div className="w-full max-w-5xl">
        <h2 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
          Contact Me
        </h2>
        <p className="text-zinc-400 mb-12 max-w-2xl">
          Have a project in mind or want to discuss opportunities? Feel free to
          reach out!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="bg-gradient-to-br from-zinc-900/80 to-zinc-800/30 backdrop-blur-sm border-zinc-800">
              <CardHeader>
                <CardTitle className="text-zinc-100">
                  Send Me a Message
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Fill out the form below and I'll get back to you as soon as
                  possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm text-zinc-400">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="bg-zinc-800/50 border-zinc-700 focus:border-green-500 text-zinc-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm text-zinc-400">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="bg-zinc-800/50 border-zinc-700 focus:border-green-500 text-zinc-100"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm text-zinc-400">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Inquiry"
                      required
                      className="bg-zinc-800/50 border-zinc-700 focus:border-green-500 text-zinc-100"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm text-zinc-400">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or inquiry..."
                      required
                      className="min-h-[150px] bg-zinc-800/50 border-zinc-700 focus:border-green-500 text-zinc-100"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white border-0"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="bg-gradient-to-br from-zinc-900/80 to-zinc-800/30 backdrop-blur-sm border-zinc-800 h-full">
              <CardHeader>
                <CardTitle className="text-zinc-100">Get in Touch</CardTitle>
                <CardDescription className="text-zinc-400">
                  Connect with me through these channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start">
                  <div className="p-2 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900">
                    <Mail className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="ml-3">
                    <h4 className="text-zinc-200 font-medium">Email</h4>
                    <p className="text-zinc-400">ganpat@example.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-2 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900">
                    <MessageSquare className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="ml-3">
                    <h4 className="text-zinc-200 font-medium">Discord</h4>
                    <p className="text-zinc-400">ganpat_dev</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800">
                  <h4 className="text-zinc-200 font-medium mb-4">
                    Social Profiles
                  </h4>
                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full border-zinc-700 text-zinc-400 hover:text-green-500 hover:border-green-500 bg-transparent hover:bg-zinc-800"
                    >
                      <Github className="h-5 w-5" />
                      <span className="sr-only">GitHub</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full border-zinc-700 text-zinc-400 hover:text-green-500 hover:border-green-500 bg-transparent hover:bg-zinc-800"
                    >
                      <Linkedin className="h-5 w-5" />
                      <span className="sr-only">LinkedIn</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full border-zinc-700 text-zinc-400 hover:text-green-500 hover:border-green-500 bg-transparent hover:bg-zinc-800"
                    >
                      <Twitter className="h-5 w-5" />
                      <span className="sr-only">Twitter</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
