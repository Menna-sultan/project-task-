<template>
  <div class="min-h-screen flex">
    <!-- Left Section -->

<div
  class="hidden lg:flex lg:w-1/2 items-center justify-center p-12 relative"
>
  <!-- Background Image with overlay -->
  <div 
    class="absolute inset-0"
    :style="{ backgroundImage: `url(${loginBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
  >
    <!-- Dark Overlay for better text readability -->
    <div class="absolute inset-0 bg-black/40"></div>
  
   <!-- Optional gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
    
  
  </div>
  
  <!-- Content -->
  <div class="relative z-10 max-w-md">
        <h2 class="text-4xl font-bold text-white mb-6">Welcome Back to Furniro</h2>
        
        <p class="text-white text-lg">
          Discover the finest collection of furniture to make your house a home.
          Quality craftsmanship meets timeless design.
        </p>
      </div>
    </div>

    <!-- Right Section -->
    <div class="flex-1 flex items-center justify-center p-8">
      <div class="w-full max-w-md space-y-8">
        <div class="text-center">
          <RouterLink to="/" class="inline-flex items-center gap-2 font-bold text-3xl text-yellow-600 mb-2">
              <img src="/Meubel House_Logos-05.png" alt="Furniro Logo" class="w-8 h-8" />
            Furniro
          </RouterLink>

          <h1 class="text-2xl font-semibold text-[#393939] mt-6">Sign in to your account</h1>

          <!-- <p class="text-gray-600 mt-2">
            Don't have an account?
            <RouterLink to="/signup" class="text-yellow-600 hover:underline font-medium">
              Sign up
            </RouterLink>
          </p> -->
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="mt-8 space-y-6">
          <div class="space-y-4">

            <!-- Email -->
            <div>
        <label for="email" class="block text-sm font-medium text-gray-700">
    Email address
  </label>
  <div class="mt-1 relative rounded-lg shadow-sm">
    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
      <i class="bi bi-envelope-fill"></i>
    </span>
    <input
      id="email"
      v-model="email"
      type="email"
      placeholder="Enter your email"
      required
      class="block w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
    />
  </div>
</div>

            <!-- Password -->
            <div>
             <label for="password" class="block text-sm font-medium text-gray-700">
    Password
  </label>
  <div class="mt-1 relative rounded-lg shadow-sm">
    <span class="absolute inset-y-0 left-0 flex items-center pl-3  text-gray-400">
      <i class="fas fa-lock"></i>
    </span>
    <input
      id="password"
      v-model="password"
      type="password"
      placeholder="Enter your password"
      required
      class="block w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
    />
  </div>
          </div>
            </div>
          <!-- Remember + Forgot -->
          <div class="flex items-center justify-between">
            <label class="flex items-center">
              <input
                type="checkbox"
                id="remember-me"
                class="h-4 w-4 rounded border-gray-400 text-yellow-600 focus:ring-yellow-500"
              />
              <span class="ml-2 text-sm text-gray-700">Remember me</span>
            </label>

            <RouterLink to="/" class="text-sm text-yellow-600 hover:underline">
              Forgot password?
            </RouterLink>
          </div>

          <!-- LOGIN BUTTON -->
          <button
            type="submit"
            class="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg text-lg transition"
          >
            Sign in
          </button>
          
        <!-- Divider -->
        <div class="flex items-center my-6">
          <hr class="flex-grow border-gray-400" />
          <span class="mx-3 text-gray-600 text-sm">or continue with</span>
          <hr class="flex-grow border-gray-400" />
        </div>

        <!-- Google Login -->
       <button
  @click="handleGoogleSignIn"
  type="button"
  class="w-full flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-lg py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 hover:shadow-md transition-all duration-200 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]"
>
          <img
            src="https://res.cloudinary.com/dhmzl1tb0/image/upload/v1761736435/search_1_kmka0a.png"
            alt="Google"
            class="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2"
          />
          <span class="text-gray-700 font-medium dark:text-white">
            Sign in with Google 
          </span>

        </button>
 <p class="mt-6 text-center text-gray-600 text-sm dark:text-white">Don't have an account?
           
            <RouterLink to="/signup" class="text-yellow-600 hover:underline font-medium">
              Sign up
            </RouterLink>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>

import { ref } from "vue";
import loginBg from "../assets/login-bg.jpg";
import { useRouter } from "vue-router";
import { useAuth } from "@/composables/useAuth";
// import { toast } from "sonner";

const router = useRouter();
const { login } = useAuth();

const email = ref("");
const password = ref("");

function handleLogin() {
  try {
    login(email.value, password.value);
    // toast.success("Login successful!");
    alert("Login successful!");
    router.push("/");
  } catch (error) {
    // toast.error(error.message);
    alert(error.message);
  }
}
</script>
