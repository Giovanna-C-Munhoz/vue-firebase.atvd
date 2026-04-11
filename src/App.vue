<script setup>
import { computed } from 'vue'
import { useAuthStore } from './stores/authStore'

const authStore = useAuthStore()
const userEmail = computed(() => authStore.user?.email || 'Deslogado')
</script>

<template>
  <div class="layout">
    <header class="topbar">
      <h2><i class="fa-sharp-duotone fa-solid fa-bowl-food"></i> CinePipoca</h2>
    </header>

    <nav class="menu">
      <router-link to="/"><i class="fa-solid fa-house"></i> Inicio</router-link>
      <router-link to="/login"><i class="fa-solid fa-right-to-bracket"></i> Login</router-link>
      <router-link to="/dashboard"><i class="fa-solid fa-video"></i> CinePipoca </router-link>
      <router-link to="/profile"><i class="fa-solid fa-circle-user"></i>Perfil</router-link>
    </nav>

    <router-view></router-view>
  </div>
</template>
