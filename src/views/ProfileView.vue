<script setup>
import {useAuthStore} from '../stores/authStore'
import {useRouter} from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const logout = async () => {
await authStore.logout()
router.push('/login')
}

</script>

<template>
    <div>
        <h2>Perfil</h2>
        <p><strong>E-mail:</strong> {{ authStore.user?.email }}</p>
        <button @click="logout">Sair da conta</button>
    </div>
</template>