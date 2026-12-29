import Category from "../models/Category.js"



class CategoryController{
    async CreateCategory(req,res){
        try{
            const {name , slug} = req.body
            if(!name){
                res.status(400).json({message:"Название категории обязательно"})
            }

            const existing = await Category.findOne({name})
            if(existing){
                return res.status(400).json({message: "Ошибка! Такая категория уже существует."})
            }

            const category = await Category.create({name , slug})
            res.status(201).json(category)
        }catch(err){
            res.status(500).json({message:"Ошибка при создании категории: "+ err})
        }
    } 

    
    async GetAllCategories(req, res){
        try{
            const categories = await Category.find()
            res.status(200).json(categories)
        }catch(err){
            res.status(500).json({message:"Ошибка при получении категорий: " + err.message})
        }
    }

  
    async GetCategoryById(req, res){
        try{
            const { id } = req.params
            const category = await Category.findById(id)
            if(!category){
                return res.status(404).json({message: "Категория не найдена"})
            }
            res.status(200).json(category)
        }catch(err){
            res.status(500).json({message:"Ошибка при получении категории: " + err.message})
        }
    }

    async UpdateCategory(req, res) {
        try {
          const {
            name , slug
          } = req.body;
    
          const updated = await Category.findByIdAndUpdate(
            req.params.id,
            {
              $set: {
                name , slug
              }
            },
            { new: true, runValidators: true }
          );
    
          if (!updated) {
            return res.status(404).json({ message: "Товар не найден" });
          }
    
          res.status(200).json(updated);
        } catch (err) {
          res.status(500).json({ message: "Ошибка при обновлении товара: " + err.message });
        }
      }

    async DeleteCategory(req, res) {
        try {
          const deleted = await Category.findByIdAndDelete(req.params.id);
          if (!deleted) {
            return res.status(404).json({ message: "Товар не найден" });
          }
          res.status(200).json({ message: "Товар удалён", category: deleted });
        } catch (err) {
          res.status(500).json({ message: "Ошибка при удалении товара: " + err.message });
        }
      }

}

export default new CategoryController()