<template>
  <section id="products" class="py-16 lg:py-24 bg-background">
    <div class="container mx-auto px-4 lg:px-8">
      
      <!-- Section Title -->
      <h2 class="text-3xl lg:text-4xl font-bold text-center text-foreground mb-12">
        Our Products
      </h2>

      <!-- Products Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <ProductCard
          v-for="(product, index) in products"
          :key="index"
          v-bind="product"
        />
      </div>

      <!-- Show More Button -->
      <div class="text-center">
        <Button
          variant="outline"
          size="lg"
          class="border border-[#D38C12] text-[#D38C12] hover:bg-[#D38C12]/90 hover:text-[#e7e6e3] px-12 p-2 cursor-pointer"
        >
          Show More
        </Button>
      </div>

    </div>
  </section>
</template>

<script setup>
import ProductCard from "./ProductCard.vue";
// import { Button } from "@/components/ui/button";

const products = [
  {
    name: "Syltherine",
    description: "Stylish cafe chair",
    price: "Rp 2.500.000",
    originalPrice: "Rp 3.500.000",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    badge: "Sale",
    discount: "30%"
  },
  {
    name: "Leviosa",
    description: "Stylish cafe chair",
    price: "Rp 2.500.000",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
  },
  {
    name: "Lolito",
    description: "Luxury big sofa",
    price: "Rp 7.000.000",
    originalPrice: "Rp 14.000.000",
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80",
    badge: "Sale",
    discount: "50%"
  },
  {
    name: "Respiro",
    description: "Outdoor bar table and stool",
    price: "Rp 500.000",
    image: "./images/Rectangle 45.png",
    badge: "New",
  },
  {
    name: "Grifo",
    description: "Night lamp",
    price: "Rp 1.500.000",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
  },
  {
    name: "Muggo",
    description: "Small mug",
    price: "Rp 150.000",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    badge: "New",
  },
  {
    name: "Pingky",
    description: "Cute bed set",
    price: "Rp 7.000.000",
    originalPrice: "Rp 14.000.000",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    badge: "Sale",
    discount: "50%"
  },
  {
    name: "Potty",
    description: "Minimalist flower pot",
    price: "Rp 500.000",
    image: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=800&q=80",
    badge: "New",
  },
];
</script>

<style scoped></style>
