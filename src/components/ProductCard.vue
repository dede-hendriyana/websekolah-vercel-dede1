<script setup>
defineProps([
  'nama',
  'harga',
  'gambar'
])
</script>

<template>
  <div class="card">

    <img
      :src="gambar"
      :alt="nama"
    >

    <h3>{{ nama }}</h3>

    <p>
      Rp {{ harga.toLocaleString('id-ID') }}
    </p>

  </div>
</template>

<style scoped>

.card{
  width:200px;
  border:1px solid #ddd;
  border-radius:10px;
  padding:15px;
  text-align:center;
}

.card img{
  width:100%;
  border-radius:8px;
}

</style>

