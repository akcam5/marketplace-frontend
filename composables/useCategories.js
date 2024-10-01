import categoriesData from '~/assets/categories.json'

export const useCategories = () => {
  const categories = ref(categoriesData.categories)

  const getMainCategories = () => {
    return categories.value.map(category => category.name)
  }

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

  return {
    categories,
    getMainCategories,
    getSubCategories,
    getSubSubCategories
  }
}