<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { ReviewOutreachCase } from '@/types/business-flow'
import { reviewOutreachStore } from '@/stores/service/reviewOutreachStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = reviewOutreachStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()

const form = reactive<Omit<ReviewOutreachCase, 'id' | 'updatedAt'>>({
  platform: 'Mercado Livre',
  orderId: '',
  buyerMasked: '',
  ratingStars: 3,
  reviewSnippet: '',
  owner: '',
  status: '待联系',
})

const rules: FormRules = {
  orderId: [{ required: true, message: '请输入订单号', trigger: 'blur' }],
  owner: [{ required: true, message: '请输入负责人', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) =>
      r.orderId.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q) ||
      r.owner.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.platform = 'Mercado Livre'
  form.orderId = ''
  form.buyerMasked = ''
  form.ratingStars = 3
  form.reviewSnippet = ''
  form.owner = ''
  form.status = '待联系'
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: ReviewOutreachCase) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, row)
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

async function onDelete(row: ReviewOutreachCase) {
  await ElMessageBox.confirm(`确定删除该差评跟进记录吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: ReviewOutreachCase) {
  router.push(`/service/review-outreach/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="按订单 / 平台 / 负责人筛选" style="max-width: 280px" />
        <el-button type="primary" @click="openCreate">新增跟进</el-button>
      </div>

      <el-table :data="filteredList" stripe style="width: 100%">
        <el-table-column prop="platform" label="平台" width="120" />
        <el-table-column prop="orderId" label="订单号" min-width="130" />
        <el-table-column prop="ratingStars" label="星级" width="72" />
        <el-table-column prop="reviewSnippet" label="摘要" min-width="160" show-overflow-tooltip />
        <el-table-column prop="owner" label="负责人" width="100" />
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
      :title="isEdit ? '编辑差评跟进' : '新增差评跟进'"
      width="520px"
      destroy-on-close
      @closed="formRef?.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="96px">
        <el-form-item label="平台">
          <el-input v-model="form.platform" />
        </el-form-item>
        <el-form-item label="订单号" prop="orderId">
          <el-input v-model="form.orderId" />
        </el-form-item>
        <el-form-item label="买家脱敏">
          <el-input v-model="form.buyerMasked" />
        </el-form-item>
        <el-form-item label="星级">
          <el-rate v-model="form.ratingStars" />
        </el-form-item>
        <el-form-item label="评价摘要">
          <el-input v-model="form.reviewSnippet" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="负责人" prop="owner">
          <el-input v-model="form.owner" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待联系" value="待联系" />
            <el-option label="沟通中" value="沟通中" />
            <el-option label="已解决" value="已解决" />
            <el-option label="已放弃" value="已放弃" />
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
</style>
