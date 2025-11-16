const knex = require('../../config/config');

const deleteMenu = (req, res) => {
  const { id } = req.body;

  knex('menu')
    .where({ id })
    .del()
    .then((result) => {
      if (result === 0) {
        return res.status(404).json({ message: 'Menu item not found' });
      }
      res.status(200).json({ message: 'Menu item deleted successfully' });
    })
    .catch((err) => {
      console.error('Error deleting menu item:', err);
      res.status(500).json({ message: 'Failed to delete menu item' });
    });
};

module.exports = { deleteMenu };