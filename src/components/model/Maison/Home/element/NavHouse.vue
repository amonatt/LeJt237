<template>
  <header class="bg-white dark:bg-gray-900">
    <nav class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
      
        <div class="flex-1 md:flex md:items-center md:gap-12">
          <a class="items-center text-white flex" href="#">
           <p class="text-2xl">New
             <span class="text-green-800 font-semibold">2</span>
             <span class=" text-red-500 font-semibold">3</span>
             <span class=" text-yellow-300 font-semibold">7</span>

          </p>
          </a>
        </div>
        <!-- icon de recherche -->
         <div class="relative mr-2 hidden sm:flex">
      <input
        
        type="text"
        id="Search"
        class="hidden sm:flex mt-0.5 w-full rounded px-3 py-2  bg-zinc-100 border-gray-300 pe-10 shadow-sm sm:text-sm relative max-sm:top-10"
        placeholder="    search"
       
      />
  
      <span class="absolute inset-y-0 right-2 grid w-8 place-content-center">
        <button
          type="button"
          aria-label="Submit"
          class="rounded-full p-1.5 text-gray-700 transition-colors hover:bg-gray-100 "
        >
         
        <svg
             @click="toggelsearch "
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6 relative max-sm:hidden"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </button>
        
      </span>
      </div>
                <!--icon de recherche  sur petit ecran  -->


        <div class="md:hidden">
          <router-link to="/SearchHouse">  
        <svg
             
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6 relative hover:bg-white hover:rounded-full mr-2 "
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          </router-link>
          </div>
          <!-- icon de notification sur petit ecran -->
           
          
         <router-link to="/NotificationHouse">  <div class="mr-2 hidden sm:flex lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" 
             stroke="currentColor" stroke-width="2" stroke-linecap="round" 
         stroke-linejoin="round" class="feather feather-bell">
             <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
     </svg>
          </div>
          </router-link>
          <!-- icon de shops -->
           <router-link to="/Graphique">
          <div class="mr-2 hidden sm:flex lg:hidden">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
         fill="none" stroke="currentColor" stroke-width="2" 
         stroke-linecap="round" stroke-linejoin="round" 
         class="feather feather-archive">
      <polyline points="21 8 21 21 3 21 3 8"/>
      <rect x="1" y="3" width="22" height="5"/>
      <line x1="10" y1="12" x2="14" y2="12"/>
    </svg>
  </div></router-link>


      <div class="flex lg:hidden">
        <button type="button" class="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-gray-400" @click="mobileMenuOpen = true">
          <span class="sr-only">Open main menu</span>
          <Bars3Icon class="size-6" aria-hidden="true" />
        </button>
      </div>
       <PopoverGroup class="hidden lg:flex lg:gap-x-12">
        <!-- <Popover class="relative"> 
          <PopoverButton class="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900 dark:text-white">
            Product
            <ChevronDownIcon class="size-5 flex-none text-gray-400 dark:text-gray-500" aria-hidden="true" />
          </PopoverButton>

          <transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 translate-y-1" enter-to-class="translate-y-0" leave-active-class="transition ease-in duration-150" leave-from-class="translate-y-0" leave-to-class="opacity-0 translate-y-1">
            <PopoverPanel class="absolute left-1/2 z-10 mt-3 w-screen max-w-md -translate-x-1/2 overflow-hidden rounded-3xl bg-white shadow-lg outline outline-1 outline-gray-900/5 dark:bg-gray-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
              <div class="p-4">
                <div v-for="item in products" :key="item.name" class="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50 dark:hover:bg-white/5">
                  <div class="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white dark:bg-gray-700/50 dark:group-hover:bg-gray-700">
                    <component :is="item.icon" class="size-6 text-gray-600 group-hover:text-indigo-600 dark:text-gray-400 dark:group-hover:text-white" aria-hidden="true" />
                  </div>
                  <div class="flex-auto">
                    <a :href="item.href" class="block font-semibold text-gray-900 dark:text-white">
                      {{ item.name }}
                      <span class="absolute inset-0" />
                    </a>
                    <p class="mt-1 text-gray-600 dark:text-gray-400">{{ item.description }}</p>
                  </div>
                </div>
              </div>
              <div class="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50 dark:divide-white/10 dark:bg-gray-700/50">
                <a v-for="item in callsToAction" :key="item.name" :href="item.href" class="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700/50">
                  <component :is="item.icon" class="size-5 flex-none text-gray-400 dark:text-gray-500" aria-hidden="true" />
                  {{ item.name }}
                </a>
              </div>
            </PopoverPanel>
          </transition>
        </Popover>-->
                <!-- link sur pc -->
        <router-link to="/HomeHouse">
          <div class=" flex"><div class=" flex  mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" 
         width="24" height="24" 
         fill="none" 
         stroke="currentColor" 
         stroke-width="2" 
         stroke-linecap="round" 
         stroke-linejoin="round" 
         class="feather feather-home">
      <path d="M3 9l9-7 9 7"/>
      <path d="M9 22V12h6v10"/>
    </svg></div>
          <a href="#" class="text-sm/6 font-semibold text-gray-900 dark:text-white">Home</a></div></router-link>

      <router-link to="/EditionHouseUser"><div class="flex ">
         <div class=" flex mr-2">
  
    <!-- Livre -->
    <svg xmlns="http://www.w3.org/2000/svg"
         width="24" height="24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
         class="feather feather-book">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 7H20v14"/>
    </svg>
  </div>
        <a href="#" class="text-sm/6 font-semibold text-gray-900 dark:text-white">Edition House</a></div></router-link>
      
      
        <!-- link notifications -->
      <router-link to="/NotificationHouse"><div class=" flex"><div class=" flex  mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" 
             stroke="currentColor" stroke-width="2" stroke-linecap="round" 
         stroke-linejoin="round" class="feather feather-bell">
             <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
     </svg>
          </div><a href="#" class="text-sm/6 font-semibold text-gray-900 dark:text-white">Notification</a></div></router-link>
            <!-- link du shop -->
      <router-link to="/Graphique">
        <div class="flex"> <div class="mr-2 hidden sm:flex ">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
         fill="none" stroke="currentColor" stroke-width="2" 
         stroke-linecap="round" stroke-linejoin="round" 
         class="feather feather-archive">
      <polyline points="21 8 21 21 3 21 3 8"/>
      <rect x="1" y="3" width="22" height="5"/>
      <line x1="10" y1="12" x2="14" y2="12"/>
    </svg>
  </div>
  <a href="#" class="text-sm/6 font-semibold text-gray-900 dark:text-white">Graphique</a></div></router-link>
      </PopoverGroup> 
      <!-- languages -->
<div>
  
</div>


      <div class="hidden lg:flex lg:flex-1 lg:justify-end">
       <router-link to="/SignHouse"><a href="#" class="text-sm/6 font-semibold text-gray-900 outline-1 px-3 py-2 active:bg-zinc-600 active:text-black  outline-white rounded-md dark:text-white">Log in</a></router-link>
      </div>
    </nav>
    <Dialog class="lg:hidden" @close="mobileMenuOpen = false" :open="mobileMenuOpen">
      <div class="fixed inset-0 z-50" />
      <DialogPanel class="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:bg-gray-900 dark:sm:ring-gray-100/10">
        <div class="flex items-center justify-between">
          
        <div class="flex-1 md:flex md:items-center md:gap-12">
          <a class="items-center text-white flex" href="#">
           <p class="text-2xl">New
             <span class="text-green-800 font-semibold">2</span>
             <span class=" text-red-500 font-semibold">3</span>
             <span class=" text-yellow-300 font-semibold">7</span>

          </p>
          </a>
        </div>
        
          <button type="button" class="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-400" @click="mobileMenuOpen = false">
            <span class="sr-only">Close menu</span>
            <XMarkIcon class="size-6" aria-hidden="true" />
          </button>
        </div>
        <div class="mt-6 flow-root">
          <div class="-my-6 divide-y divide-gray-500/10 dark:divide-white/10">
            <div class="space-y-2 py-6">
              <!-- <Disclosure as="div" class="-mx-3" v-slot="{ open }"> -->
                <!-- <DisclosureButton class="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5">
                  Product
                  <ChevronDownIcon :class="[open ? 'rotate-180' : '', 'size-5 flex-none']" aria-hidden="true" />
                </DisclosureButton> -->
                <!-- <DisclosurePanel class="mt-2 space-y-2">
                  <DisclosureButton v-for="item in [...products, ...callsToAction]" :key="item.name" as="a" :href="item.href" class="block rounded-lg py-2 pl-6 pr-3 text-sm/7 font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5">{{ item.name }}</DisclosureButton>
                </DisclosurePanel> -->
              <!-- </Disclosure> -->

              <!-- icon de la barre lateral -->

        
            <!--icone maison de'edition su mobile  -->
              <router-link to="/HomeHouse">
          <div class=" flex"><div class=" flex  mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" 
         width="24" height="24" 
         fill="none" 
         stroke="currentColor" 
         stroke-width="2" 
         stroke-linecap="round" 
         stroke-linejoin="round" 
         class="feather feather-home">
      <path d="M3 9l9-7 9 7"/>
      <path d="M9 22V12h6v10"/>
    </svg></div>
          <a href="#" class="text-sm/6 font-semibold text-gray-900 dark:text-white">Home</a></div></router-link>
                  <!-- icone de maison d'edition sur mobile  -->
                
      <router-link to="/EditionHouseUser"><div class="flex items-center mt-2">
         <div class="flex  mr-2 ">
  
    <!-- Livre -->
    <svg xmlns="http://www.w3.org/2000/svg"
         width="24" height="24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
         class="feather feather-book">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 7H20v14"/>
    </svg>
  </div>
        <a href="#" class="text-sm/6 font-semibold text-gray-900 dark:text-white">Edition House</a></div></router-link>

            <!-- icon des notification -->
           <router-link to="/NotificationHouse">
            <div class="flex items-center">
                <div class=" flex  mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" 
             stroke="currentColor" stroke-width="2" stroke-linecap="round" 
         stroke-linejoin="round" class="feather feather-bell">
             <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
     </svg>
          </div>
                <a href="#" class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5">Notification</a></div>
                </router-link> 
           <!-- icone de shop -->
              <router-link to="/Graphique"><div class="flex items-center">
                 <div class="mr-2 ">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
         fill="none" stroke="currentColor" stroke-width="2" 
         stroke-linecap="round" stroke-linejoin="round" 
         class="feather feather-archive">
      <polyline points="21 8 21 21 3 21 3 8"/>
      <rect x="1" y="3" width="22" height="5"/>
      <line x1="10" y1="12" x2="14" y2="12"/>
    </svg>
  </div>
                <a href="#" class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5">Graphique</a></div>
                </router-link> 
           
            </div> 
          
            <!-- icon login -->
            <div class="py-6 ml-8">
              <router-link to="/SignHouse"><a href="#" class="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5">Log in</a></router-link>
            </div>
          </div>
        </div>
      </DialogPanel>
    </Dialog>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from '@headlessui/vue'
import {
  ArrowPathIcon,
  Bars3Icon,
  ChartPieIcon,
  CursorArrowRaysIcon,
  FingerPrintIcon,
  SquaresPlusIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import { ChevronDownIcon, PhoneIcon, PlayCircleIcon } from '@heroicons/vue/20/solid'

// const products = [
//   { name: 'Analytics', description: 'Get a better understanding of your traffic', href: '#', icon: ChartPieIcon },
//   { name: 'Engagement', description: 'Speak directly to your customers', href: '#', icon: CursorArrowRaysIcon },
//   { name: 'Security', description: 'Your customers’ data will be safe and secure', href: '#', icon: FingerPrintIcon },
//   { name: 'Integrations', description: 'Connect with third-party tools', href: '#', icon: SquaresPlusIcon },
//   { name: 'Automations', description: 'Build strategic funnels that will convert', href: '#', icon: ArrowPathIcon },
// ]
const callsToAction = [
  { name: 'Watch demo', href: '#', icon: PlayCircleIcon },
  { name: 'Contact sales', href: '#', icon: PhoneIcon },
]

const mobileMenuOpen = ref(false)
</script>