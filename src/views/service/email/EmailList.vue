<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ServiceEmailThread } from '@/types/service'
import { emailThreadStore } from '@/stores/service/emailThreadStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = emailThreadStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ServiceEmailThread, 'id' | 'updatedAt'>>({
  threadNo: '',
  fromAddr: '',
  toAddr: '',
  subject: '',
  status: '未读',
  folder: '收件箱',
})

const rules: FormRules = {
  threadNo: [{ required: true, message: '请输入会话编号', trigger: 'blur' }],
  subject: [{ required: true, message: '请输入主题', trigger: 'blur' }],
  fromAddr: [{ required: true, message: '请输入发件人', trigger: 'blur' }],
  toAddr: [{ required: true, message: '请输入收件人', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.threadNo.toLowerCase().includes(q) ||
      r.subject.toLowerCase().includes(q) ||
      r.fromAddr.toLowerCase().includes(q) ||
      r.toAddr.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.threadNo = ''
  form.fromAddr = ''
  form.toAddr = ''
  form.subject = ''
  form.status = '未读'
  form.folder = '收件箱'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ServiceEmailThread) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, {
    threadNo: row.threadNo,
    fromAddr: row.fromAddr,
    toAddr: row.toAddr,
    subject: row.subject,
    status: row.status,
    folder: row.folder,
  })
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form })
    ElMessage.success('已保存修改')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: ServiceEmailThread) {
  await ElMessageBox.confirm(`确定删除邮件会话「${row.threadNo}」吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ServiceEmailThread) {
  router.push(`/service/email/${row.id}`)
}
</script>

<template>
  <div class="erp-workset">
    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ (route.meta.title as string) || '列表' }}</h1>
        <p v-if="route.meta.description" class="erp-workset__sub">{{ route.meta.description }}</p>
      </div>
    </header>

    <div class="erp-panel">
      <div class="erp-filter-row">
        <div class="toolbar-left">
          <el-input
            v-model="filterText"
            clearable
            placeholder="编号 / 主题 / 发件人 / 收件人"
            style="max-width: 300px"
          />
        </div>
        <el-button type="primary" @click="openCreate">新增会话</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%" class="erp-table">
        <el-table-column prop="threadNo" label="会话编号" min-width="120" />
        <el-table-column prop="folder" label="文件夹" width="100" />
        <el-table-column prop="subject" label="主题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="fromAddr" label="发件人" min-width="160" show-overflow-tooltip />
        <el-table-column prop="toAddr" label="收件人" min-width="160" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="updatedAt" label="更新时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑邮件会话' : '新增邮件会话'"
      width="560px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="会话编号" prop="threadNo">
          <el-input v-model="form.threadNo" :disabled="isEdit" placeholder="如 EM-2026-503" />
        </el-form-item>
        <el-form-item label="文件夹" prop="folder">
          <el-select v-model="form.folder" style="width: 100%">
            <el-option label="收件箱" value="收件箱" />
            <el-option label="已发送" value="已发送" />
            <el-option label="草稿" value="草稿" />
          </el-select>
        </el-form-item>
        <el-form-item label="发件人" prop="fromAddr">
          <el-input v-model="form.fromAddr" />
        </el-form-item>
        <el-form-item label="收件人" prop="toAddr">
          <el-input v-model="form.toAddr" />
        </el-form-item>
        <el-form-item label="主题" prop="subject">
          <el-input v-model="form.subject" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="未读" value="未读" />
            <el-option label="已读" value="已读" />
            <el-option label="已回复" value="已回复" />
            <el-option label="已归档" value="已归档" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.toolbar-left {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

</style>
