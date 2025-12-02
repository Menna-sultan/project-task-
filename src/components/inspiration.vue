<template>
  <section class="py-16 lg:py-24 bg-[#FFF5E6]">
    <div class="container mx-auto px-4 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        
        <!-- النص + زر -->
        <div class="animate-fade-in">
          <h2 class="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            50+ Beautiful rooms inspiration
          </h2>
          <p class="text-muted-foreground mb-8 text-lg">
            Our designer already made a lot of beautiful prototype of rooms that inspire you
          </p>
          <Button class="bg-[#D38C12] hover:bg-[#D38C12]/90 text-[#e7e6e3] font-semibold px-8 p-3 cursor-pointer">
            Explore More
          </Button>
        </div>

        <!-- الصور + slider -->
<div class="relative">
    <!-- Carousel container -->
    <div class="flex gap-6 overflow-hidden">
      <div
        v-for="(room, index) in rooms"
        :key="room.number"
        class="transition-all duration-500 ease-out"
        :style="{
          transform: `translateX(${-activeIndex * (360 + 24)}px)`,
          opacity: ((index - activeIndex + rooms.length) % rooms.length) < 3 ? 1 : 0,
        }"
      >
        <RoomCard
          v-bind="room"
          :isActive="index === activeIndex"
        />
      </div>
    </div>

    <!-- Navigation arrow -->
<button
  @click="handleNext"
  class="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-elevated flex items-center justify-center hover:bg-muted transition-colors z-10"
  aria-label="Next room"
>
  <i class="fas fa-chevron-right text-[#D38C12] text-2xl"></i>
</button>


    <!-- Dots navigation -->
    <div class="flex justify-end mt-4 space-x-2 mr-28">
      <button
        v-for="(room, index) in rooms"
        :key="'dot-' + index"
        @click="activeIndex = index"
        :class="[
          'w-3 h-3 rounded-full transition-all duration-300',
          index === activeIndex
            ? 'bg-[#D38C12] ring-2 ring-[#D38C12]/30 ring-offset-2'
            : 'bg-[#D8D8D8]'
        ]"
        :aria-label="`Go to room ${index + 1}`"
      ></button>
    </div>
  </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

import RoomCard from "./RoomCard.vue";
import roomBedroom from "@/assets/room-bedroom.jpg";
import roomDining from "@/assets/room-dining.jpg";
import roomLiving from "@/assets/room-living.jpg";
import roomKitchen from "@/assets/room-kitchen.jpg";

const rooms = [
  {
    image: roomBedroom,
    number: "01",
    category: "Bed Room",
    title: "Inner Peace",
  },
  {
    image: roomDining,
    number: "02",
    category: "Dining Room",
    title: "Nordic Haven",
  },
  {
    image: roomLiving,
    number: "03",
    category: "Living Room",
    title: "Warm Serenity",
  },
  {
    image: roomKitchen,
    number: "04",
    category: "Kitchen",
    title: "Modern Bliss",
  },
];

const activeIndex = ref(0);

const handleNext = () => {
  activeIndex.value = (activeIndex.value + 1) % rooms.length;
};
</script>
