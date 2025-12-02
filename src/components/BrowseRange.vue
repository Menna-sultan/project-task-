<template>
  <section class="py-16 lg:py-24">
    <div class="container mx-auto px-4 lg:px-8">
      
      <!-- Section Title -->
      <div class="text-center mb-12">
        <h2 class="text-3xl lg:text-4xl font-bold text-foreground mb-4">
          Browse The Range
        </h2>
        <p class="text-muted-foreground">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <!-- Categories Grid -->
      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="(category, index) in categories"
          :key="category.name"
          class="group cursor-pointer animate-fade-in"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="relative overflow-hidden rounded-lg mb-4">
            <img
              :src="category.image"
              :alt="category.name"
              class="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 class="text-xl font-semibold text-center text-foreground">
            {{ category.name }}
          </h3>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import diningImage from "@/assets/dining-room.jpg";
import livingImage from "@/assets/living-room.jpg";
import bedroomImage from "@/assets/bedroom.jpg";

const categories = [
  { name: "Dining", image: diningImage },
  { name: "Living", image: livingImage },
  { name: "Bedroom", image: bedroomImage },
];
</script>

<style scoped></style>
