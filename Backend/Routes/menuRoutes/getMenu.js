const knex = require('../../config/config');

const getMenu = async (req, res) => {
  try {
    const menuItems = await knex('menu').select('*');
    res.json(menuItems);
  } catch (err) {
    console.error('❌ Fetch Error:', err);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
};

module.exports = { getMenu };
