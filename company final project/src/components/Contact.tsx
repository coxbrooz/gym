import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link
    const subject = encodeURIComponent(formData.subject || "Contact from Website");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:info@im.co.ke?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    toast({
      title: "Message Prepared",
      description: "Your email client should open with the message ready to send.",
    });
    
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to start your investment journey? Contact us today for a consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center group hover:scale-105 transition-all duration-300">
                <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors duration-300">
                  <Mail className="h-6 w-6 text-blue-600 mr-4 group-hover:animate-bounce" />
                </div>
                <div className="ml-2">
                  <div className="font-semibold group-hover:text-blue-600 transition-colors duration-300">Email</div>
                  <a
                    href="mailto:info@im.co.ke"
                    className="inline-block text-gray-600 hover:text-blue-700 underline transition-all duration-300 font-medium hover:scale-105 active:scale-95 hover:font-bold"
                    title="Send us an email"
                  >
                    info@im.co.ke
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center group hover:scale-105 transition-all duration-300">
                <div className="bg-green-100 p-2 rounded-full group-hover:bg-green-200 transition-colors duration-300">
                  <Phone className="h-6 w-6 text-green-600 mr-4 group-hover:animate-pulse" />
                </div>
                <div className="ml-2">
                  <div className="font-semibold group-hover:text-green-600 transition-colors duration-300">Phone</div>
                  <a
                    href="tel:+254701108911"
                    className="inline-block text-gray-600 hover:text-green-700 underline transition-all duration-300 font-medium hover:scale-105 active:scale-95 hover:font-bold"
                    title="Call us"
                  >
                    +254 701108911
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center group hover:scale-105 transition-all duration-300">
                <div className="bg-purple-100 p-2 rounded-full group-hover:bg-purple-200 transition-colors duration-300">
                  <MapPin className="h-6 w-6 text-purple-600 mr-4 group-hover:animate-bounce" />
                </div>
                <div className="ml-2">
                  <div className="font-semibold group-hover:text-purple-600 transition-colors duration-300">Address</div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Hatheru+Road,+Lavington,+Nairobi,+Kenya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-gray-600 hover:text-purple-700 underline transition-all duration-300 font-medium hover:scale-105 active:scale-95 hover:font-bold"
                    title="View on Google Maps"
                  >
                    Hatheru Road, Lavington, Nairobi, Kenya
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-xl active:scale-95 relative overflow-hidden group"
                onClick={e => {
                  const button = e.currentTarget;
                  const circle = document.createElement("span");
                  const diameter = Math.max(button.clientWidth, button.clientHeight);
                  const radius = diameter / 2;
                  circle.style.width = circle.style.height = `${diameter}px`;
                  circle.style.left = `${e.nativeEvent.offsetX - radius}px`;
                  circle.style.top = `${e.nativeEvent.offsetY - radius}px`;
                  circle.className = "ripple";
                  const ripple = button.getElementsByClassName("ripple")[0];
                  if (ripple) {
                    ripple.remove();
                  }
                  button.appendChild(circle);
                }}
              >
                Send Message
              </button>
              <style>
                {`
                .ripple {
                  position: absolute;
                  border-radius: 50%;
                  background: rgba(255,255,255,0.5);
                  animation: ripple 0.6s linear;
                  pointer-events: none;
                  z-index: 10;
                }
                @keyframes ripple {
                  to {
                    transform: scale(4);
                    opacity: 0;
                  }
                }
                `}
              </style>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
