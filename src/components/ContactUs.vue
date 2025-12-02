<template>
 <section id="contact" class="py-24 lg:py-32 bg-gray-50 min-h-screen flex items-center justify-center">
  <div class="container px-4 lg:px-8 max-w-6xl">
    <div class="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
      <span class="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
        Contact Us
      </span>
      <h2 class="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6">
        Let's Start a Conversation
      </h2>
      <p class="text-lg text-muted-foreground">
        Ready to transform your business? Get in touch with our team 
        and let's discuss how we can help you achieve your goals.
      </p>
    </div>


       <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

        <!-- Contact Form -->
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label for="name" class="block text-sm font-medium text-foreground mb-2">
              Full Name
            </label>
            <Input
              id="name"
              type="text"
              placeholder="Menna Ahmed"
              v-model="formData.name"
              required
             class="h-12 w-full border-2 border-gray-300 rounded-lg px-4
         focus:outline-none focus:border-[#D38C12] focus:ring-2 focus:ring-[#D38C12]/20"
            />
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-foreground mb-2">
              Email Address
            </label>
            <Input
              id="email"
              type="email"
              placeholder="menna84@example.com"
              v-model="formData.email"
              required
                            class="h-12 w-full border-2 border-gray-300 rounded-lg px-4
         focus:outline-none focus:border-[#D38C12] focus:ring-2 focus:ring-[#D38C12]/20"
            />
          </div>

          <div>
            <label for="message" class="block text-sm font-medium text-foreground mb-2">
              Message
            </label>
            <Textarea
              id="message"
              placeholder="Tell us about your project..."
              v-model="formData.message"
              required
              rows="6"
              class=" w-full border-2 border-gray-300 rounded-lg px-4
         focus:outline-none focus:border-[#D38C12] focus:ring-2 focus:ring-[#D38C12]/20"
            />
          </div>


               <Button
  type="submit"
  size="lg"
  class="w-full bg-[#D38C12] hover:bg-[#D38C12]/90 text-[#e7e6e3] font-semibold py-2 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
  :disabled="isSubmitting"
>
  <Send class="w-5 h-5" />
  Send Message
</Button>

         
        </form>

        <!-- Contact Info & Map -->
        <div class="space-y-8">
          <!-- Contact Cards -->
          <div class="space-y-4">
            <a
              v-for="info in contactInfo"
              :key="info.label"
              :href="info.href"
              class="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300 group-hover:scale-110"
            >
              <div class="w-12 h-12 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                <component :is="info.icon" class="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <div class="text-sm text-muted-foreground">{{ info.label }}</div>
                <div class="font-medium text-foreground">{{ info.value }}</div>
              </div>
            </a>
          </div>

          <!-- Map Placeholder -->
          <div class="rounded-2xl overflow-hidden border border-border shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.507640!3d37.757815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1635000000000!5m2!1sen!2sus"
              width="100%"
              height="300"
              style="border:0;"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Office Location"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';

import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-vue-next';
// import { useToast } from '@/hooks/use-toast';

// Contact info
const contactInfo = [
  { icon: Mail, label: 'Email', value: 'contact@Furniro.com', href: 'mailto:contact@Furnirocom' },
  { icon: Phone, label: 'Phone', value: '+20 119 777 885', href: 'tel:+15551234567' },
  { icon: MapPin, label: 'Address', value: '123  St, Egypt, Giza 94105', href: '#' },
];

// Reactive state
const isSubmitting = ref(false);
const formData = reactive({
  name: '',
  email: '',
  message: '',
});

// const { toast } = useToast();

// Form submission
const handleSubmit = async () => {
  isSubmitting.value = true;
  await new Promise((resolve) => setTimeout(resolve, 1500));

  toast({
    title: 'Message sent!',
    description: "We'll get back to you as soon as possible.",
  });

  formData.name = '';
  formData.email = '';
  formData.message = '';
  isSubmitting.value = false;
};
</script>

<style scoped></style>
