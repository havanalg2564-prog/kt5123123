import KidsItem from "../models/KidsItem.js";
import fileService from "../services/fileService.js";

class kidsItemControllers {

  async CreateKidsItem(req, res) {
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

      const {title, brand, ageFrom, price, category} = req.body;
      const newKidsItem = await KidsItem.create({title, brand, ageFrom, price, Category: category, images: filePath, userId: req.user._id
      })

      res.status(200).json(newKidsItem)
    } catch (err) {
        res.status(400).json("Ошибка при создании товара: " + err)
    }
  }
  
  async GetAllKidsItem(req, res) {
    try {
      const { categoryId, brand, age, price } = req.query;
      const filter = {};
  
      if (categoryId) filter.Category = categoryId;
      if (brand) filter.brand = { $regex: brand, $options: "i" };
      if (age) filter.ageFrom = { $lte: Number(age) };
      if (price) filter.price = price;
  
      const KidsItems = await KidsItem.find(filter);
      res.status(200).json(KidsItems);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении товаров: " + err.message });
    }
  }

  async GetKidsItemById(req, res) {
    try {
      const KidsItem = await KidsItem.findById(req.params.id);
      if (!KidsItem) {
        return res.status(404).json({ message: "Товар не найден" });
      }
      res.status(200).json(KidsItem);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении товара: " + err.message });
    }
  }


  async UpdateKidsItem(req, res) {
    try {
      const {
        title, brand, ageFrom, price
      } = req.body;

      const updated = await KidsItem.findByIdAndUpdate(
        req.params.id,
        {
          $set: {
            title, brand, ageFrom, price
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

  
  async DeleteKidsItem(req, res) {
    try {
      const deleted = await KidsItem.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Товар не найден" });
      }
      res.status(200).json({ message: "Товар удалён", product: deleted });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении товара: " + err.message });
    }
  }
}

export default new kidsItemControllers();