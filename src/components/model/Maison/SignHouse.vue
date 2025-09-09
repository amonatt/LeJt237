<script setup>

import {ref} from 'vue'
const phoneError =ref('')
const validatePhone = ()=>{
  const regex = /^\+[1-9]\d{1,14}$/
  phoneError.value = regex.test(Phone.value)
    ?''
    :'Format international invalide (ex:+000000000000)'
}
const handleSubmit = () =>{
  validatePhone()
  if (!phoneError.value && password.value){
    alert('Formulaire soumis !');
  }
}



</script>
<style scoped>
section{
    background: url('../../../../public/images Background/pexels-markusspiske-97050.jpg');
    background-repeat: no-repeat;
    background-size: cover;
    background-attachment: fixed;
}

</style>


<template>

    <section class="text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto flex flex-wrap items-center">
    <div class="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
         <router-link to="/HomeHouse"><div class=" font-bold text-black  text-sm absolute top-10  md:text-md lg:text-lg hover:text-blue-500 focus:text-violet-700 transition-all hover:shadow px-2 rounded-md"><span aria-hidden="true" class=" mr-2">&larr;</span>Back to Home</div></router-link>
       
         <h1 class="title-font font-bold text-3xl text-white">Sign Up</h1>
      <p class="leading-relaxed mt-4 text-black">Enter your email and password to sign Up</p>
 
    </div>
    <div class="lg:w-2/6 md:w-1/2 bg-gray-100 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0">
     
      <!-- information de user -->
       <!-- Name of publishinf house  -->
     <div class="relative mb-4">
        <label for="full-nameH" class="leading-7 text-sm text-gray-600">Name publishing House </label>
        <input type="text" id="NameH" name="NameH" placeholder="Your Name publishing House " required class="w-full bg-white rounded border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
      </div>
            <!-- adress -->
      <div class="relative mb-4 flex flex-col">
        <label for="full-name" class="leading-7 text-sm text-gray-600">Adress</label>
         <select class="rounded border appearance-none border-gray-300  py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-blue-500 text-base bg-white pl-3 pr-40" required>
                <option>Yaounde</option>
                <option>Douala</option>
                <option>Buea</option>
                <option>Bertoua</option>
                
              </select>
      </div>
         <!-- tel -->
 <div class="relative mb-4">
        <label for="full-name" class="leading-7 text-sm text-gray-600">Number Phone</label>
        <input 
        id="TeU"  
        type="tel"
        v-model="TeU"
        @input="validatePhone"
        required  placeholder=" +000 000 000 000" lengh name="TeU" class="w-full bg-white rounded border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
        <p v-if="phoneError" class="error">{{ phoneError }}</p>
      </div>
      <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-600">Email</label>
        <input type="email" id="emailH" required placeholder="Your email" name="emailH" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
      </div>
    
      <!-- ajoutez un logo  -->
       <div class="">
        <label for="logo" class="leading-7 text-sm text-gray-600">Add a Logo</label>
        <input type="file"
        required
        id="logo"
        name="logo"
        accept="image/*"
        class="block w-full text-sm font-medium text-gray-700 file:mr-4 file:py-2 file:px-4
        file:text-sm file:font-semibold
        file:bg-blue-50 file:text-blue-700
        hover:file:bg-blue-100 mb-6  
       ">
       </div>
        <!-- checkbox -->
       <div class="flex items-center mb-4">
       <div class="flex gap-2 items-center "><input type="checkbox" class=""><p class="text-xs p-2"><span>By creating an account means you agree to the </span>
        <span class="text-blue-600 active:underline active:text-violet-500 transition-all duration-50 ">Tems and Conditions,</span>
       <span class=""> and our </span>
        <span class="text-blue-600 active:underline active:text-violet-500 transition-all duration-50 ">Privacy Policy</span>
        </p>    
        </div>
       </div>
       <button type="submit" class="text-white bg-blue-600 border-0 py-2 px-8 focus:outline-none w-full hover:bg-blue-700 rounded text-lg">Sign Up</button>
        
      <p class="text-xs text-gray-500 mt-3">Already have an account? <router-link to="/"><span class="hover:text-blue-600 text-zinc-900 active:underline active:text-violet-500 transition-all duration-50 ">Sign In</span></router-link></p>
   
    </div>
  </div>
</section>
</template>