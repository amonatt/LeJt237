<template>


    <h1 class="text-3xl font-bold text-center mb-8 text-gray-800 mt-4">
      📰 Kiosque de Journaux
    </h1>

  <div class="group relative  overflow-hidden  space-x-4 p-4 md:p-8 lg:px-70 flex flex-col justify-center mt-5 items-center lg:-p16 gap-4"
  v-for="journal in journals"
      :key="journal.id">
    <button
      class="absolute end-4 right-7 top-10 lg:right-75 lg:top-14 z-10 rounded-full bg-white p-1.5 text-gray-900 transition hover:text-gray-900/75"
    >
      <span class="sr-only">Wishlist</span>
  
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-5"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    </button>
  
    <img
         :src="journal.image"
         :alt="journal.title"
        
      class="h-[350px] w-auto  relative container shadow-2xl transition  duration-500 group-hover:scale-105 sm:h-[450px] "
    />
  
    <div class="relative border border-gray-100 bg-zinc-100  p-6 w-auto  md:w-[70%]">
      <p class="text-gray-700">
        {{ journal.price }} XAF
        <span class="text-gray-400 line-through">{{ (journal.price)/5 }} XAF</span>
      </p>
  
      <h3 class="mt-1.5 text-lg font-medium text-gray-900 text-center"> {{ journal.title }}</h3>
  
      <p class="mt-1.5 line-clamp-3 text-gray-800">
       {{ journal.description }}

      </p>
      <!-- bouton d'option -->
      <div class="flex gap-4 justify-between ">
      <label for="languages">
        <span class="text-sm text-zinc-900 ">Format</span>
    <select
      name="Language"
      id="Language"
      class="mt-0.5 w-auto ml-2 rounded border-gray-300  sm:text-sm px-2 py-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
    >
      <option value="">PDF</option>
      <option value="JM">RAR</option>
      <option value="SRV">ZIP</option>
      <option value="JH">JPG</option>
      
    </select>
  </label>
  <label for="languages" class="">
        <span class="text-sm text-zinc-900 ">Language</span>
    <select
      name="Language"
      id="Language"
      class="mt-0.5 w-auto ml-2 rounded border-gray-300  sm:text-sm px-2 py-2 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
    >
      <option value="">ENG</option>
      <option value="JM">FR</option>
      <option value="SRV">SPAN</option>
      <option value="JH">ALL </option>
      
    </select>
  </label>
      <div>
        </div>
        </div>
    
  
      <form class="mt-6 flex gap-4 ">
        <button
        
          class="block w-full rounded-sm bg-white px-4 py-3 text-sm font-medium text-gray-900 transition hover:scale-105"
        >
          Subscrive
        </button>
  
        <button
          type="button"
          @click="buy(journal)"
          class="block w-full rounded-sm bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:scale-105"
        >
          Buy Now
        </button>
      </form>
    </div>
</div>






<!-- pagination -->
  <ul class="flex justify-center gap-1 text-gray-900 mb-4">
   
   <router-link to="/Home"><li>
      <a
        href="#"
        class="grid size-8 place-content-center rounded border border-gray-200 transition-colors hover:bg-gray-50 rtl:rotate-180"
        aria-label="Previous page"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="size-4"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
            clip-rule="evenodd"
          />
        </svg>
      </a>
    </li></router-link>
  
    <router-link to="/Jt1" >
    <li>
      <a
        href="/Search"
        class="block size-8 rounded border border-gray-200 text-center text-sm/8 font-medium transition-colors hover:bg-gray-50"
      >
        1
      </a>
    </li>
  
    <li
      class="block size-8 rounded border border-indigo-600 bg-indigo-600 text-center text-sm/8 font-medium text-white"
    >
      2
    </li>
  </router-link>
    <li>
      <a
        href="#"
        class="block size-8 rounded border border-gray-200 text-center text-sm/8 font-medium transition-colors hover:bg-gray-50"
      >
        3
      </a>
    </li>
  
    <li>
      <a
        href="#"
        class="block size-8 rounded border border-gray-200 text-center text-sm/8 font-medium transition-colors hover:bg-gray-50"
      >
        4
      </a>
    </li>
  
    <li>
      <a
        href="#"
        class="grid size-8 place-content-center rounded border border-gray-200 transition-colors hover:bg-gray-50 rtl:rotate-180"
        aria-label="Next page"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="size-4"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clip-rule="evenodd"
          />
        </svg>
      </a>
    </li>
  </ul>





























<img src="../../../../../../../public/Journaux/Gray Paper Tabloid Newspaper Template - Page 01.jpg" alt="">






</template>
<script setup>
import { ref } from 'vue';

const journals = ref([
  {
    id: 1,
    title: 'Le Monde - Édition Septembre',
    description: 'Un regard critique sur la politique internationale.',
    image: '../../../../../../../public/Journaux/Lire Le Figaro en ligne - Kiosque Figaro.jpg',
    price: '500',
  },
  {
    id: 2,
    title: 'Science & Avenir - Climat 2050',
    description: 'Projections et analyses scientifiques pour demain.',
     image: '../../../../../../../public/Journaux/Actualités en direct et info en continu - Le Parisien.jpg',
   
    price: '400',
  },
  {
    id: 3,
    title: 'Libération - Spécial Société',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    image:"../../../../../../../public/Journaux/ekiosque-La presse numérique au cameroun (1).jpg",
    price: '500',
  },
  {
    id: 4,
    title: 'Libération - Spécial Société',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    image: '../../../../../../../public/Journaux/d436408e-0dae-4483-ab0b-51b79d11496b.jpg',
    price: '500',
  },
  {
    id: 5,
    title: 'Libération - Spécial Société',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    image: '../../../../../../../public/Journaux/Gray Paper Tabloid Newspaper Template - Page 01.jpg',
    price: '500',
  },
])

function buy(journal) {
  alert("Vous avez acheté :+ XAF{journal.title}");
}


</script>