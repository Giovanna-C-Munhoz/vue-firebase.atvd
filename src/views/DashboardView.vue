<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { auth, db } from '../firebase/config'
import MovieForm from '../components/MovieForm.vue'
import MovieList from '../components/MovieList.vue'

const filmes = ref([])
const carregando = ref(true)
let unsubscribe = null

const ouvirFilmes = () => {
  const q = query(
    collection(db, 'filmes'),
    where('userId', '==', auth.currentUser.uid)
  )
  unsubscribe = onSnapshot(q, (snapshot) => {
    filmes.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    carregando.value = false
    renderChart()
  })
}

onMounted(() => {
  if (auth.currentUser) {
    ouvirFilmes()
  }
  setTimeout(renderChart, 500)
})
onBeforeUnmount(() => {
  if (unsubscribe) unsubscribe()
})

const totalFilmes = computed(() => filmes.value.length)
const totalMinutos = computed(() => filmes.value.reduce((acc, f) => acc + (Number(f.duracao) || 0), 0))
const totalHoras = computed(() => (totalMinutos.value / 60).toFixed(1))

const generoMaisAssistido = computed(() => {
  if (!filmes.value.length) return '-'
  const contagem = {}
  filmes.value.forEach(f => {
    if (!f.genero) return
    contagem[f.genero] = (contagem[f.genero] || 0) + 1
  })
  let max = 0, genero = '-'
  for (const g in contagem) {
    if (contagem[g] > max) {
      max = contagem[g]
      genero = g
    }
  }
  return genero
})

const chartLabels = computed(() => {
  const set = new Set(filmes.value.map(f => f.genero))
  return Array.from(set)
})
const chartData = computed(() => {
  const counts = {}
  filmes.value.forEach(f => {
    if (!f.genero) return
    counts[f.genero] = (counts[f.genero] || 0) + 1
  })
  return chartLabels.value.map(g => counts[g] || 0)
})

let chartInstance = null
function renderChart() {
  if (!window.Chart || !document.getElementById('pieChart')) return
  if (chartInstance) chartInstance.destroy()
  chartInstance = new window.Chart(document.getElementById('pieChart'), {
    type: 'pie',
    data: {
      labels: chartLabels.value,
      datasets: [{
        data: chartData.value,
      }]
    },
    options: {
      plugins: {
        legend: { labels: { color: '#fff' } }
      }
    } 
  })
}
</script>

<template>
  <div class="dashboard-flex">
      <h1><i class="fa-solid fa-film"></i> Adicione seus Filmes</h1>
      <p class="muted">Aqui você pode gerenciar seus filmes mais assistidos.</p>

      <div class="metrics-row">
        <div class="totalfilmes">
          <span class="metric-label">Total de filmes</span>
          <span class="metric-value">{{ totalFilmes }}</span>
        </div>
        <div class="horas">
          <span class="metric-label">Total de horas</span>
          <span class="metric-value">{{ totalHoras }}</span>
        </div>
        <div class="genero">
          <span class="metric-label">Gênero mais assistido</span>
          <span class="metric-value">{{ generoMaisAssistido }}</span>
        </div>
      </div>

    <section class="dashboard-card dashboard-form">
      <MovieForm />
    </section>
  </div>
  <section class="dashboard-card">
    <MovieList />
  </section>
</template>

<style scoped>
.dashboard-flex {
  display: flex;
  gap: 2rem;
  justify-content: center;
  align-items: flex-start;
  flex-wrap: wrap;
  margin: 2rem auto 0 auto;
  max-width: 1200px;
}

.totalfilmes, .horas, .genero {
  background: #000000;
  border-radius: 100px;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 120px;
}
.metric-label {
  color: #ffcc00;
  font-size: 1rem;
  margin-bottom: 0.5rem;
}
.metric-value {
  color: #424242;
  font-size: 2.2rem;
  font-weight: bold;
}


@media (max-width: 700px) {
  .metrics-row {
    flex-direction: column;
    gap: 1rem;
  }
 
}
</style>