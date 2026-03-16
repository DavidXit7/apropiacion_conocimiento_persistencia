import { CategoryModel } from "../models/category.model.js";
import { ProductModel } from "../models/product.model.js";

const getAllCategories = (req, res) => {
  const categories = CategoryModel.findAll();
  res.status(200).json({
    success: true,
    message: "Lista de categorías",
    data: categories,
    errors: [],
  });
};

const getCategoryById = (req, res) => {
  try {
    const { id } = req.params;
    const category = CategoryModel.findById(Number(id));
    
    if (!category) {
      return res.status(404).json({
        success: false,
        message: `Categoría con ID ${id} no encontrada`,
        data: null,
        errors: [],
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Categoría encontrada correctamente",
      data: category,
      errors: [],
    });
  } catch (error) { 
    res.status(500).json({
      success: false,
      message: "Error al procesar la búsqueda",
      data: null,
      errors: [],
    });
  }
};

const createCategory = (req, res) => {
  const { name } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "El nombre es obligatorio",
      data: null,
      errors: [],
    });
  }

  const newCategory = CategoryModel.create({ name });
  res.status(201).json({
    success: true,
    message: "Categoría creada correctamente",
    data: newCategory,
    errors: [],
  });
};

const updateCategory = (req, res) => {
  const { id } = req.params;
  const updatedCategory = CategoryModel.update(Number(id), req.body);
  
  if (!updatedCategory) { 
    return res.status(404).json({
      success: false,
      message: `Categoría con ID ${id} no encontrada`,
      data: null,
      errors: [],
    });
  }
  
  res.status(200).json({
    success: true,
    message: "Categoría actualizada correctamente",
    data: updatedCategory,
    errors: [],
  });
};

// ¡AQUÍ ESTÁ LA MAGIA DE INTEGRIDAD!
const deleteCategory = (req, res) => {
  try {
    const { id } = req.params;
    
    // ¡VALIDACIÓN DE INTEGRIDAD! Usa tu ProductModel
    const hasProducts = ProductModel.existsByCategoryId(Number(id));
    
    if (hasProducts) {
      return res.status(409).json({
        success: false,
        message: "No se puede eliminar la categoría porque tiene recursos vinculados",
        data: null,
        errors: [],
      });
    }
    
    const isDeleted = CategoryModel.delete(Number(id));
    
    if (!isDeleted) {
      return res.status(404).json({
        success: false,
        message: `No se pudo eliminar: Categoría con ID ${id} no encontrada`,
        data: null,
        errors: [],
      });
    }
    
    res.status(200).json({
      success: true,
      message: "Categoría eliminada correctamente",
      data: null,
      errors: [],
    });     
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al intentar eliminar la categoría",
      data: null,
      errors: [],
    });
  } 
};

export { 
  getAllCategories, 
  getCategoryById, 
  createCategory, 
  updateCategory, 
  deleteCategory 
};
