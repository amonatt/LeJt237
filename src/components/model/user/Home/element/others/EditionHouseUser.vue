<script setup>
import { ref } from 'vue'
import NewNav from '../new nav.vue';
import Footer from '../footer.vue';
const maisons = ref([
    {
    id: 1,
    title: 'Cameroun Tribune',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    logo: '',
    tel:'+237 566 787 909',
  },
  {
    id: 2,
    title: 'CRTV',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    logo: '',
    tel:'+237 566 687 909',
  },
  {
    id: 3,
    title: 'INFO TV',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    logo: '',
    tel:'+237 566 787 906',
  },
{
    id: 4,
    title: 'EQUINOX TV',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    logo: '',
    tel:'+237 566 787 906',
  },


])
</script>
<style scoped>
section{
    background: url('../../../../../../../public/images Background/pexels-nappy-936137.jpg');
    background-repeat: no-repeat;
    background-attachment: scroll;
    background-size: cover;
}
</style>

<template>
     <body class="bg-zinc50/50">
        <NewNav />  
    
  
<section class="relative flex flex-col justify-center items-center">
    <!-- liste des maison d'editions -->
   <div v-for="maison in maisons"
      :key="maison.id"
   class="w-screen max-w-md rounded-2xl flex-auto overflow-hidden mt-2  transition duration-500 hover:scale-105 shadow-xl  mb-4   bg-gray-900 text-sm/6  outline-1 -outline-offset-1 outline-white/10">
      <div class="p-4">
        <div class="group relative flex gap-x-6 rounded-lg p-4 hover:bg-white/5">
          <div class="mt-1 flex size-11 flex-none items-center justify-center rounded-lg bg-gray-700/50 group-hover:bg-gray-700">
           <img :src="maison.logo"
           class="">
          </div>
          <div>
            <a href="#" class="font-semibold text-2xl text-white">
              {{ maison.title }}
              <span class="absolute inset-0"></span>
            </a>
            <p class="mt-1 text-gray-400">{{ maison.description }}</p>
          </div>
        </div>
           </div>
      <div class="grid grid-cols-2 divide-x divide-white/10 bg-gray-700/50">
        <a href="#" class="flex items-center justify-center gap-x-2.5 p-3 font-semibold text-white hover:bg-gray-700/50">
          <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" class="size-5 flex-none text-gray-500">
            <path d="M2 10a8 8 0 1 1 16 0 8 8 0 0 1-16 0Zm6.39-2.908a.75.75 0 0 1 .766.027l3.5 2.25a.75.75 0 0 1 0 1.262l-3.5 2.25A.75.75 0 0 1 8 12.25v-4.5a.75.75 0 0 1 .39-.658Z" clip-rule="evenodd" fill-rule="evenodd" />
          </svg>
          Subscrive
        </a>
        <a href="#" class="flex items-center justify-center gap-x-2.5 p-3 font-semibold text-white hover:bg-gray-700/50">
          <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" class="size-5 flex-none text-gray-500">
            <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z" clip-rule="evenodd" fill-rule="evenodd" />
          </svg>
          {{ maison.tel }}
        </a>
      </div>
    </div>
 </section>
        <Footer/>      
    </body>
</template>