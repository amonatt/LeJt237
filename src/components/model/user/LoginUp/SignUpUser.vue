<script setup >


import {ref} from 'vue'
const phone = ref('')
const phoneError =ref('')
const password = ref('')
const showPassword =ref(false)
const validatePhone = ()=>{
  const regex = /^\+[1-9]\d{1,14}$/
  phoneError.value = regex.test(Phone.value)
    ?''
    :'Format international invalide (ex:+000000000000)'
}
const togglePassword =()=> {
  showPassword.value = !showPassword.value;
}
const handleSubmit = () =>{
  validatePhone()
  if (!phoneError.value && password.value){
    alert('Formulaire soumis !');
  }
}


</script>

<template>
    <body id="SignUp" class="w-full max-w-full  h-auto container">
   <section class="text-gray-700 body-font ">
  <div class="container px-5 py-24 mx-auto flex flex-wrap ">
    <div class="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
         <router-link to="/Home"><div class=" font-bold text-black  text-sm absolute top-10  md:text-md lg:text-lg hover:text-blue-500 focus:text-violet-700 transition-all hover:shadow px-2 rounded-md"><span aria-hidden="true" class=" mr-2">&larr;</span>Back to Home</div></router-link>
        <h1 class="title-font font-bold text-3xl text-white">Sign Up</h1>
      <p class="leading-relaxed mt-4 text-black">Enter your email and password to sign Up</p>
    </div>
    <div class="lg:w-2/6 md:w-1/2 bg-zinc-100/70 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 ">
   
    
<!-- info user -->
      <!-- name User -->
      <form @submit.prevent="handleSubmit">
      <div class="relative mb-4">
        <label for="full-name" class="leading-7 text-sm text-gray-900 font-semibold">Name</label>
        <input type="text" required id="nameU" autofocus placeholder=" Your Name" name="nameU" class="w-full bg-white rounded border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
      </div>
      <!-- prenom User -->
        <div class="relative mb-4">
        <label for="Fname-name" class="leading-7 text-sm text-gray-900 font-semibold">First Name</label>
        <input type="text" required id="FnameU" placeholder=" Your First Name" name="FnameU" class="w-full bg-white rounded border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
      </div>
      <!-- email -->
      <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-900">Email</label>
        <input type="email" required id="email" placeholder=" Your email" name="email" class="w-full bg-white rounded border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
      </div>
      <!-- tel -->
 <div class="relative mb-4">
        <label for="full-name" class="leading-7 text-sm text-gray-900 font-semibold">Number Phone</label>
        <input 
        id="TeU"  
        type="tel"
        v-model="TeU"
        @input="validatePhone"
        required  placeholder=" +000 000 000 000" lengh name="TeU" class="w-full bg-white rounded border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
        <p v-if="phoneError" class="error">{{ phoneError }}</p>
      </div>
      <!-- password -->


       <div class="relative mb-4 ">
        <label for="email" class="leading-7 text-sm text-gray-900 font-semibold">password</label>
       <div class="password-wrapper">
        <input
        id="password"
      
        :type="showPassword ? 'text' : 'password'"
        v-model="password"
         required  placeholder=" Your password" name="passwordU" class="w-full bg-white rounded border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out">
         </div> 
         <button type="button" @click="togglePassword">
          {{ showPassword ? 'Masquer' : 'Afficher'}}
         </button>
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
    
      <!-- bouton pour sommet -->
      <button type="submit" class="text-white bg-blue-600 border-0 py-2 px-8 focus:outline-none w-full hover:bg-blue-700 rounded text-lg">Sign Up</button>
        </form>
      <p class="text-xs text-gray-500 mt-3">Already have an account? <router-link to="/"><span class="hover:text-blue-600 text-zinc-900 active:underline active:text-violet-500 transition-all duration-50 ">Sign In</span></router-link></p>
   
    </div>
  </div>
</section>
</body>


</template>
<style scoped>
.password-wrapper{
  display: flex;
}
#SignUp{
    background: url('../../../../../public/images Background/pexels-markusspiske-97050.jpg');
     background-size:cover;
    background-repeat: no-repeat;
    
    background-attachment:fixed;

}

</style>