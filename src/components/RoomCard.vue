<template>
  <div
    class="relative flex-shrink-0 w-[360px] h-[560px] rounded-lg overflow-hidden shadow-card transition-all duration-500"
    :class="isActive ? 'scale-100 opacity-100 ' : 'scale-95 opacity-70'"
  >
    <!-- Image -->
    <img
      :src="image"
      :alt="title"
      class="w-full h-full object-cover"
    />

    <!-- Info overlay -->
    <div class="absolute bottom-0 left-0 right-0 bg-white/72 backdrop-blur-sm p-6">
      <div class="flex items-center gap-3 mb-2">
        <span class="text-muted-foreground font-sans text-sm">{{ number }}</span>

        <span class="w-8 h-4 border-t mt-5 border-gray-800"></span>
             
        <span class="text-muted-foreground font-sans text-sm">{{ category }}</span>
      </div>

      <div class="flex items-center justify-between">
        <h3 class="font-serif text-2xl text-foreground">{{ title }}</h3>

        <button
          class="w-12 h-12 bg-primary flex items-center justify-center 
          text-primary-foreground hover:bg-gold-dark transition-colors"
        >
          <ArrowRight class="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowRight } from "lucide-vue-next";

defineProps({
  image: String,
  number: String,
  category: String,
  title: String,
  isActive: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped></style>
