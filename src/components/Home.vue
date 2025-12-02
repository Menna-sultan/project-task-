<template>
  <div>
    <section id="home"
      class="relative min-h-[600px] lg:min-h-[700px] flex items-center bg-cover bg-center"
      :style="{ backgroundImage: `url(${heroImage})` }"
    >
      <div class="absolute inset-0 bg-background/10"></div>

      <div class="container mx-auto px-4 lg:px-8 relative z-10">
        <div class="flex justify-end">
          <div class="bg-[#FFF5E6] p-8 lg:p-12 rounded-lg max-w-xl animate-fade-in">
            <p class="text-[#333333] font-semibold mb-2">New Arrival</p>

            <h1 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#D38C12] mb-6 leading-tight">
              Discover Our New Collection
            </h1>

            <p class="text-[#333333] mb-8 text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
              luctus nec ullamcorper mattis.
            </p>

            <button
              class="bg-[#D38C12] hover:bg-[#D38C12]/90 text-[#e7e6e3] font-semibold px-18 py-6 text-lg rounded-lg cursor-pointer"
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>
    </section>

    <BrowseRange />
    <Products />
    <Inspiration />
    <ShareGallery />
    <ContactUs />
  </div>
</template>

<script setup>
import heroImage from "@/assets/scandinavian-interior-mockup-wall-decal-background 1.png";
import BrowseRange from "@/components/BrowseRange.vue";
import ProductCard from "@/components/ProductCard.vue"; 
import Products from  "@/components/Products.vue";
import Inspiration from "@/components/inspiration.vue";
import ContactUs from "@/components/ContactUs.vue";
import ShareGallery from "@/components/ShareGallery.vue";
</script>

