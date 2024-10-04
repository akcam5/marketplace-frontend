import { ref } from 'vue'
import categoriesData from '~/assets/categories.json'
import * as LucideIcons from 'lucide-vue-next'

const categories = ref(categoriesData.categories)

export function useCategories() {
  const getCategories = () => categories.value

  const getMainCategories = () => categories.value.map(cat => cat.name)

  const getSubCategories = (mainCategory) => {
    const category = categories.value.find(cat => cat.name === mainCategory)
    return category ? category.subcategories.map(subcat => subcat.name) : []
  }

  const getSubSubCategories = (mainCategory, subCategory) => {
    const category = categories.value.find(cat => cat.name === mainCategory)
    if (category) {
      const subcategory = category.subcategories.find(subcat => subcat.name === subCategory)
      return subcategory ? subcategory.subsubcategories : []
    }
    return []
  }

  const getCategoryIcon = (categoryName) => {
    const category = categories.value.find(cat => cat.name === categoryName)
    const iconName = category?.icon || 'HelpCircle'
    return LucideIcons[iconName]
  }

  return {
    getCategories,
    getMainCategories,
    getSubCategories,
    getSubSubCategories,
    getCategoryIcon
  }
}