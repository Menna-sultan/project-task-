<template>
<header class="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
  <div class="flex items-center justify-between px-4 lg:px-8 h-20">

    <!-- Logo on the far left -->
    <RouterLink to="/" class="flex items-center gap-2 font-bold text-2xl">
      <img src="/Meubel House_Logos-05.png" alt="Furniro Logo" class="w-8 h-8" />
      Furniro
    </RouterLink>

    <!-- Nav centered -->
    <nav class="hidden md:flex items-center gap-16 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <RouterLink :to="{ path: '/', hash: '#home' }" class="font-semibold text-lg text-[#2f3030] hover:text-[#D38C12] transition-colors">Home</RouterLink>
      <RouterLink :to="{ path: '/', hash: '#products' }" class="font-semibold text-lg text-[#2f3030] hover:text-[#D38C12] transition-colors">Shop</RouterLink>
      <RouterLink to="/about" class="font-semibold text-lg text-[#2f3030] hover:text-[#D38C12] transition-colors">About</RouterLink>
      <RouterLink :to="{ path: '/', hash: '#contact' }" class="font-semibold text-lg text-[#2f3030] hover:text-[#D38C12] transition-colors">Contact</RouterLink>
    </nav>

    <!-- Right side: search + buttons -->
    <div class="flex items-center gap-4">
      <!-- Search Input -->
      <div class="relative w-55">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Search ..."
          class="w-full py-2 pl-4 pr-12 rounded-full shadow-md border border-gray-200
                 focus:outline-none focus:ring-2 focus:ring-[#D38C12]/20 text-sm"
        />
       
        <button
          @click="handleSearch"
          class="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center
                 w-8 h-8 rounded-full bg-[#D38C12] hover:bg-[#D38C12] transition"
        >
          <i class="bi bi-search text-sm text-amber-50"></i>
        </button>
      </div>

      <!-- Buttons -->
      <div class="flex items-center gap-4 ml-4" v-if="!isLoggedIn">
        <router-link
          to="/signup"
          class="bg-[#D38C12] rounded-[10px] px-4 py-1.5 border-2 border-[#D38C12] transition text-white text-xs hover:bg-[#b87a0f]"
        >
          Signup
        </router-link>

        <router-link
          to="/login"
          class="rounded-[10px] px-4 py-1.5 border-2 border-[#D38C12] transition text-[#D38C12] text-xs hover:bg-[#f5efef]"
        >
          Login
        </router-link>
      </div>

      <!-- Authenticated User Buttons -->
 <div class="flex items-center gap-4 ml-4" v-else>


  <router-link
    to="/favorites"
    class="w-10 h-10 flex items-center justify-center rounded-full transition text-[#D38C12] text-xs hover:bg-[#f5efef]"
    aria-label="Favorites"
  >
    <i class="fas fa-heart text-lg"></i>
  </router-link>
    <router-link
    to="/cart"
    class="w-10 h-10 flex items-center justify-center rounded-full transition text-[#D38C12] text-xs hover:bg-[#f5efef]"
    aria-label="Cart"
  >
    <i class="fas fa-shopping-cart text-lg"></i>
  </router-link>

    <router-link
    to="/profile"
    class="w-10 h-10 flex items-center justify-center rounded-full transition text-[#D38C12] text-xs hover:bg-[#f5efef]"
    aria-label="Profile"
  >
    <i class="fas fa-user text-lg"></i>
  </router-link>

</div>


    </div>

  </div>
</header>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { ref } from "vue";
import { useAuth } from "@/composables/useAuth";

const { isLoggedIn } = useAuth();

const searchQuery = ref("");
function handleSearch() {
  console.log("Searching for:", searchQuery.value);
}

function handleProfile() {
  console.log("Profile clicked");
  // TODO: Navigate to profile page
}

function handleCart() {
  console.log("Cart clicked");
  // TODO: Navigate to cart page
}

function handleFavorites() {
  console.log("Favorites clicked");
  // TODO: Navigate to favorites page
}
</script>
