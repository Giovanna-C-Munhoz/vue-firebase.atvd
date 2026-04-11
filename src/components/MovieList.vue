<script setup>
import { ref, onMounted } from 'vue'
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

const filmes = ref([])
const carregando = ref(true)
const erro = ref('')


const excluirFilme = async (id) => {
  if (confirm('Tem certeza que deseja excluir este filme?')) {
    try {
      await deleteDoc(doc(db, 'filmes', id))
    } catch (e) {
      erro.value = e?.message || 'Erro ao excluir filme.'
    }
  }
}

onMounted(() => {
  try {
    const q = query(collection(db, 'filmes'), orderBy('dataAssistido', 'desc'))
    onSnapshot(q, (snapshot) => {
      filmes.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      carregando.value = false
    })
  } catch (e) {
    erro.value = e?.message || 'Erro ao buscar filmes.'
    carregando.value = false
  }
})
</script>

<template>
  <div class="card movie-list">
    <h2>Filmes assistidos</h2>
    <p v-if="carregando">Carregando...</p>
    <p v-if="erro" class="error">{{ erro }}</p>
    <ul v-if="!carregando && filmes.length">
      <li v-for="filme in filmes" :key="filme.id">
        <div class="filme-header">
          <strong>{{ filme.titulo }}</strong> <span class="genero">({{ filme.genero }})</span>
          <button class="btn-excluir" @click="excluirFilme(filme.id)" title="Excluir filme">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
        <span class="dado">Duração:</span> {{ filme.duracao }} min |
        <span class="dado">Data:</span>
        {{ filme.dataAssistido ? filme.dataAssistido.split('-').reverse().join('/') : '' }}
      </li>
    </ul>
    <p v-if="!carregando && !filmes.length">Nenhum filme cadastrado ainda.</p>
  </div>
</template>

<style scoped>
.movie-list {
  background: #5656564c;
  color: #fff;
  border-radius: 16px;
  box-shadow: #000000;
  padding: 2rem;
  margin-bottom: 2rem;
}
.movie-list ul {
  list-style: none;
  padding: 0;
}
.movie-list li {
  background: #ff0000;
  margin-bottom: 1rem;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: red;
  position: relative;
}
.filme-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.btn-excluir {
  background: none;
  border: none;
  color: #e50914;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  transition: background 0.2s;
}
.btn-excluir:hover {
  background: #ffcc00;
  color: #222;
}
.genero {
  color: #ffcc00;
}
.dado {
  color: #e50914;
  font-weight: bold;
}
.error {
  color: #ffcc00;
  margin-top: 0.5rem;
}
</style>
