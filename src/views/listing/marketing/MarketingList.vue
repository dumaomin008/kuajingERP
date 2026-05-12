<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { MarketingCampaign } from '@/types/workflow'
import { marketingCampaignStore } from '@/stores/workflow/marketingCampaignStore'

const route = useRoute()
const router = useRouter()
const { list, create, update, remove } = marketingCampaignStore

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref<string | null>(null)
const formRef = ref<FormInstance>()
const form = reactive<Omit<MarketingCampaign, 'id' | 'updatedAt'>>({
  name: '',
  channel: '站内广告',
  sku: '',
  budgetBrl: 0,
  status: '筹划',
  creativeType: 'banner',
  bannerUrl: '',
  videoUrl: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入活动名', trigger: 'blur' }],
  sku: [{ required: true, message: '请输入 SKU', trigger: 'blur' }],
}

const filterText = ref('')
const filteredList = computed(() => {
  const q = filterText.value.trim().toLowerCase()
  if (!q) return list.value
  return list.value.filter(
    (r) => r.name.toLowerCase().includes(q) || r.sku.toLowerCase().includes(q),
  )
})

function resetForm() {
  form.name = ''
  form.channel = '站内广告'
  form.sku = ''
  form.budgetBrl = 0
  form.status = '筹划'
  form.creativeType = 'banner'
  form.bannerUrl = ''
  form.videoUrl = ''
}

function openCreate() {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

function openEdit(row: MarketingCampaign) {
  isEdit.value = true
  editingId.value = row.id
  form.name = row.name
  form.channel = row.channel
  form.sku = row.sku
  form.budgetBrl = row.budgetBrl
  form.status = row.status
  form.creativeType = row.creativeType
  form.bannerUrl = row.bannerUrl
  form.videoUrl = row.videoUrl
  dialogVisible.value = true
}

async function submit() {
  const ok = await formRef.value?.validate().catch(() => false)
  if (!ok) return
  if (isEdit.value && editingId.value) {
    update(editingId.value, { ...form })
    ElMessage.success('已保存')
  } else {
    create({ ...form })
    ElMessage.success('已新增')
  }
  dialogVisible.value = false
}

async function onDelete(row: MarketingCampaign) {
  await ElMessageBox.confirm(`删除「${row.name}」？`, '确认', { type: 'warning' })
  remove(row.id)
  ElMessage.success('已删除')
}

function goDetail(row: MarketingCampaign) {
  router.push(`/listing/marketing/${row.id}`)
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
        <el-input v-model="filterText" clearable placeholder="活动名 / SKU" style="max-width: 260px" />
        <el-button type="primary" @click="openCreate">新建推广</el-button>
      </div>
      <el-table :data="filteredList" stripe class="erp-table">
        <el-table-column prop="name" label="活动" min-width="140" />
        <el-table-column prop="channel" label="渠道类型" width="110" />
        <el-table-column label="创意预览" width="120">
          <template #default="{ row }">
            <template v-if="row.creativeType === 'banner' && row.bannerUrl">
              <el-image
                :src="row.bannerUrl"
                fit="cover"
                class="mc-list-thumb"
                :preview-src-list="[row.bannerUrl]"
                preview-teleported
              />
            </template>
            <el-tag v-else-if="row.creativeType === 'video'" size="small" type="primary" effect="plain">
              视频
            </el-tag>
            <span v-else class="mc-preview-empty">—</span>
          </template>
        </el-table-column>
        <el-table-column prop="sku" label="SKU" width="120" />
        <el-table-column prop="budgetBrl" label="预算(BRL)" width="110" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="updatedAt" label="更新" width="170" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="goDetail(row)">详情</el-button>
            <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑推广' : '新建推广'" width="580px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="108px">
        <el-form-item label="活动名" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="渠道">
          <el-select v-model="form.channel" style="width: 100%">
            <el-option label="站内广告" value="站内广告" />
            <el-option label="社媒" value="社媒" />
            <el-option label="红人" value="红人" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="广告展示">
          <el-radio-group v-model="form.creativeType">
            <el-radio-button value="banner">横幅图</el-radio-button>
            <el-radio-button value="video">视频</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="form.creativeType === 'banner'" label="横幅图 URL">
          <el-input
            v-model="form.bannerUrl"
            type="textarea"
            :rows="2"
            placeholder="图片直链，如 CDN / OSS 的 https 地址"
          />
        </el-form-item>
        <el-form-item v-else label="视频 URL">
          <el-input
            v-model="form.videoUrl"
            type="textarea"
            :rows="2"
            placeholder="mp4 等直链或可播放地址"
          />
        </el-form-item>
        <el-form-item label="SKU" prop="sku">
          <el-input v-model="form.sku" />
        </el-form-item>
        <el-form-item label="预算 BRL">
          <el-input-number v-model="form.budgetBrl" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="筹划" value="筹划" />
            <el-option label="投放中" value="投放中" />
            <el-option label="已结束" value="已结束" />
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
.mc-list-thumb {
  width: 88px;
  height: 40px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--el-border-color-lighter);
}
.mc-preview-empty {
  color: var(--el-text-color-placeholder);
  font-size: 13px;
}
</style>
