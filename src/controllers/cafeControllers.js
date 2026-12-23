import Cafe from "../models/Cafe.js";
import fileService from "../services/fileService.js";

class cafeControllers {

  async CreateCafe(req, res) {
    try {
        
      let filePath = [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images]
        
        for(const file of files) {
          const checkFile = await fileService.saveFile(file);
          if (!checkFile) {
            return res.send("Ошибка при добавлении файла ", checkFile);
          }
          filePath.push(checkFile)
        }
      }

      const {title, ingredients, steps, cookingTime, menu, category} = req.body;
      const newCafe = await Cafe.create({title, ingredients, steps, cookingTime, menu, Category: category, images: filePath 
      })

      res.status(200).json(newCafe)
    } catch (err) {
        res.status(400).json("Ошибка при создании товара: " + err)
    }
  }
  
  async GetAllCafes(req, res) {
    try {
      const cafes = await Cafe.find();
      res.status(200).json(cafes);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении товаров: " + err.message });
    }
  }

  async GetCafeById(req, res) {
    try {
      const cafe = await Cafe.findById(req.params.id);
      if (!cafe) {
        return res.status(404).json({ message: "Товар не найден" });
      }
      res.status(200).json(cafe);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении товара: " + err.message });
    }
  }


  async UpdateCafe(req, res) {
    try {
      const {
        title, ingredients, steps, cookingTime, menu
      } = req.body;

      const updated = await Cafe.findByIdAndUpdate(
        req.params.id,
        {
          $set: {
            title, ingredients, steps, cookingTime, menu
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

  
  async DeleteCafe(req, res) {
    try {
      const deleted = await Cafe.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Товар не найден" });
      }
      res.status(200).json({ message: "Товар удалён", product: deleted });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении товара: " + err.message });
    }
  }
}

export default new cafeControllers();