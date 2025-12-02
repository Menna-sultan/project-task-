<template>
  <div class="group relative cursor-pointer animate-fade-in bg-[#F4F5F7]">
    <!-- Image & Badge -->
    <div class="relative overflow-hidden rounded-lg bg-muted ">
      <img
        :src="image"
        :alt="name"
        class="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
      />

      <!-- Badge -->
      <div v-if="badge === 'New'" class="absolute top-4 left-4 bg-[#2EC1AC] text-primary-foreground px-2 py-1 text-xs font-semibold rounded-full">
        New
      </div>
      <div v-else-if="discount" class="absolute top-4 left-4 bg-[#E97171] text-primary-foreground px-2 py-1 text-xs font-semibold rounded-full">
        {{ discount }}
      </div>

      <!-- Hover Overlay -->
      <div
        class="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4"
      >
        <button
          class="bg-[#e7e6e3] text-[#111010] px-8 py-3 font-semibold hover:bg-[#D38C12] hover:text-[#e7e6e3] transition-colors cursor-pointer"
        >
          Add to cart
        </button>

        <div class="flex gap-4 text-background">
          <button class="flex items-center gap-2  text-[#e7e6e3] hover:text-[#D38C12] transition-colors">
            <Share2 :size="16" />
            <span class="text-sm font-semibold">Share</span>
          </button>
          <button class="flex items-center gap-2  text-[#e7e6e3] hover:text-[#D38C12] transition-colors">
            <ArrowLeftRight :size="16" />
            <span class="text-sm font-semibold">Compare</span>
          </button>
          <button class="flex items-center gap-2  text-[#e7e6e3] hover:text-[#D38C12] transition-colors">
            <Heart :size="16" />
            <span class="text-sm font-semibold">Like</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Product Info -->
    <div class="mt-2 p-4">
      <h3 class="  font-semibold text-xl text-foreground mb-1">{{ name }}</h3>
      <p class="text-muted-foreground text-sm mb-3">{{ description }}</p>
      <div class="flex items-center gap-3">
        <span class="font-semibold text-lg text-foreground">{{ price }}</span>
        <span v-if="originalPrice" class="text-muted-foreground line-through text-sm">{{ originalPrice }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>

import { Heart, Share2, ArrowLeftRight } from "lucide-vue-next";

// Props
defineProps({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: String, required: true },
  originalPrice: { type: String, default: null },
  image: { type: String, required: true },
  badge: { type: String, default: null }, // "Sale" | "New"
  discount: { type: String, default: null },
});
</script>

<style scoped></style>
