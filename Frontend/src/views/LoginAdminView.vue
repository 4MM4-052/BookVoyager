<!-- src/views/LoginAdminView.vue -->
<template>
    <div class="login-view">
      <LoginAdminForm />
    </div>
  </template>
  
  <script>
  import LoginAdminForm from '@/components/auth/LoginAdminForm.vue';
  
  export default {
    name: 'LoginAdminView',
    components: {
      LoginAdminForm
    }
  };
  </script>