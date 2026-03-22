<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { addBook } from '../utils/books'

const router = useRouter()

const form = ref({
  title: '',
  description: '',
  imageUrl: '',
})

const imageFile = ref<File | null>(null)

const onImageChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file || !file.type.startsWith('image/')) return
  imageFile.value = file
  const reader = new FileReader()
  reader.onload = () => {
    form.value.imageUrl = reader.result as string
  }
  reader.readAsDataURL(file)
}

const submitting = ref(false)

const handleSubmit = () => {
  if (!form.value.title.trim()) {
    alert('请输入书名')
    return
  }
  submitting.value = true
  addBook({
    title: form.value.title.trim(),
    description: form.value.description.trim() || '暂无简介',
    imageUrl: form.value.imageUrl || undefined,
  })
  submitting.value = false
  router.push('/home')
}

const goBack = () => router.push('/home')
</script>

<template>
  <div>
    <div class="header">
      <div class="title">麋谷图书借阅管理系统</div>
      <button type="button" class="logout" @click="goBack">返回</button>
    </div>

    <div class="upload-section">
      <h2 class="upload-title">上传图书</h2>
      <form class="upload-form" @submit.prevent="handleSubmit">
        <div class="form-row">
          <label for="book-title">书名</label>
          <input
            id="book-title"
            v-model="form.title"
            type="text"
            placeholder="请输入书名"
            class="form-input"
          />
        </div>
        <div class="form-row">
          <label for="book-desc">简介</label>
          <textarea
            id="book-desc"
            v-model="form.description"
            placeholder="请输入简介"
            class="form-textarea"
            rows="4"
          />
        </div>
        <div class="form-row">
          <label>图片</label>
          <input
            type="file"
            accept="image/*"
            class="form-file"
            @change="onImageChange"
          />
          <div v-if="form.imageUrl" class="image-preview">
            <img :src="form.imageUrl" alt="预览" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" @click="goBack">
            取消
          </button>
          <button type="submit" class="btn btn-primary" :disabled="submitting">
            {{ submitting ? '上传中...' : '上传' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  line-height: 60px;
  background-color: #8585ff;
  color: #fff;
  padding-left: 12px;
  padding-right: 12px;
}

.header .title {
  font-size: 20px;
  font-family: 'Microsoft YaHei', sans-serif;
  font-weight: bold;
}

.header .logout {
  width: 100px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  font-size: inherit;
  color: inherit;
  background-color: #6868e8;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.header .logout:hover {
  background-color: #5a5ad4;
}

.upload-section {
  margin: 24px auto;
  max-width: 480px;
  padding: 0 24px;
}

.upload-title {
  font-size: 24px;
  font-family: 'Microsoft YaHei', sans-serif;
  font-weight: bold;
  color: #000;
  margin-bottom: 24px;
}

.upload-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-row label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.form-input,
.form-textarea {
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.form-file {
  font-size: 14px;
}

.image-preview {
  margin-top: 8px;
  max-width: 200px;
  max-height: 200px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #eee;
}

.image-preview img {
  display: block;
  width: 100%;
  height: auto;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.btn {
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  border: none;
}

.btn-primary {
  background-color: #8585ff;
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background-color: #6868e8;
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-secondary {
  background-color: #e8e8e8;
  color: #333;
}

.btn-secondary:hover {
  background-color: #ddd;
}
</style>
