<script setup>
import NavHouse from '../Home/element/NavHouse.vue'
import { onMounted } from 'vue'


import { Chart } from 'chart.js/auto'

onMounted(() => {
  const Barcanvas1 =document.getElementById('Mychart1')
  if(Barcanvas1){
    const BarChart =new Chart(Barcanvas1,{
      type:'bar',
      
      data: {
        labels: ["January", "February", "March", "April", "May", "June", "July", "Aout", "Septembre", "Octobre", "Novembre", "Decembre"],
        datasets: [{
          label: 'Profit',
          data: [12, 19, 3, 5, 2, 3, 7, 8, 9, 10, 11, 6],
        
          backgroundColor:'green'
        }]
      }

    })
  }
  
  const BarCanvas = document.getElementById('Mychart')
  if (BarCanvas) {
    const BarChart = new Chart(BarCanvas, {
      type: "line",
      
      data: {
        labels: ["January", "February", "March", "April", "May", "June", "July", "Aout", "Septembre", "Octobre", "Novembre", "Decembre"],
        datasets: [{
          label: 'subscribers',
          data: [12, 19, 3, 5, 2, 3, 7, 8, 9, 10, 11, 6],
        
          backgroundColor:'blue'
        }]
      }
    })
  }
})
</script>


<template>
    <NavHouse />

    
    <section class="w-full max-w-7xl m-auto">
      <h1 class="text-center text-xl md:text-2xl lg:text-4xl mt-4 mb-4 whitespace-nowrap p-4 md:p-6 lg:p-8">Number of subscribers by month</h1>
      <canvas id="Mychart" class="p-4 md:p-6 lg:p-8"></canvas>
       <h1 class="text-center text-xl md:text-2xl lg:text-4xl mt-4 mb-4 whitespace-nowrap p-4 md:p-6 lg:p-8">Number of Profit  by month</h1>
    
      <canvas id="Mychart1" class="p-4 md:p-6 lg:p-8"></canvas>
    </section>
  
</template>