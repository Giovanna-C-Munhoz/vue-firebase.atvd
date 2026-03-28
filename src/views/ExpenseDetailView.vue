<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

const item = ref(null)
const carregando = ref(true)
const route = useRoute()

onMounted(async () => {
  try {
    const docRef = doc(db, 'financas', route.params.id)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      item.value = docSnap.data()
    }
  } catch (error) {
    console.error("Erro ao buscar:", error)
  } finally {
    carregando.value = false
  }
})
</script>

<template>
  <div class="card">
    <h2><i class="fa-solid fa-receipt"></i> Detalhes</h2>

    <div v-if="carregando">Carregando...</div>

    <div v-else-if="item">
      <p><strong>Descrição:</strong> {{ item.descricao }}</p>
      <p><strong>Detalhes:</strong> {{ item.detalhes }}</p>
      <p><strong>Valor:</strong> R$ {{ item.valor }}</p>
      
      <br>
      <button @click="$router.back()">Voltar</button>
    </div>

    <div v-else>
      <p>Item não encontrado.</p>
      <button @click="$router.back()">Voltar</button>
    </div>
  </div>
</template>