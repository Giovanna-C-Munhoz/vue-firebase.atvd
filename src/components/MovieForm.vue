<script setup>
import { ref } from 'vue'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import { auth } from '../firebase/config'

const titulo = ref('')
const genero = ref('')
const duracao = ref('')
const dataAssistido = ref('')
const erro = ref('')

const generos = [
  'Ação',
  'Comédia',
  'Drama',
  'Terror',
  'Romance',
  'Ficção',
  'Animação',
  'Outro'
]

const adicionarFilme = async () => {
  erro.value = ''
  if (!titulo.value || !genero.value || !duracao.value || !dataAssistido.value) {
    erro.value = 'Preencha todos os campos.'
    return
  }
  try {
    await addDoc(collection(db, 'filmes'), {
      titulo: titulo.value,
      genero: genero.value,
      duracao: Number(duracao.value),
      dataAssistido: dataAssistido.value,
      userId: auth.currentUser.uid
    })

    titulo.value = ''
    genero.value = ''
    duracao.value = ''
    dataAssistido.value = ''
  } catch (e) {
    erro.value = e?.message || 'Erro ao salvar filme.'
  }
}
</script>

<template>
  <form class="card movie-form" @submit.prevent="adicionarFilme">
    <h2>Adicionar Filme</h2>
    <label>
      Título
      <input v-model="titulo" type="text" placeholder="Ex: Matrix" />
    </label>
    <label>
      Gênero
      <select v-model="genero">
        <option value="" disabled>Selecione</option>
        <option v-for="g in generos" :key="g" :value="g">{{ g }}</option>
      </select>
    </label>
    <label>
      Duração (minutos)
      <input v-model="duracao" type="number" min="1" placeholder="Ex: 120" />
    </label>
    <label>
      Data que assistiu
      <input v-model="dataAssistido" type="date" />
    </label>
    <button type="submit" class="btn-red">Adicionar</button>
    <p v-if="erro" class="error">{{ erro }}</p>
  </form>
</template>

<style scoped>
.movie-form {
  max-width: 400px;
  margin: 0 auto 2rem auto;
  background: #000000;
  color: #fff;
  border-radius: 16px;
  padding: 2rem;
}
.movie-form input,
.movie-form select {
  width: 100%;
  margin-bottom: 1rem;
  border-radius: 8px;
  border: 1px solid #ff0000;
  padding: 0.5rem;
  background: #222;
  color: #fff;
}
.btn-red {
  background: #e50914;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-red:hover {
  background: #b0060f;
}
.error {
  color: #ffcc00;
  margin-top: 0.5rem;
}
</style>
