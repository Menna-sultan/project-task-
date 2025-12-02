<template>
  <section class="py-16 lg:py-24">
    <!-- Title -->
    <div class="text-center mb-12 animate-fade-in">
      <p class="text-muted-foreground mb-2">Share your setup with</p>
      <h2 class="text-3xl lg:text-4xl font-bold text-foreground">#FuniroFurniture</h2>
    </div>

    <!-- Gallery -->
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 auto-rows-[200px] gap-4 px-4">
      <div
        v-for="(image, index) in galleryImages"
        :key="index"
        :class="[
          'relative overflow-hidden rounded-lg group cursor-pointer animate-fade-in',
          image.span
        ]"
        :style="{ animationDelay: `${index * 0.05}s` }"
      >
        <img
          :src="image.url"
          :alt="`Furniture setup ${index + 1}`"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div class="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const galleryImages = ref([
 { url: "./images/Rectangle 24.png", span: "row-span-2" },
  { url: "./images/Images-1.png", span: "" },
  { url: "./images/Rectangle 40.png", span: "row-span-2" },
  { url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80", span: "" },
  { url: "./images/image 3.png", span: "row-span-2" },
  { url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80", span: "" },
  { url: "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=400&q=80", span: "row-span-2" },
  { url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80", span: "" },
  { url: "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=400&q=80", span: "" },
]);
</script>
