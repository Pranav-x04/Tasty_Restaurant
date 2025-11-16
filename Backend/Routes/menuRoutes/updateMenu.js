const knex = require('../../config/config');

const updateMenu = (req, res) => {
   const { id } = req.body;
   const { image, name, calories, protein, reviews, price, type, category  } = req.body;
  console.log('Received update request:', req.body);
  knex('menu')
    .where({ id })
       .update({ image, name, calories, protein, reviews, price, type, category })
    .then((count) => {
      if (count === 0) {
        return res.status(404).json({ message: 'Menu item not found' });
      }
      res.json({ message: 'Menu item updated successfully' });
    })
    .catch((err) => {
      console.error('Error updating menu item:', err);
      res.status(500).json({ error: 'Failed to update menu item' });
    });
};

module.exports = { updateMenu };
