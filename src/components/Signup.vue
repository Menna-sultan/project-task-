<template>
  <div class="min-h-screen flex">
<!-- Left Section -->
<div
  class="hidden lg:flex lg:w-1/2 items-center justify-center p-12 relative"
>
  <!-- Background Image with overlay -->
  <div 
    class="absolute inset-0"
    :style="{ backgroundImage: `url(${signupbg})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
  >
    <!-- Dark Overlay for better text readability -->
    <div class="absolute inset-0 bg-black/40"></div>
    
    <!-- Optional gradient overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
  </div>
  
  <!-- Content -->
  <div class="relative z-10 max-w-md">
    <h2 class="text-4xl font-bold text-white mb-6 drop-shadow-lg">
      Start Your Journey with Furniro
    </h2>
    <p class="text-white text-lg mb-8 drop-shadow-md">
      Join thousands of satisfied customers who have transformed their living
      spaces with our premium furniture collection.
    </p>
   \
  </div>
</div>

    <!-- Right Section -->
    <div class="flex-1 flex items-center justify-center p-8">
      <div class="w-full max-w-md space-y-8">
        <!-- Logo + Header -->
        <div class="text-center">
          <RouterLink to="/" class="inline-flex items-center gap-2 font-bold text-3xl text-yellow-600 mb-2">
             <img src="/Meubel House_Logos-05.png" alt="Furniro Logo" class="w-8 h-8" />
            Furniro
          </RouterLink>

          <h1 class="text-2xl font-semibold text-[#393939] mt-6">Create your account</h1>

         
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSignup" class="mt-8 space-y-6">
          <div class="space-y-4">
            <!-- Full Name -->
           <!-- First Name Field -->
            <div class="flex gap-4">
  <div class="flex flex-col flex-1">
    <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
    <input
      type="text"
      v-model="formData.firstName"
      placeholder="First Name"
      required
      class="p-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
    />
  </div>

  <!-- Last Name Field -->
  <div class="flex flex-col flex-1">
    <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
    <input
      type="text"
      v-model="formData.lastName"
      placeholder="Last Name"
      required
      class="p-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
    />
  </div>
            </div>


            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <input
                id="email"
                type="email"
                v-model="formData.email"
                placeholder="Enter your email"
                required
                class="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              />
            </div>

            <!-- Password -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                id="password"
                type="password"
                v-model="formData.password"
                placeholder="Create a password"
                required
                class="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              />
            </div>

            <!-- Confirm Password -->
            <div>
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type="password"
                v-model="formData.confirmPassword"
                placeholder="Confirm your password"
                required
                class="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              />
            </div>
          </div>

          <!-- Terms Checkbox -->
          <div class="flex items-center">
            <input
              id="terms"
              type="checkbox"
              required
              class="h-4 w-4 rounded border-gray-400 text-yellow-600 focus:ring-yellow-500"
            />

            <label for="terms" class="ml-2 text-sm text-gray-700">
              I agree to the
              <RouterLink to="/" class="text-yellow-600 hover:underline">
                Terms and Conditions
              </RouterLink>
            </label>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg text-lg transition"
          >
            Create account
          </button>
           <p class="mt-2 text-center text-gray-600 ">
            Already have an account?
            <RouterLink to="/login" class="text-yellow-600 hover:underline font-medium">
              Sign in
            </RouterLink>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import signupbg from "../assets/signup-bg.jpg";
import { useAuth } from "@/composables/useAuth";
// import { toast } from "sonner";

const router = useRouter();
const { signup } = useAuth();

const formData = ref({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

function handleSignup() {
  if (formData.value.password !== formData.value.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (
    formData.value.firstName &&
    formData.value.lastName &&
    formData.value.email &&
    formData.value.password
  ) {
    try {
      const userData = {
        firstName: formData.value.firstName,
        lastName: formData.value.lastName,
        name: `${formData.value.firstName} ${formData.value.lastName}`,
        email: formData.value.email,
        password: formData.value.password
      };
      signup(userData);
      alert("Account created successfully!");
      router.push("/login");
    } catch (error) {
      alert(error.message);
    }
  } else {
    alert("Please fill in all fields");
  }
}
</script>
