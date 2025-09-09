<script setup lang="ts">

import NewNav from '../new nav.vue';
import Footer from '../footer.vue';
import { ref, computed } from 'vue'
const jts = ref([
   {
    id: 1,
    title: 'Cameroun Tribune',
    description: 'Un regard critique sur la politique internationale.',
    Logo: '',
     format: 'PDF',
    price: '500',
    clickCount: 0,
  },
  {
    id: 2,
    title: 'CRTV',
    description: 'Un regard critique sur la politique internationale.',
    Logo: '',
    format: 'ZIP',
    price: '400',
    clickCount: 0,
  },
  {
    id: 3,
    title: 'QUINOX TV',
    description: 'Un regard critique sur la politique internationale.',
    Logo: '',
    format: 'RAR',
    price: '300',
    clickCount: 0,
  },
  {
    id: 4,
    title: 'VISION 4 TV',
    description: 'Un regard critique sur la politique internationale.',
    Logo: '',
    format: 'RAR',
    price: '300',
    clickCount: 0,
  },
])

// Total = somme de (prix × nombre de clics)
const totalPrice = computed(() => {
  return jts.value.reduce((sum, item) => {
    return sum + (parseFloat(item.price) * item.clickCount)
  }, 0)
})

// Méthode pour incrémenter le compteur de clic
function incrementClick(index) {
  jts.value[index].clickCount++
}
function decrementClick(index) {
  jts.value[index].clickCount--
  if (jts.value[index].clickCount < 0) {
    jts.value[index].clickCount = 0
  }
}


</script>

<template>

<div class="w-full  h-full m-auto bg-zinc-50">
<NewNav/>
<section class="w-full max-w-full h-screen">
    <div class=" w-full max-w-7xl m-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8 bg-zinc-50 shadow-xl">
      <div class="mx-auto max-w-3xl">
        <header class="text-center">
          <h1 class="text-xl font-bold text-gray-900 sm:text-3xl">Your Cart</h1>
        </header>
  
        <div class="mt-8">
          <ul class="space-y-4 gap-4">
            <li v-for="(item, index) in jts" :key="item.id"  
            class="flex items-center gap-4 transition duration-500 hover:scale-105 border-b-2 border-zinc-300">
              <img 
               @click="incrementClick(index)"
                :src="item.Logo"
                alt="item.title"
                class="size-16 rounded-sm object-cover"
              />
              
              <div>
                <h3  class="text-sm text-gray-900">{{ item.title }}</h3>
  
                <dl class="mt-0.5 space-y-px text-[10px] text-gray-600">
                  <div>
                    
                    <dd class="inline">{{ item.description }} <br>
                    <span class="text-zinc-900">{{ item.price }} XAF</span>
                    </dd>
                  </div>
  
                  <div>
                    
                    <dd class="inline font-semibold text-blue-500">{{ item.format }}</dd>
                  </div>
                </dl>
              </div>
  
              <div class="flex flex-1 items-center justify-end gap-2">
                <form>
                  <label for="Line1Qty" class="sr-only te"> Quantity </label>
                    <dd>{{ item.clickCount }}</dd>
                </form>
  
                <button class="text-gray-600 transition hover:text-red-600">
                  <span class="sr-only">Remove item</span>
  
                  <svg
                  @click="decrementClick(index)"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="size-4"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            </li>
  
          </ul>
  
          <div class="mt-8 flex justify-end border-t border-gray-100 pt-8">
            <div class="w-screen max-w-lg space-y-4">
              <dl
              
              class="space-y-0.5 text-sm text-gray-700">
                
              
  
                <div class="flex justify-between !text-base font-medium">
                  
                  <dd><strong>Total :</strong> {{ totalPrice }} XAF</dd>
                </div>
              </dl>
  
              <div class="flex justify-end">
                <span
                  class="inline-flex items-center justify-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-indigo-700"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="-ms-1 me-1.5 size-4"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z"
                    />
                  </svg>
  
                  <p class="text-xs whitespace-nowrap">2 Discounts Applied</p>
                </span>
              </div>
  
              <div class="flex justify-end">
                <div
                  
                  class="block rounded-sm bg-gray-700 px-5 py-3 text-sm text-gray-100 transition duration-500 hover:scale-105 hover:bg-gray-600"
                >
                  Checkout
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

</div>
<Footer/>
</template>