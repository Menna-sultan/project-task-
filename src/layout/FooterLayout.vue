<template>
  <footer class="bg-[#f5f1ec] border-t border-gray-200 pt-12 pb-8">
    <div class="container mx-auto px-4 lg:px-8">
      <!-- Main grid -->
      <div class="grid md:grid-cols-4 gap-8 mb-8">
        <!-- Logo & Address -->
        <div>
          <h3 class="font-bold text-xl mb-4 flex items-center gap-2">
              <img src="/Meubel House_Logos-05.png" alt="Furniro Logo" class="w-8 h-8"/>
            Funiro</h3>
          <address class="not-italic text-muted-foreground text-sm leading-relaxed">
            400 University Drive Suite 200 Coral<br />
            Gables,<br />
            FL 33134 USA
          </address>
        </div>

        <!-- Links -->
        <div>
          <h4 class="font-medium text-muted-foreground mb-4">Links</h4>
          <ul class="space-y-3">
            <li><RouterLink to="/" class="text-foreground hover:text-primary transition-colors">Home</RouterLink></li>
            <li><RouterLink to="/" class="text-foreground hover:text-primary transition-colors">Shop</RouterLink></li>
            <li><RouterLink to="/" class="text-foreground hover:text-primary transition-colors">About</RouterLink></li>
            <li><RouterLink to="/" class="text-foreground hover:text-primary transition-colors">Contact</RouterLink></li>
          </ul>
        </div>

        <!-- Help -->
        <div>
          <h4 class="font-medium text-muted-foreground mb-4">Help</h4>
          <ul class="space-y-3">
            <li><RouterLink to="/" class="text-foreground hover:text-primary transition-colors">Payment Options</RouterLink></li>
            <li><RouterLink to="/" class="text-foreground hover:text-primary transition-colors">Returns</RouterLink></li>
            <li><RouterLink to="/" class="text-foreground hover:text-primary transition-colors">Privacy Policies</RouterLink></li>
          </ul>
        </div>

        <!-- Social Links -->
        <div>
          <h4 class="font-medium text-muted-foreground mb-4 ml-2">Follow Us</h4>
          <div class="flex gap-4">
            <a href="#" class="text-foreground hover:text-primary transition-colors">
              <Facebook :size="20" />
            </a>
            <a href="#" class="text-foreground hover:text-primary transition-colors">
              <Twitter :size="20" />
            </a>
            <a href="#" class="text-foreground hover:text-primary transition-colors">
              <Instagram :size="20" />
            </a>
            <a href="#" class="text-foreground hover:text-primary transition-colors">
              <Linkedin :size="20" />
            </a>
          </div>
        </div>
      </div>

      <!-- Footer bottom -->
      <div class="border-t text-[#D9D9D9] pt-8">
        <p class="text-gray-800 text-sm">
          2023 Furino. All rights reserved
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-vue-next';
</script>

<style scoped></style>
