<template>
<NewNav/>

    <h1 class="text-3xl font-bold text-center mb-8 text-gray-800 mt-4">
      📰 Kiosque de Journaux
    </h1>

  <div class="group relative block overflow-hidden  space-x-4 p-4 md:p-8 lg:px-70  justify-center mt-5  gap-4"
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
        
      class="h-[350px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[450px] bg-amber-400"
    />
  
    <div class="relative border border-gray-100 bg-white p-6">
      <p class="text-gray-700">
        {{ journal.price }} XAF
        <span class="text-gray-400 line-through">{{ (journal.price)/5 }} XAF</span>
      </p>
  
      <h3 class="mt-1.5 text-lg font-medium text-gray-900"> {{ journal.title }}</h3>
  
      <p class="mt-1.5 line-clamp-3 text-gray-700">
       {{ journal.description }}

      </p>
      
      <!-- bouton d'option -->
      <div class="flex gap-4 ">
      <label for="languages">
        <span class="text-lg text-zinc-700 ">Format</span>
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
  <label for="languages">
        <span class="text-lg text-zinc-700 ">Language</span>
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
  </div>
      <div>
        </div>
    
  
      <form class="mt-4 flex gap-4">
        <button
        
          class="block w-full rounded-sm bg-gray-100 px-4 py-3 text-sm font-medium text-gray-900 transition hover:scale-105"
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
        href="/Home"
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
  
    <router-link to="/Jt1" ></router-link>
    <li>
      <a
        href="#"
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



<Footer/>
































</template>
<script setup>
import Footer from '../../Footer.vue';
import { ref } from 'vue';
import NewNav from '../../new nav.vue';

const journals = ref([
  {
    id: 1,
    title: 'Le Monde - Édition Septembre',
    description: 'Un regard critique sur la politique internationale.',
    image: '',
    price: '500',
  },
  {
    id: 2,
    title: 'Science & Avenir - Climat 2050',
    description: 'Projections et analyses scientifiques pour demain.',
     image: '',
   
    price: '400',
  },
  {
    id: 3,
    title: 'Libération - Spécial Société',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    image:"",
    price: '500',
  },
  {
    id: 4,
    title: 'Libération - Spécial Société',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    image: '',
    price: '500',
  },
  {
    id: 5,
    title: 'Libération - Spécial Société',
    description: 'Une plongée dans les dynamiques sociales contemporaines.',
    image: '',
    price: '500',
  },
])

function buy(journal) {
  alert("Vous avez acheté :+ XAF{journal.title}");
}


</script>